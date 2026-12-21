import archive from '@/content/development-news.json';
import { validateNews } from './development-news-data';

export const newsArticles = validateNews(archive);
export const latestNewsDate = newsArticles.reduce((max,a) => a.updatedAt > max ? a.updatedAt : max, '2026-12-21');
export function findNewsArticle(slug: string) { return newsArticles.find(a => a.slug === slug); }
