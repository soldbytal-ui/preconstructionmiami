import test from 'node:test';
import assert from 'node:assert/strict';
import { FACTS, SRC, fromPrice, honest } from '../src/lib/sourced';

test('every published price names a source with a link and a date', () => {
  for (const [slug, f] of Object.entries(FACTS)) if (f.from) { assert.ok(f.src && SRC[f.src], slug); assert.ok(f.from >= 300000 && f.from <= 40000000, slug); assert.match(fromPrice(slug)!, /\$/, slug); }
  for (const s of Object.values(SRC)) { assert.match(s.url, /^https:/); assert.match(s.date, /20\d\d$/); }
});
test('a stored price without a source is never shown', () => {
  assert.equal((honest({ slug: 'no-such-tower', status: 'PRE_CONSTRUCTION', priceMin: 1 }) as any).priceMin, null);
  assert.equal((honest({ slug: 'tula-residences', status: 'UNDER_CONSTRUCTION', priceMin: 1 }) as any).priceMin, 1995000);
});
