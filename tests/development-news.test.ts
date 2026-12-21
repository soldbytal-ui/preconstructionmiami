import test from 'node:test';
import assert from 'node:assert/strict';
import archive from '../src/content/development-news.json';
import { validateNews, newsDate } from '../src/lib/development-news-data';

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
