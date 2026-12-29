import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DETAILS } from '../src/lib/listing-details';
import { ON_HOLD, SALES_PAUSED, onHold } from '../src/lib/on-hold';
import { projectFacts } from '../src/lib/facts';
import { currentCompletion } from '../src/lib/utils';
test('every added listing text names a dated source', () => {
  for (const [slug, d] of Object.entries(DETAILS)) {
    assert.ok(d.text.length && d.src.length, slug);
    for (const s of d.src) assert.ok(s.url.startsWith('https://') && /20\d\d/.test(s.date) && s.name, slug);
    assert.ok(!/famil(y|ies) (living|friendly)|perfect for|ideal for/i.test(d.text.join(' ')), slug);
  }
});
test('an unknown completion date is never printed as TBD', () => {
  assert.equal(currentCompletion('Completion is expected in TBD.', 'TBD', 'PRE_CONSTRUCTION'), 'No completion date is published at the moment.');
});
test('a stopped project is never called under construction', () => {
  const p: any = { slug: 'legacy-at-miami-worldcenter', name: 'Legacy', status: 'UNDER_CONSTRUCTION', estCompletion: null };
  assert.ok(onHold(p)); assert.equal(projectFacts([p]).building.length, 0);
  for (const s of [...Object.keys(ON_HOLD), ...Object.keys(SALES_PAUSED)]) assert.ok(DETAILS[s], s);
});

test('the last word on building work agrees with the status on the listing', async () => {
  const { gunzipSync } = await import('node:zlib'), { readFileSync } = await import('node:fs');
  const { PROGRESS_SLUGS, progressOf } = await import('../src/lib/progress');
  const rows: any[] = JSON.parse(gunzipSync(readFileSync('data/saved-copy.json.gz')).toString()).tables.projects, status = new Map(rows.map((p) => [p.slug, p.status]));
  for (const slug of PROGRESS_SLUGS) {
    const p = progressOf(slug)!, st = status.get(slug); assert.ok(p.source?.url, slug);
    if (p.stage === 'started') assert.ok(st === 'UNDER_CONSTRUCTION' || st === 'NEAR_COMPLETION' || st === 'COMPLETED', `${slug} ${st}`);
    if (p.stage === 'waiting') assert.equal(st, 'PRE_CONSTRUCTION', slug);
  }
});
