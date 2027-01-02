import test from 'node:test';
import assert from 'node:assert/strict';
import { DEPOSITS } from '../src/lib/deposits';
test('every deposit plan adds up to 100% and names its source and date', () => {
  for (const [slug, d] of Object.entries(DEPOSITS)) { assert.equal(d.plan.reduce((s, [n]) => s + n, 0), 100, slug); assert.match(d.url, /^https:/, slug); assert.match(d.date, /20\d\d/, slug); assert.equal(new Set(d.plan.map(([, w]) => w)).size, d.plan.length, slug); }
});
