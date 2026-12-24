import archive from '@/content/development-news.json';
import { validateNews } from './development-news-data';

export const newsArticles = validateNews(archive);
export const latestNewsDate = newsArticles.reduce((max,a) => a.updatedAt > max ? a.updatedAt : max, '2026-12-21');
export function findNewsArticle(slug: string) { return newsArticles.find(a => a.slug === slug); }

// Month round-ups at /news/december-2026, built from the stories themselves. A month gets a page once it has five stories.
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
export type NewsMonth = { slug: string; name: string; key: string; articles: typeof newsArticles; updated: string };
export const newsMonths: NewsMonth[] = Array.from(new Set(newsArticles.map((a) => a.eventDate.slice(0, 7)))).sort().reverse().map((key) => {
  const m = MONTHS[Number(key.slice(5)) - 1], articles = newsArticles.filter((a) => a.eventDate.startsWith(key)).sort((a, b) => b.eventDate.localeCompare(a.eventDate));
  return { slug: `${m}-${key.slice(0, 4)}`, name: `${m[0].toUpperCase()}${m.slice(1)} ${key.slice(0, 4)}`, key, articles, updated: articles.reduce((x, a) => (a.updatedAt > x ? a.updatedAt : x), '') };
}).filter((m) => m.articles.length >= 5);
export function findNewsMonth(slug: string) { return newsMonths.find((m) => m.slug === slug); }
export function monthOf(a: { eventDate: string }) { return newsMonths.find((m) => a.eventDate.startsWith(m.key)); }
