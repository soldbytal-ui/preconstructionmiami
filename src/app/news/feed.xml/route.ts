import { newsArticles, latestNewsDate } from '@/lib/development-news';

// RSS 2.0 feed of the development news (built from src/content/development-news.json)
export const dynamic = 'force-static';

const SITE = 'https://preconstructionmiami.net';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (d: string) => new Date(`${d}T12:00:00Z`).toUTCString();

export function GET() {
  const items = newsArticles.slice(0, 50).map((a) => {
    const url = `${SITE}/news/${a.slug}`;
    const body = `<p>${esc(a.summary)}</p>` + a.sections.map((s) => `<h3>${esc(s.heading)}</h3>` + s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')).join('') + `<p>Sources: ${a.sources.map((s) => `<a href="${esc(s.url)}">${esc(s.name)}</a>`).join(', ')}</p>`;
    return `<item><title>${esc(a.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${rfc822(a.publishedAt)}</pubDate><category>${esc(a.category)}</category><description>${esc(a.summary)}</description><content:encoded><![CDATA[${body}]]></content:encoded><enclosure url="${SITE}${a.image.src}" type="image/${a.image.src.split('.').pop() === 'jpg' ? 'jpeg' : a.image.src.split('.').pop()}" length="0"/></item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>South Florida Development News | PreConstructionMiami.net</title><link>${SITE}/news</link><atom:link href="${SITE}/news/feed.xml" rel="self" type="application/rss+xml"/><description>Project financing, land deals, new projects, zoning votes and companies moving to Miami, across Miami-Dade, Broward and Palm Beach.</description><language>en-us</language><lastBuildDate>${rfc822(latestNewsDate)}</lastBuildDate>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
