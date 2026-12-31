import test from 'node:test';
import assert from 'node:assert/strict';
import { clock, saySun, sunAt, sunOnSide, tallAround } from '../src/lib/sun';

const lat = 25.76, lng = -80.19;
test('the sun stands where it should over Miami', () => {
  // 21 June: nearly overhead at solar noon (about 1:23 pm on the clock); 21 December: about 41 degrees up
  assert.ok(sunAt(lat, lng, new Date(Date.UTC(2026, 5, 21, 17, 23))).alt > 87);
  const w = sunAt(lat, lng, new Date(Date.UTC(2026, 11, 21, 17, 19))); assert.ok(Math.abs(w.alt - 40.8) < 0.5); assert.ok(Math.abs(w.az - 180) < 2);
});
test('morning sun in the east, evening sun in the west, none in the north in winter', () => {
  const e = sunOnSide(lat, lng, 90, 5), w = sunOnSide(lat, lng, 270, 5), n = sunOnSide(lat, lng, 0, 11);
  assert.ok(e.from < 420 && e.to < 830); assert.ok(w.from > 780 && w.to > 1170); assert.equal(n.hours, 0); assert.equal(saySun(n), 'none');
});
test('a taller neighbour shades the low floors first', () => {
  const tall = tallAround({ lat, lng }, [{ lat, lng: lng + 0.0006, top: 150 }, { lat, lng, top: 150 }]); assert.equal(tall.length, 1); assert.ok(Math.abs(tall[0].bearing - 90) < 1);
  const low = sunOnSide(lat, lng, 90, 2, 10, tall), high = sunOnSide(lat, lng, 90, 2, 149, tall);
  assert.ok(low.hours < low.open - 0.5); assert.equal(high.hours, high.open);
});
test('clock times', () => { assert.equal(clock(400), '6:40 am'); assert.equal(clock(785), '1:10 pm'); assert.equal(clock(725), '12:10 pm'); });
