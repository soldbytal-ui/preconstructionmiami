import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DETAILS } from '../src/lib/listing-details';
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
