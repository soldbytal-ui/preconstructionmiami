/**
 * The generated towers with their surroundings: pavement, street palms and hedges, and on the roof of the base a pool,
 * sunbeds, cabanas and planting where there is room. Everything here is illustrative and the same for every project, so
 * it says "a building stands here", not "this is its garden plan". Same output as towerGeometry.js: metres, z up, front to -y.
 */
import { buildTower as shell, type TowerGroup } from './towerGeometry';
import { palm, shrub, type PlantBuf } from './plants';

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;
type Out = Record<string, { p: number[]; n: number[]; c: number[] }>;
const LEAF: RGB = [0.29, 0.39, 0.22], TRUNK: RGB = [0.5, 0.43, 0.35], PAVE: RGB = [0.74, 0.72, 0.68], DECK: RGB = [0.8, 0.76, 0.69], WOOD: RGB = [0.52, 0.38, 0.26], CLOTH: RGB = [0.94, 0.93, 0.9];

export function buildTower(profile: any, opts: { detail?: 1 | 2 } = {}): ReturnType<typeof shell> {
  const b = shell(profile, opts), full = (opts.detail ?? 2) === 2, out: Out = {}, seed = [...String(profile.slug || '')].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 9973, 7);
  const to = (k: string) => (out[k] ||= { p: [], n: [], c: [] });
  const plant = (kind: 'palm' | 'shrub', x: number, y: number, z: number, size: number, s: number) => {   // grown y up, laid down z up
    const leaf: PlantBuf = { p: [], n: [], uv: [] }, trunk: PlantBuf = { p: [], n: [], uv: [] }; if (kind === 'palm') palm(leaf, trunk, x, z, -y, size, s, !full); else shrub(leaf, x, z, -y, size, s);
    for (const [buf, col, key] of [[leaf, LEAF, 'landscape'], [trunk, TRUNK, 'stone']] as const) { const o = to(key), k = 0.86 + 0.28 * (Math.sin(s * 12.9) * 0.5 + 0.5); for (let i = 0; i < buf.p.length; i += 3) { o.p.push(buf.p[i], -buf.p[i + 2], buf.p[i + 1]); o.n.push(buf.n[i], -buf.n[i + 2], buf.n[i + 1]); o.c.push(col[0] * k, col[1] * k, col[2] * k); } }
  };
  const box = (key: string, x: number, y: number, z: number, w: number, d: number, h: number, col: RGB) => {
    const o = to(key), X = [x - w / 2, x + w / 2], Y = [y - d / 2, y + d / 2], Z = [z, z + h];
    const face = (n: RGB, q: RGB[]) => { for (const i of [0, 1, 2, 0, 2, 3]) { o.p.push(...q[i]); o.n.push(...n); o.c.push(...col); } };
    face([0, 0, 1], [[X[0], Y[0], Z[1]], [X[1], Y[0], Z[1]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]]]);
    face([0, -1, 0], [[X[0], Y[0], Z[0]], [X[1], Y[0], Z[0]], [X[1], Y[0], Z[1]], [X[0], Y[0], Z[1]]]); face([0, 1, 0], [[X[1], Y[1], Z[0]], [X[0], Y[1], Z[0]], [X[0], Y[1], Z[1]], [X[1], Y[1], Z[1]]]);
    face([1, 0, 0], [[X[1], Y[0], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]], [X[1], Y[0], Z[1]]]); face([-1, 0, 0], [[X[0], Y[1], Z[0]], [X[0], Y[0], Z[0]], [X[0], Y[0], Z[1]], [X[0], Y[1], Z[1]]]);
  };

  // how far the building reaches at street level, and up to the top of its base
  const reach = (lo: number, hi: number) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [k, g] of Object.entries(b.groups)) if (k !== 'landscape' && k !== 'railing') { const p = g.positions; for (let i = 0; i < p.length; i += 3) if (p[i + 2] >= lo && p[i + 2] <= hi) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); } } return { x0, x1, y0, y1 }; };
  const s = reach(-1, 0.6);
  if (s.x0 < s.x1) {
    const e = 1.7, W = s.x1 - s.x0, D = s.y1 - s.y0, cx = (s.x0 + s.x1) / 2, cy = (s.y0 + s.y1) / 2;
    box('ground', cx, cy, -0.12, W + 8, D + 8, 0.14, PAVE);
    const line = (n: number, f: (t: number, i: number) => void) => { for (let i = 0; i < n; i++) f((i + 0.5) / n, i); }, gap = full ? 8.5 : 14;
    for (const [len, at] of [[W, (t: number) => [s.x0 + W * t, s.y0 - e]], [W, (t: number) => [s.x0 + W * t, s.y1 + e]], [D, (t: number) => [s.x0 - e, s.y0 + D * t]], [D, (t: number) => [s.x1 + e, s.y0 + D * t]]] as [number, (t: number) => [number, number]][]) {
      const front = at(0)[1] === s.y0 - e && len === W, door = (t: number) => front && Math.abs(t - 0.5) * len < 5;
      line(Math.max(2, Math.round(len / gap)), (t, i) => { if (door(t)) return; const [x, y] = at(t); plant('palm', x, y, 0, 6.6 + ((seed + i * 7) % 5) * 0.75, seed + i * 3.7 + len); });
      if (full) line(Math.max(2, Math.round(len / 2.6)), (t, i) => { if (door(t) || (seed + i) % 5 === 0) return; const [x, y] = at(t); plant('shrub', x, y, 0, 0.72 + ((seed + i * 5) % 4) * 0.12, seed + i * 1.9 + len); });
    }
  }

  // the roof of the base: what is left of it beside the towers
  const z = b.storey.base, T: any[] = profile.towers?.length ? profile.towers : [{ x: 0, y: 0, widthM: profile.widthM, depthM: profile.depthM }];
  if (full && z > 7 && (profile.podiumFloors || 0) > 1 && !profile.poolDeck && !profile.annexes) {
    const d = reach(z - 2.5, z + 0.3), half = (t: any): [number, number] => { const r = ((t.rotation || 0) * Math.PI) / 180, w = t.widthM / 2 + (profile.balconyDepth || 0), q = t.depthM / 2 + (profile.balconyDepth || 0); return [Math.abs(w * Math.cos(r)) + Math.abs(q * Math.sin(r)), Math.abs(w * Math.sin(r)) + Math.abs(q * Math.cos(r))]; };
    const tx0 = Math.min(...T.map((t) => t.x - half(t)[0])), tx1 = Math.max(...T.map((t) => t.x + half(t)[0])), ty0 = Math.min(...T.map((t) => t.y - half(t)[1])), ty1 = Math.max(...T.map((t) => t.y + half(t)[1]));
    const rooms = [{ m: ty0 - d.y0, L: d.x1 - d.x0, f: (u: number, v: number) => [d.x0 + u, d.y0 + v], flat: true }, { m: tx1 < d.x1 ? d.x1 - tx1 : 0, L: d.y1 - d.y0, f: (u: number, v: number) => [d.x1 - v, d.y0 + u], flat: false }, { m: tx0 - d.x0, L: d.y1 - d.y0, f: (u: number, v: number) => [d.x0 + v, d.y0 + u], flat: false }, { m: d.y1 - ty1, L: d.x1 - d.x0, f: (u: number, v: number) => [d.x0 + u, d.y1 - v], flat: true }];
    // plants and furniture only where there really is a roof underneath: bases can be round or smaller than the tower
    const roof: number[][] = []; for (const [k, g] of Object.entries(b.groups)) if (k !== 'railing' && k !== 'landscape') { const p = g.positions, n = g.normals; for (let i = 0; i < p.length; i += 9) if (n[i + 2] > 0.9 && p[i + 2] > z - 1.4 && p[i + 2] < z + 0.4) roof.push([p[i], p[i + 1], p[i + 3], p[i + 4], p[i + 6], p[i + 7]]); }
    const solid = (x: number, y: number) => roof.some(([a, c, e, f, g, h]) => { const s1 = (e - a) * (y - c) - (f - c) * (x - a), s2 = (g - e) * (y - f) - (h - f) * (x - e), s3 = (a - g) * (y - h) - (c - h) * (x - g); return (s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0); }) && T.every((t) => { const [hw, hd] = half(t); return Math.abs(x - t.x) > hw || Math.abs(y - t.y) > hd; });
    const top = z + 0.06, put = (r: (typeof rooms)[0], key: string, u: number, v: number, zz: number, len: number, wide: number, h: number, col: RGB) => { const [x, y] = r.f(u, v); box(key, x, y, zz, r.flat ? len : wide, r.flat ? wide : len, h, col); };
    const best = [...rooms].sort((p, q) => q.m - p.m)[0];
    if (best.m > 6.2 && best.L > 20 && [-1, 1].every((g) => [1, best.m - 1.6].every((v) => solid(...(best.f(best.L / 2 + g * Math.min(13, best.L * 0.29), v) as [number, number]))))) {
      const L = Math.min(24, best.L * 0.52), w = Math.min(6.5, best.m - 3.4), v = 1.6 + w / 2, u = best.L / 2;
      put(best, 'stone', u, v, top, L + 2.6, w + 1.4, 0.1, DECK); put(best, 'pool', u, v, top + 0.02, L, w, 0.13, [0.24, 0.66, 0.76]);
      for (let i = 0; i < Math.floor(L / 2.1); i++) { const q = u - L / 2 + 1 + i * 2.1; put(best, 'stone', q, v + w / 2 + 1.5, top + 0.22, 0.75, 1.9, 0.14, CLOTH); }
      for (const g of [-1, 1]) { const q = u + g * (L / 2 + 4); if (q < 3 || q > best.L - 3 || !solid(...(best.f(q + g * 2, 1) as [number, number]))) continue; put(best, 'stone', q, v, top + 2.6, 3.4, 3, 0.16, CLOTH); for (const [a, c] of [[-1.5, -1.3], [1.5, -1.3], [-1.5, 1.3], [1.5, 1.3]]) put(best, 'stone', q + a, v + c, top, 0.14, 0.14, 2.6, WOOD); put(best, 'stone', q, v, top + 0.3, 2.2, 1.5, 0.3, CLOTH); const [x, y] = best.f(q + g * 3.2, v); if (solid(x, y)) plant('palm', x, y, top, 4.6, seed + g); }
    }
    for (const r of rooms) if (r.m > 2.2) for (let i = 0; i < Math.round(r.L / 2.4); i++) { const u = (i + 0.5) * 2.4; if (u > r.L - 1 || (seed + i * 3) % 4 === 0) continue; const [x, y] = r.f(u, 0.95); if (!solid(x, y)) continue; plant('shrub', x, y, top, 0.55 + ((seed + i) % 3) * 0.1, seed + i * 2.3 + r.L); if (r.m > 5 && r !== best && i % 5 === 2) { const [a, c] = r.f(u, r.m * 0.5); if (solid(a, c)) plant('palm', a, c, top, 4.4, seed + i); } }
  }

  let triangles = 0;
  for (const [k, o] of Object.entries(out)) {
    const g = b.groups[k], join = (a: Float32Array | undefined, c: number[]) => { const r = new Float32Array((a?.length || 0) + c.length); if (a) r.set(a); r.set(c, a?.length || 0); return r; };
    b.groups[k] = { positions: join(g?.positions, o.p), normals: join(g?.normals, o.n), colors: join(g?.colors, o.c) } as TowerGroup; triangles += o.p.length / 9;
  }
  return { ...b, triangles: b.triangles + triangles };
}
