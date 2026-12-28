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
