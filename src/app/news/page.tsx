import type { Metadata } from 'next';
import Link from 'next/link';
import NewsFeed from '@/components/news/NewsFeed';
import { newsArticles, newsMonths, latestNewsDate } from '@/lib/development-news';
import { newsDate } from '@/lib/development-news-data';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';

const url = 'https://preconstructionmiami.net/news';
const title = 'South Florida Development News';
const description = 'South Florida project financing, land deals, new developments, zoning votes and companies moving to Miami, each story dated and source-linked.';

export const metadata: Metadata = {
  title, description, alternates: { canonical: url, types: { 'application/rss+xml': `${url}/feed.xml` } },
  openGraph: { title, description, url, type: 'website', images: DEFAULT_OG },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
};
export const dynamic = 'force-static';

// Stories live in src/content/development-news.json (validated at build time); see docs/DEVELOPMENT-NEWS.md
export default function NewsPage() {
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'News', url }]);
  const listing = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url,
    mainEntity: { '@type': 'ItemList', numberOfItems: newsArticles.length, itemListElement: newsArticles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${url}/${a.slug}`, name: a.title })) },
  };
  const cards = newsArticles.map(({ sections: _s, sources: _src, ...a }) => a);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listing).replace(/</g, '\\u003c') }} />
      <div className="g page pnews pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / News</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">Development news · updated {newsDate(latestNewsDate)}</div>
              <h1>Miami development news</h1>
              <p>Project financing, land deals, new projects, zoning votes and companies moving to Miami, across Miami-Dade, Broward and Palm Beach. Checked every morning. Every story is dated, separates proposed figures from approved ones, and links to the reporting or public records behind it.</p>
            </div>
          </header>
          <NewsFeed articles={cards} />
          {newsMonths.length > 0 && (
            <section className="gblock" id="months">
              <div className="sectitle"><div><h2>Month by month</h2></div></div>
              <div className="chips">{newsMonths.map((m) => <Link key={m.slug} href={`/news/${m.slug}`}>{m.name}: {m.articles.length} stories</Link>)}</div>
            </section>
          )}
          <section className="gblock" id="next">
            <div className="sectitle"><div><h2>Follow the pipeline</h2></div></div>
            <p>The projects behind the headlines, with stage, height and completion for each.</p>
            <div className="chips"><Link href="/new-condos">All new condos</Link><Link href="/construction">All construction in South Florida</Link><Link href="/miami-condo-pipeline">Condo pipeline</Link><Link href="/miami-condo-pipeline#votes">City votes to watch</Link><Link href="/miami-3d">Miami 3D map</Link><Link href="/blog">Buyer guides</Link></div>
          </section>
        </div>
      </div>
    </>
  );
}
