import test from 'node:test';
import assert from 'node:assert/strict';
import { direction, eyeHeight, sayAbove, spread, towersAround, type AroundInput } from '../src/lib/around';

// Fictional towers around a fictional block
const at = { slug: 'me', lat: 25.76, lng: -80.19 };
const t = (slug: string, dLat: number, dLng: number, topM: number): AroundInput => ({ slug, name: slug, href: '/' + slug, lat: at.lat + dLat, lng: at.lng + dLng, topM, floors: 10, stage: 'planned', kind: 'Condo' });

test('distance, direction and radius', () => {
  const r = towersAround(at, [t('me', 0, 0, 90), t('far', 0.01, 0, 90), t('north', 0.002, 0, 90), t('west', 0, -0.001, 30), t('flat', 0.001, 0, 0)]);
  assert.deepEqual(r.map((x) => x.slug), ['west', 'north']);
  assert.equal(direction(r[0].bearing), 'west'); assert.equal(direction(r[1].bearing), 'north');
  assert.ok(Math.abs(r[1].dist - 221) < 2); assert.ok(Math.abs(r[0].dist - 100) < 2);
});
test('eight directions wrap round north', () => { assert.equal(direction(350), 'north'); assert.equal(direction(-90), 'west'); assert.equal(direction(140), 'south-east'); });
test('the sentence counts only towers above the floor', () => {
  const r = towersAround(at, [t('a', 0.002, 0, 90), t('b', 0.001, 0, 90), t('c', 0, 0.001, 90), t('d', 0, -0.001, 20)]);
  assert.equal(sayAbove(r, eyeHeight(100, 20, 10), 10), 'From floor 10, three of the four would rise above you: two to the north and one to the east.');
  assert.equal(sayAbove(r, 95, 20), 'From floor 20, none of the four would rise above you.');
  assert.equal(sayAbove(r.filter((x) => 'ad'.includes(x.slug)), 60, 12), 'From floor 12, one of the two would rise above you, to the north.');
  assert.equal(sayAbove(r.slice(0, 1), 95, 20), 'From floor 20, it would not rise above you.');
});
test('markers are kept apart, even on the same point', () => {
  const p = spread([{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }], 30);
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) assert.ok(Math.hypot(p[i].x - p[j].x, p[i].y - p[j].y) > 28);
});
