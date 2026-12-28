import test from 'node:test';
import assert from 'node:assert/strict';
import { answer } from '../src/lib/saved-copy';
import { dataFetch, forgetOutage } from '../src/lib/dataFetch';

// Fictional rows
const db = {
  neighborhoods: [{ id: 'n1', name: 'Example Bay' }],
  developers: [{ id: 'd1', name: 'Example Homes', logoUrl: null }],
  projects: [
    { id: '1', name: 'Alpha, Tower', slug: 'alpha', floors: 40, status: 'PLANNED', neighborhoodId: 'n1', developerId: 'd1', massing: { filed: 1 } },
    { id: '2', name: 'beta', slug: 'beta', floors: null, status: null, neighborhoodId: null, developerId: 'd1', massing: null },
    { id: '3', name: 'Gamma', slug: 'gamma', floors: 9, status: 'COMPLETED', neighborhoodId: 'n1', developerId: 'd1', massing: {} },
  ],
};
const ask = async (q: string, headers = {}) => { const r = answer(`https://x.test/rest/v1/${q}`, { headers }, db as any); return r && { status: r.status, range: r.headers.get('content-range'), body: await r.json() }; };

test('embeds, filters and nulls behave as in the database', async () => {
  assert.deepEqual((await ask('projects?select=slug,area:neighborhoods(name)&status=neq.COMPLETED'))!.body, [{ slug: 'alpha', area: { name: 'Example Bay' } }]);
  assert.deepEqual((await ask('projects?select=slug&floors=gte.9&order=floors.desc'))!.body.map((r: any) => r.slug), ['alpha', 'gamma']);
  assert.deepEqual((await ask('projects?select=slug&order=floors.desc'))!.body.map((r: any) => r.slug), ['beta', 'alpha', 'gamma']);
  assert.deepEqual((await ask('projects?select=slug&name=in.("Alpha, Tower",beta)'))!.body.length, 2);
  assert.deepEqual((await ask('projects?select=slug&massing->filed=not.is.null'))!.body, [{ slug: 'alpha' }]);
  assert.deepEqual((await ask('projects?select=slug&or=(name.ilike.*ALPHA*,name.ilike.*bet*)'))!.body.length, 2);
  assert.deepEqual((await ask('neighborhoods?select=name,projects(count)'))!.body, [{ name: 'Example Bay', projects: [{ count: 2 }] }]);
});
test('single rows, counts and pages', async () => {
  const one = { accept: 'application/vnd.pgrst.object+json' };
  assert.equal((await ask('projects?select=*&slug=eq.beta', one))!.body.name, 'beta');
  const none = await ask('projects?select=*&slug=eq.nothing', one);
  assert.equal(none!.status, 406); assert.equal(none!.body.code, 'PGRST116');
  assert.equal((await ask('projects?select=slug&offset=1&limit=1', { prefer: 'count=exact' }))!.range, '1-1/3');
});
test('anything it does not understand is left unanswered', async () => {
  for (const q of ['leads?select=*', 'projects?select=nope', 'projects?select=slug&name=fts.x', 'projects?select=slug&and=(a.eq.1)']) assert.equal(await ask(q), null, q);
});
test('a failed database is answered from the copy, then left alone for a while', async () => {
  forgetOutage(); let asked = 0;
  const o = { version: 'a', previous: 'b', saved: async () => new Response('copy'), base: (async () => { asked++; throw new Error('down'); }) as any };
  for (let i = 0; i < 3; i++) assert.equal(await (await dataFetch('https://x.test/a', undefined, o)).text(), 'copy');
  assert.equal(asked, 1); forgetOutage();
});
