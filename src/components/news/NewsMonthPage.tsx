import Link from 'next/link';
import { newsMonths, type NewsMonth } from '@/lib/development-news';
import { NEWS_CATEGORIES, newsDate, newsSrcSet } from '@/lib/development-news-data';
import { generateBreadcrumbSchema } from '@/lib/seo';

const base = 'https://preconstructionmiami.net';
const list = (x: string[]) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} and ${x[x.length - 1]}`);

export const monthTitle = (m: NewsMonth) => `Miami New Development News: ${m.name}`;
export const monthSummary = (m: NewsMonth) => `${m.articles.length} dated, source-linked stories on South Florida development from ${m.name}: loans, land deals, new towers and construction progress.`;

/** One month of development news on a page: a table to scan, then each story in short, grouped by subject. */
export default function NewsMonthPage({ month: m }: { month: NewsMonth }) {
  const url = `${base}/news/${m.slug}`, title = monthTitle(m), areas = Array.from(new Set(m.articles.map((a) => a.area.split(', ').pop() as string)));
  const groups = NEWS_CATEGORIES.map((c) => ({ c, list: m.articles.filter((a) => a.category === c) })).filter((g) => g.list.length);
  const links = Array.from(new Map(m.articles.flatMap((a) => a.related || []).map((r) => [r.href, r])).values());
  const others = newsMonths.filter((x) => x.slug !== m.slug);
  const page = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description: monthSummary(m), url, dateModified: m.updated, image: `${base}${m.articles[0].image.src}`,
    mainEntity: { '@type': 'ItemList', numberOfItems: m.articles.length, itemListElement: m.articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/news/${a.slug}`, name: a.title })) },
  };
  const crumb = generateBreadcrumbSchema([{ name: 'Home', url: base }, { name: 'News', url: `${base}/news` }, { name: m.name, url }]);
  return (
    <>
      {[page, crumb].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, '\\u003c') }} />)}
      <div className="g page pnews pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / {m.name}</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">Month in review · updated {newsDate(m.updated)}</div>
              <h1>Miami new development news: {m.name}</h1>
              <p>{m.articles.length} stories from {m.name}, covering {list(areas)}. Each is dated and links to its sources, and proposed plans are kept apart from approved ones.</p>
            </div>
          </header>
          <section className="gblock" id="month">
            <div className="sectitle"><div><h2>The month at a glance</h2></div></div>
            <div className="overflow-x-auto">
              <table className="datatable">
                <thead><tr><th scope="col">Story</th><th scope="col">Date</th><th scope="col">Area</th><th scope="col">Key figure</th><th scope="col">Where it stands</th></tr></thead>
                <tbody>{m.articles.map((a) => <tr key={a.slug}><td className="min-w-[220px]"><Link href={`/news/${a.slug}`}>{a.title}</Link></td><td className="whitespace-nowrap">{newsDate(a.eventDate).replace(/, \d{4}$/, '')}</td><td>{a.area}</td><td className="min-w-[150px]">{a.facts[0] ? `${a.facts[0].label}: ${a.facts[0].value}` : ''}</td><td className="min-w-[200px]">{a.status}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
          {groups.map((g) => (
            <section className="gblock" key={g.c} id={g.c.toLowerCase().replace(/[^a-z]+/g, '-')}>
              <div className="sectitle"><div><h2>{g.c}</h2></div></div>
              <div className="posts">
                {g.list.map((a) => (
                  <article className="blogcard news" key={a.slug}>
                    <figure className="art">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.image.src} srcSet={newsSrcSet(a.image)} sizes="(max-width: 760px) 100vw, 400px" alt={a.image.alt} width={a.image.width} height={a.image.height} loading="lazy" decoding="async" />
                    </figure>
                    <div>
                      <span className="eyebrow">{a.area} · {a.eventDateLabel} {newsDate(a.eventDate)}</span>
                      <h3><Link href={`/news/${a.slug}`}>{a.title}</Link></h3>
                      <p>{a.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
          <section className="gblock" id="next">
            <div className="sectitle"><div><h2>The projects and areas in these stories</h2></div></div>
            <div className="chips">{links.map((r) => <Link key={r.href} href={r.href}>{r.name}</Link>)}<Link href="/miami-condo-pipeline">Condo pipeline</Link></div>
            <p><Link href="/news">All development news</Link>{others.map((x) => <span key={x.slug}> · <Link href={`/news/${x.slug}`}>{x.name}</Link></span>)}</p>
          </section>
        </div>
      </div>
    </>
  );
}
