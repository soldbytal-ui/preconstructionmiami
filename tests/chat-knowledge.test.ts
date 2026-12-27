import test from 'node:test';
import assert from 'node:assert/strict';
import { estimate, findCondos, rank, fold } from '../src/lib/chat-knowledge';

// Fictional rows; two borrow real slugs so that the sourced price is used, never the stored one
const row = (o: any) => ({ status: 'PRE_CONSTRUCTION', estCompletion: '2028', neighborhood: { name: 'Example Bay' }, latitude: 25.76, longitude: -80.19, ...o });
const projects = [row({ slug: 'the-rider-residences', name: 'Cheap', priceMin: 9 }), row({ slug: 'cipriani-residences-miami', name: 'Dear' }), row({ slug: 'made-up', name: 'Unpriced', priceMin: 100 }), row({ slug: 'made-up-2', name: 'Done', status: 'COMPLETED' })];

test('a price limit uses sourced prices and names projects without one', () => {
  const out = findCondos({ projects } as any, { area: 'example bay', max_price: 1_000_000 });
  assert.match(out, /^1 match:/);
  assert.match(out, /Cheap/);
  assert.doesNotMatch(out, /Dear|Done/);
  assert.match(out, /1 more fit everything else but publish no price: Unpriced/);
});
test('nothing under the limit still gives the lowest published prices', () => {
  const out = findCondos({ projects } as any, { max_price: 100_000 });
  assert.match(out, /^0 matches:/);
  assert.match(out, /Lowest published prices/);
});
test('county and year filters', () => {
  assert.match(findCondos({ projects } as any, { area: 'Broward' }), /^0 matches/);
  assert.match(findCondos({ projects } as any, { area: 'Miami-Dade', year_to: 2028 }), /^3 matches/);
});
test('costs come from the calculators and refuse unknown cities', () => {
  assert.match(estimate({ price: 1_000_000, city: 'miami' }), /Property tax a year/);
  assert.match(estimate({ price: 1_000_000, city: 'atlantis' }), /^Needs/);
});
test('search puts a title match first and ignores accents', () => {
  const d = (t: string, b: string) => ({ t: fold(t), b: fold(b) });
  assert.equal(rank([d('Other', 'about the café'), d('Café Tower', 'x'), d('Third', 'y')], 'cafe')[0].t, 'cafe tower');
});
