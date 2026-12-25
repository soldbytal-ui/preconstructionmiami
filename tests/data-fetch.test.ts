import test from 'node:test';
import assert from 'node:assert/strict';
import { dataFetch, isOutage } from '../src/lib/dataFetch';

// AbortSignal.timeout does not keep Node running by itself, so without this the tests after the first are cancelled, not run
const alive = setInterval(() => {}, 1000);
test.after(() => clearInterval(alive));

const ver = (init: any) => new Headers(init.headers).get('x-data-version');
const opts = (base: any) => ({ version: 'new', previous: 'old', timeoutMs: 40, fallbackMs: 40, base });

test('a healthy answer is used and nothing else is asked', async () => {
  const seen: any[] = [];
  const r = await dataFetch('http://db.test/a', undefined, opts(async (_: any, i: any) => { seen.push(ver(i)); return new Response('new'); }));
  assert.equal(await r.text(), 'new'); assert.deepEqual(seen, ['new']);
});
test('a server error or a hang falls back to the previous version', async () => {
  const hang = (i: any) => new Promise<Response>((_, no) => i.signal.addEventListener('abort', () => no(i.signal.reason)));
  for (const bad of [async () => new Response('x', { status: 504 }), hang]) {
    const r = await dataFetch('http://db.test/a', undefined, opts((_: any, i: any) => (ver(i) === 'new' ? bad(i) : Promise.resolve(new Response('old')))));
    assert.equal(await r.text(), 'old');
  }
});
test('"no such row" is an answer, not an outage', async () => {
  const seen: any[] = [];
  const r = await dataFetch('http://db.test/a', undefined, opts(async (_: any, i: any) => { seen.push(ver(i)); return new Response('{}', { status: 406 }); }));
  assert.equal(r.status, 406); assert.deepEqual(seen, ['new']);
});
test('writes are never repeated, and a full failure is reported', async () => {
  let n = 0;
  await assert.rejects(dataFetch('http://db.test/a', { method: 'POST' }, opts(async () => { n++; throw new Error('down'); }))); assert.equal(n, 1);
  await assert.rejects(dataFetch('http://db.test/a', undefined, opts(async () => { throw new Error('down'); })));
});
test('outage errors are told apart from ordinary ones', () => {
  assert.ok(isOutage({ message: 'fetch failed' })); assert.ok(isOutage({ code: 'PGRST002' })); assert.ok(isOutage({ code: '57014' }));
  assert.ok(!isOutage({ code: 'PGRST116' })); assert.ok(!isOutage({ code: '42P01' })); assert.ok(!isOutage(null));
});
