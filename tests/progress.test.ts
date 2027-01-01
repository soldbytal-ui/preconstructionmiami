import { test } from 'node:test';
import assert from 'node:assert/strict';
import { atFullHeight, progressOf } from '../src/lib/progress';
test('full height is read from the report, and "near" does not count', () => {
  for (const s of ['south-flagler-house', 'ocean-house-surfside', 'botanic-residences', 'tula-residences', 'the-perigon', 'cipriani-residences-miami', 'villa-miami']) assert.equal(atFullHeight(progressOf(s)!.text), true, s);
  for (const s of ['e11even-residences-beyond', 'okan-tower', 'lofty-brickell', 'seven-park']) assert.equal(atFullHeight(progressOf(s)!.text), false, s);
});
