/**
 * Answers the site's own read questions from a saved copy of the public tables (data/saved-copy.json.gz), in the same form
 * as the database's web API (PostgREST). Used while the database is down, and during builds so that publishing does not
 * make a small database re-read everything. Returns null for any question it does not fully understand: then nothing is guessed.
 * Refresh with `node scripts/saved-copy.mjs` after every direct change to the data (bump-data-version.mjs does it).
 */
export type Tables = Record<string, any[]>;
type Node = { key: string; col?: string; table?: string; kids?: Node[] };

const ONE: Record<string, Record<string, string>> = { projects: { neighborhoods: 'neighborhoodId', developers: 'developerId' }, buildings: { neighborhoods: 'neighborhoodId', developers: 'developerId' } };
const MANY: Record<string, Record<string, string>> = { neighborhoods: { projects: 'neighborhoodId', buildings: 'neighborhoodId' }, developers: { projects: 'developerId', buildings: 'developerId' } };
class Unknown extends Error {}

/** Splits on commas that are not inside brackets or quotes */
function split(s: string): string[] {
  const out: string[] = []; let depth = 0, quoted = false, cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && quoted) { cur += c + (s[++i] ?? ''); continue; }
    if (c === '"') quoted = !quoted;
    if (!quoted && (c === '(' || c === '[' || c === '{')) depth++;
    if (!quoted && (c === ')' || c === ']' || c === '}')) depth--;
    if (c === ',' && !depth && !quoted) { out.push(cur); cur = ''; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}
function parseSelect(s: string): Node[] {
  return split(s.replace(/\s/g, '')).map((part) => {
    const m = part.match(/^(?:(\w+):)?(\w+)\((.*)\)$/);
    if (m) return { key: m[1] || m[2], table: m[2], kids: parseSelect(m[3]) };
    const c = part.match(/^(?:(\w+):)?(\w+|\*)$/);
    if (!c) throw new Unknown(part);
    return { key: c[1] || c[2], col: c[2] };
  });
}
function shape(row: any, table: string, nodes: Node[], db: Tables, ids: (t: string) => Map<string, any>): any {
  const o: any = {};
  for (const n of nodes) {
    if (n.table) {
      const one = ONE[table]?.[n.table], many = MANY[table]?.[n.table];
      if (one) { const r = ids(n.table).get(row[one]); o[n.key] = r ? shape(r, n.table, n.kids!, db, ids) : null; }
      else if (many) {
        const rows = db[n.table].filter((r) => r[many] === row.id);
        o[n.key] = n.kids!.length === 1 && n.kids![0].col === 'count' ? [{ count: rows.length }] : rows.map((r) => shape(r, n.table!, n.kids!, db, ids));
      } else throw new Unknown(n.table);
    } else if (n.col === '*') Object.assign(o, row);
    else { if (!(n.col! in row)) throw new Unknown(n.col); o[n.key] = row[n.col!]; }
  }
  return o;
}

const unquote = (v: string) => (/^".*"$/.test(v) ? v.slice(1, -1).replace(/\\(.)/g, '$1') : v);
const get = (row: any, col: string) => { const [first, ...rest] = col.split(/->>?/); if (!(first in row)) throw new Unknown(col); return rest.reduce((v, k) => v?.[k] ?? null, row[first]); };
const compare = (a: any, b: string) => (typeof a === 'number' ? a - Number(b) : a < b ? -1 : a > b ? 1 : 0);
/** true, false, or null when the value is null, as in SQL */
function test(row: any, col: string, cond: string): boolean | null {
  if (cond.startsWith('not.')) { const r = test(row, col, cond.slice(4)); return r === null ? null : !r; }
  const dot = cond.indexOf('.'), op = cond.slice(0, dot), raw = cond.slice(dot + 1), v = get(row, col);
  if (op === 'is') { if (raw === 'null') return v === null || v === undefined; if (raw === 'true' || raw === 'false') return v === (raw === 'true'); throw new Unknown(cond); }
  if (v === null || v === undefined) return null;
  switch (op) {
    case 'eq': return String(v) === unquote(raw);
    case 'neq': return String(v) !== unquote(raw);
    case 'gte': return compare(v, unquote(raw)) >= 0;
    case 'lte': return compare(v, unquote(raw)) <= 0;
    case 'gt': return compare(v, unquote(raw)) > 0;
    case 'lt': return compare(v, unquote(raw)) < 0;
    case 'in': return split(raw.slice(1, -1)).map(unquote).includes(String(v));
    case 'ilike': return new RegExp(`^${unquote(raw).split(/[%*]/).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/_/g, '.')).join('[\\s\\S]*')}$`, 'i').test(String(v));
    case 'cs': { if (!Array.isArray(v) || !raw.startsWith('[')) throw new Unknown(cond); return JSON.parse(raw).every((x: any) => v.includes(x)); }
    default: throw new Unknown(cond);
  }
}
function condition(row: any, s: string): boolean | null {
  const m = s.match(/^([\w]+(?:->>?\w+)*)\.([\s\S]+)$/);
  if (!m || m[1] === 'and' || m[1] === 'or') throw new Unknown(s);
  return test(row, m[1], m[2]);
}

const words = new Intl.Collator('en', { sensitivity: 'variant', ignorePunctuation: false });
const TEXT_ORDER = new Set(['name', 'title']);
function sorted(rows: any[], order: string): any[] {
  const keys = split(order).map((k) => { const [col, ...f] = k.split('.'); const desc = f.includes('desc'); return { col, desc, first: f.includes('nullsfirst') || (desc && !f.includes('nullslast')) }; });
  return [...rows].sort((a, b) => {
    for (const { col, desc, first } of keys) {
      const x = get(a, col), y = get(b, col);
      if (x == null || y == null) { if (x == null && y == null) continue; return (x == null) === first ? -1 : 1; }
      const c = typeof x === 'number' ? x - y : TEXT_ORDER.has(col) ? words.compare(x, y) : x < y ? -1 : x > y ? 1 : 0;
      if (c) return desc ? -c : c;
    }
    return 0;
  });
}

export function answer(url: string, init: { method?: string; headers?: HeadersInit } | undefined, db: Tables): Response | null {
  try {
    const u = new URL(url), table = u.pathname.split('/rest/v1/')[1], method = (init?.method || 'GET').toUpperCase();
    if (!table || !db[table] || (method !== 'GET' && method !== 'HEAD')) return null;
    const headers = new Headers(init?.headers), maps = new Map<string, Map<string, any>>();
    const ids = (t: string) => { if (!maps.has(t)) maps.set(t, new Map(db[t].map((r) => [r.id, r]))); return maps.get(t)!; };
    let rows = db[table], select = '*', order = '', limit = 1000, offset = 0;
    for (const [k, v] of u.searchParams) {
      if (k === 'select') select = v;
      else if (k === 'order') order = v;
      else if (k === 'limit') limit = Math.min(1000, Number(v));
      else if (k === 'offset') offset = Number(v);
      else if (k === 'or') { const parts = split(v.slice(1, -1)); rows = rows.filter((r) => parts.some((p) => condition(r, p) === true)); }
      else if (k === 'and') throw new Unknown(k);
      else rows = rows.filter((r) => test(r, k, v) === true);
    }
    const total = rows.length, nodes = parseSelect(select);
    if (order) rows = sorted(rows, order);
    const page = rows.slice(offset, offset + limit), out = page.map((r) => shape(r, table, nodes, db, ids));
    const reply = { 'content-type': 'application/json; charset=utf-8', 'content-range': `${page.length ? `${offset}-${offset + page.length - 1}` : '*'}/${/count=/.test(headers.get('prefer') || '') ? total : '*'}`, 'x-saved-copy': '1' };
    if ((headers.get('accept') || '').includes('vnd.pgrst.object')) {
      if (out.length !== 1) return new Response(JSON.stringify({ code: 'PGRST116', details: `The result contains ${out.length} rows`, hint: null, message: 'Cannot coerce the result to a single JSON object' }), { status: 406, headers: reply });
      return new Response(method === 'HEAD' ? null : JSON.stringify(out[0]), { status: 200, headers: reply });
    }
    return new Response(method === 'HEAD' ? null : JSON.stringify(out), { status: 200, headers: reply });
  } catch (e) {
    if (e instanceof Unknown) return null;
    throw e;
  }
}
