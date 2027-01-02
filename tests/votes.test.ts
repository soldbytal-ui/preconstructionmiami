import test from 'node:test';
import assert from 'node:assert/strict';
import { DECIDED, VOTES, upcomingVotes } from '../src/lib/votes';

test('every city vote names a source with a link and a date', () => {
  for (const v of [...VOTES, ...DECIDED]) {
    assert.ok(v.src.length, v.name);
    for (const s of v.src) assert.ok(/^https:\/\//.test(s.url) && s.date && s.name, v.name);
  }
});
test('a vote whose day has passed leaves the list; undated ones stay last', () => {
  assert.equal(upcomingVotes('2027-01-13')[0].date, '2027-01-13');
  assert.ok(upcomingVotes('2027-01-14').every((v) => !v.date || v.date >= '2027-01-14'));
  const l = upcomingVotes('2027-01-02').map((v) => !!v.date);
  assert.equal(l.lastIndexOf(true) < l.indexOf(false), true);
});
