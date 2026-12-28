import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import { matcher, search } from '../src/lib/place-search';
const T = JSON.parse(gunzipSync(readFileSync('data/saved-copy.json.gz')).toString()).tables, all = [...T.projects, ...T.buildings];
const run = (q: string) => search(q, (rank) => all.map((b: any) => ({ b, m: rank(b.name, b.address) })).filter((x: any) => x.m)).sort((x: any, y: any) => y.m.score - x.m.score || x.b.name.length - y.b.name.length).map((x: any) => x.b);
const m = (q: string, n: string, a?: string) => matcher(q)(n, a);
test('names: exact, start, inside, any word order', () => {
  assert.equal(m('una residences', 'Una Residences')?.score, 4);
  assert.ok(m('residences una', 'Una Residences'));
  assert.equal(m('zzz', 'Una Residences'), null);
});
test('addresses however they are written', () => {
  for (const q of ['3131 ne 7th ave', '3131 Northeast 7th Avenue', '3131 NE 7', '3131 N.E. 7 Ave Miami']) assert.ok(m(q, 'Tower', '3131 NE 7th Ave, Miami, FL')?.byAddress, q);
  assert.equal(m('3131 ne 7th ave', 'Tower', '3131 NE 17th Ave, Miami, FL'), null);
  assert.equal(m('313 ne 7th ave', 'Tower', '3131 NE 7th Ave, Miami, FL'), null);
});
test('a house number inside a range, on the right side of the street', () => {
  const a = '3001-3071 Carambola Circle, Coconut Creek, FL';
  assert.ok(m('3051 carambola', 'Pond Apple', a)); assert.equal(m('3050 carambola', 'Pond Apple', a), null); assert.equal(m('3101 carambola', 'Pond Apple', a), null);
});
test('a slip only counts when nothing else fits', () => {
  assert.equal(matcher('waldrof')('Waldorf Astoria Residences Miami'), null);
  assert.ok(run('waldrof').some((b: any) => /Waldorf/.test(b.name)));
  assert.ok(run('continum').some((b: any) => /Continuum/.test(b.name)));
});
test('every building is found by its own address', () => {
  const rows = T.buildings.filter((b: any) => /^\d+ /.test(b.address || '')), miss = rows.filter((b: any) => !matcher(b.address.split(',')[0])(b.name, b.address));
  assert.ok(rows.length > 5000); assert.ok(miss.length < rows.length * 0.005, `${miss.length} of ${rows.length}: ${miss.slice(0, 5).map((b: any) => b.address).join('; ')}`);
});
test('the street has to match, not only the city, and a street alone works', () => {
  assert.equal(m('400 sunny isles', 'Coastal Towers', '400 Kingspoint Dr, Sunny Isles Beach, FL'), null);
  assert.ok(m('ne 7th ave', 'Tower', '3131 NE 7th Ave, Miami, FL')?.byAddress);
  assert.equal(m('ne 7th ave', 'Tower', '3131 NE 17th Ave, Miami, FL'), null);
});
