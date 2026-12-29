// Saves the public tables to data/saved-copy.json.gz (see src/lib/saved-copy.ts): about 20 light questions with the public key.
// Refuses to write a copy that lost rows, so a struggling database cannot damage it. --allow-fewer after rows were really removed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
const src = readFileSync('src/lib/supabase.ts', 'utf8'), URL_ = 'https://fnyrtptmcazhmoztmuay.supabase.co', key = src.match(/'(eyJ[^']+)'/)[1];
const f = 'data/saved-copy.json.gz', old = existsSync(f) ? JSON.parse(gunzipSync(readFileSync(f)).toString()) : null, tables = {};
for (const t of ['projects', 'neighborhoods', 'developers', 'blog_posts', 'buildings', 'idx_listings']) {
  const rows = [];
  for (let offset = 0; ; offset += 1000) {
    const filter = t === 'blog_posts' ? '&publishedAt=not.is.null' : '';
    const res = await fetch(`${URL_}/rest/v1/${t}?select=*&order=${t === 'idx_listings' ? 'key' : 'id'}.asc&offset=${offset}&limit=1000${filter}`, { headers: { apikey: key }, signal: AbortSignal.timeout(60000) });
    if (!res.ok) throw new Error(`${t}: ${res.status}`);
    const page = await res.json(); rows.push(...page);
    if (page.length < 1000) break;
    await new Promise((r) => setTimeout(r, 400));
  }
  const had = old?.tables[t]?.length || 0;
  if (rows.length < had && !process.argv.includes('--allow-fewer')) throw new Error(`${t}: ${rows.length} rows, ${had} before. Nothing written.`);
  if (t === 'projects') { const gone = [...readFileSync('src/lib/merged.ts', 'utf8').matchAll(/'([\w-]+)': '[\w-]+'/g)].map((m) => m[1]); for (const g of gone) { const i = rows.findIndex((r) => r.slug === g); if (i >= 0) rows.splice(i, 1); } }
  tables[t] = rows; console.log(t, rows.length);
}
writeFileSync(f, gzipSync(JSON.stringify({ at: new Date().toISOString(), tables }), { level: 9 }));
