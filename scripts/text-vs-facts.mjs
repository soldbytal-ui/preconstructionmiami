// After changing floors, homes or a height in the database: finds listings whose written text still gives the old number.
// node scripts/bump-data-version.mjs && node scripts/text-vs-facts.mjs
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
const t = JSON.parse(gunzipSync(readFileSync('data/saved-copy.json.gz'))).tables.projects, rows = Array.isArray(t) ? t : t.rows, n = (s) => Number(String(s).replace(/,/g, ''));
const SKIP = new Set(['1250-west-avenue-miami-beach']); // its text also names the older building on the site
const AREA = Object.fromEntries(JSON.parse(gunzipSync(readFileSync('data/saved-copy.json.gz'))).tables.neighborhoods.map((a) => [a.id, a.name]));
let bad = 0;
for (const p of rows) for (const k of ['description', 'longDescription', 'metaDescription', 'faqJson']) {
  const s = typeof p[k] === 'string' ? p[k] : JSON.stringify(p[k] || ''), say = (m, now) => { bad++; console.log(`${p.slug} ${k}: "${m}", database ${now}`); };
  if (SKIP.has(p.slug)) continue;
  for (const m of s.matchAll(/(?:has|at) ([\d,]+) (?:storeys|stories) (?:and|with) ([\d,]+) residences/g)) if (n(m[1]) !== p.floors || n(m[2]) !== p.totalUnits) say(m[0], `${p.floors} and ${p.totalUnits}`);
  for (const m of s.matchAll(/\ban? (\d+)-store?y/g)) if (n(m[1]) !== p.floors) say(m[0], p.floors);
  for (const m of s.matchAll(/ompletion (?:is|was) (?:currently )?expected in [^."]{0,20}?(20\d\d)/g)) if (p.estCompletion && p.status !== 'COMPLETED' && !String(p.estCompletion).includes(m[1])) say(m[0], p.estCompletion);
  for (const m of s.matchAll(/## Location (?:in|on) (?:the )?([^\n#]+)/g)) if (AREA[p.neighborhoodId] && m[1].trim() !== AREA[p.neighborhoodId] && !['onix-delray-beach', 'atelier-residences-miami', 'vista-harbor-residences-and-yacht-club'].includes(p.slug)) say(m[0], AREA[p.neighborhoodId]); // those three name a more exact place
  for (const m of s.matchAll(/height is about ([\d,]+) feet/g)) if (p.heightM && Math.abs(n(m[1]) - p.heightM * 3.2808) > 3) say(m[0], `${Math.round(p.heightM * 3.2808)} feet`);
}
console.log(bad ? `${bad} to fix` : 'All listing texts match the database.');
