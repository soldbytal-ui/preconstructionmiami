import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import archive from '../src/content/development-news.json';
import { validateNews, newsDate, newsSmall } from '../src/lib/development-news-data';

test('news archive is valid, ordered and has a unique route per story', () => {
  const articles = validateNews(archive);
  assert.equal(articles.length, archive.length);
  assert.equal(new Set(articles.map(a => a.slug)).size, articles.length);
  for (let i = 1; i < articles.length; i++) assert.ok(articles[i - 1].publishedAt >= articles[i].publishedAt);
});
test('invalid dates, duplicate slugs and unsafe source URLs fail validation', () => {
  const first = archive[0];
  assert.throws(() => validateNews([first, first]));
  assert.throws(() => validateNews([{ ...first, eventDate: '2026-02-31' }]));
  assert.throws(() => validateNews([{ ...first, sources: [{ name: 'Unsafe', url: 'javascript:alert(1)' }] }]));
  assert.throws(() => validateNews([{ ...first, sources: [] }]));
});
test('date-only publication timestamps are stable across timezones', () => {
  assert.equal(newsDate('2026-12-21'), 'Dec 21, 2026');
});
test('a story photo must be on our own storage and credited', () => {
  const first = archive[0];
  const ok = { src: '/news/example.webp', width: 1600, height: 900, alt: 'x', credit: 'Jane Doe', license: 'CC BY 4.0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:X.jpg' };
  assert.doesNotThrow(() => validateNews([{ ...first, image: ok }]));
  assert.throws(() => validateNews([{ ...first, image: { ...ok, src: 'https://example.com/a.jpg' } }]));
  assert.throws(() => validateNews([{ ...first, image: { ...ok, credit: '' } }]));
  const { image: _img, ...noImage } = first as Record<string, unknown>;
  assert.throws(() => validateNews([noImage]));
});
test('every story photo has its file and its 800px copy for phones', () => {
  for (const a of archive) for (const src of [a.image.src, newsSmall(a.image.src)]) assert.ok(existsSync(`public${src}`), `missing public${src}`);
});
