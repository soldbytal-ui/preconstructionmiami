import test from 'node:test';
import assert from 'node:assert/strict';
import { fillTables, liveGuide, isLiveGuide, type GuideProject } from '../src/lib/live-guides';

// Fictional projects only
const p = (slug: string, o: Partial<GuideProject> = {}): GuideProject => ({ slug, name: slug, status: 'UNDER_CONSTRUCTION', estCompletion: '2027', floors: 20, totalUnits: 100, priceMin: 700000, updatedAt: '2026-12-01 10:00:00', neighborhood: { name: 'Brickell', slug: 'brickell' }, developer: { name: 'Example Co' }, ...o });
const post = (slug: string) => ({ slug, title: 'Stored title', content: 'Stored text', updatedAt: '2026-11-21 00:00:00' }) as any;
const now = new Date('2026-12-25T12:00:00Z');

test('an area guide lists its unfinished projects and leaves finished ones out', () => {
  const g = liveGuide(post('best-new-condos-brickell-2027'), [p('sample-a'), p('sample-b', { floors: 60 }), p('sample-done', { status: 'COMPLETED' }), p('sample-far', { neighborhood: { name: 'Edgewater', slug: 'edgewater' } })], now);
  assert.match(g.title, /All 2 Compared/);
  assert.ok(g.content.includes('/properties/sample-b') && !g.content.includes('sample-done') && !g.content.includes('sample-far'));
  assert.equal(g.updatedAt, '2026-12-01 10:00:00');
});
test('the 2026 guide keeps finished projects apart, also after New Year', () => {
  const rows = [p('sample-late', { estCompletion: '2026' }), p('sample-later', { estCompletion: '2025' }), p('sample-done', { status: 'COMPLETED', estCompletion: '2026' }), p('sample-2027')];
  for (const d of [now, new Date('2027-01-05T12:00:00Z')]) {
    const [left, done] = liveGuide(post('new-miami-condos-completing-2026'), rows, d).content.split('## Finished in 2026');
    assert.ok(left.includes('sample-late') && left.includes('sample-later') && !left.includes('sample-done') && !left.includes('sample-2027'));
    assert.ok(done.includes('/properties/sample-done'));
  }
});
test('price guides skip sold-out projects', () => {
  const g = liveGuide(post('new-miami-condos-under-1-million'), [p('sample-a'), p('sample-b', { priceMin: 500000 }), p('sample-sold', { soldOut: true }), p('sample-dear', { priceMin: 2000000 })], now);
  assert.ok(!g.content.includes('sample-sold') && !g.content.includes('sample-dear'));
});
test('other posts, and a failed read, keep the stored text', () => {
  assert.equal(isLiveGuide('how-deposits-work'), false);
  assert.equal(liveGuide(post('how-deposits-work'), [p('a'), p('b')], now).content, 'Stored text');
  assert.equal(liveGuide(post('best-new-condos-brickell-2027'), null, now).content, 'Stored text');
});
test('tables inside older guides list unfinished projects of that area, and never leave the marker behind', () => {
  const t = fillTables('Before\n\n[[projects:edgewater]]\n\nAfter', [p('sample-a', { neighborhood: { name: 'Edgewater', slug: 'edgewater' } }), p('sample-done', { status: 'COMPLETED', neighborhood: { name: 'Edgewater', slug: 'edgewater' } }), p('sample-b')]);
  assert.ok(t.includes('/properties/sample-a') && !t.includes('sample-done') && !t.includes('sample-b') && t.endsWith('After'));
  assert.ok(!fillTables('[[projects:edgewater]]', null).includes('[['));
});
test('developer and area tables count shared projects for each partner and skip finished ones', () => {
  const rows = [p('sample-a', { developer: { name: 'Sample Co, Partner Co' } }), p('sample-b', { developer: { name: 'Sample Co' } }), p('sample-done', { status: 'COMPLETED', developer: { name: 'Sample Co' } })];
  const t = fillTables('[[developers]]\n\n[[areas:brickell,edgewater]]', rows);
  assert.match(t, /\*\*Sample Co\*\* \| 2 \| 200/);
  assert.ok(!t.includes('Partner Co') && !t.includes('sample-done') && !t.includes('[['));
});
