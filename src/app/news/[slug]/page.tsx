import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findNewsArticle, findNewsMonth, monthOf, newsArticles, newsMonths } from '@/lib/development-news';
import NewsMonthPage, { monthSummary, monthTitle } from '@/components/news/NewsMonthPage';
import { newsDate, newsSrcSet } from '@/lib/development-news-data';
import { DEFAULT_OG, fitDesc, fitTitle, generateBreadcrumbSchema } from '@/lib/seo';

type Props = { params: { slug: string } };
const base = 'https://preconstructionmiami.net';
const arrow = <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() { return [...newsArticles, ...newsMonths].map((a) => ({ slug: a.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const m = findNewsMonth(params.slug);
  if (m) {
    const title = monthTitle(m), description = fitDesc(monthSummary(m)), im = m.articles[0].image;
    return {
      title: { absolute: title }, description, alternates: { canonical: `${base}/news/${m.slug}` },
      openGraph: { title, description, url: `${base}/news/${m.slug}`, type: 'website', images: [{ url: `${base}${im.src}`, width: im.width, height: im.height, alt: im.alt }] },
      twitter: { card: 'summary_large_image', title, description, images: [`${base}${im.src}`] },
    };
  }
  const a = findNewsArticle(params.slug);
  if (!a) return { title: 'News story not found', robots: { index: false } };
  const url = `${base}/news/${a.slug}`;
  return {
    title: { absolute: fitTitle(a.title) }, description: fitDesc(a.summary), alternates: { canonical: url },
    openGraph: { title: a.title, description: a.summary, type: 'article', url, publishedTime: a.publishedAt, modifiedTime: a.updatedAt, images: a.image ? [{ url: `${base}${a.image.src}`, width: a.image.width, height: a.image.height, alt: a.image.alt }] : DEFAULT_OG },
    twitter: { card: 'summary_large_image', title: a.title, description: a.summary, images: [a.image ? `${base}${a.image.src}` : '/og-image.png'] },
  };
}

// Biscayne layout (as the blog article, handoff page 22): crumb / intro / reading grid with an at-a-glance panel
export default function NewsArticlePage({ params }: Props) {
  const m = findNewsMonth(params.slug);
  if (m) return <NewsMonthPage month={m} />;
  const a = findNewsArticle(params.slug);
  if (!a) notFound();
  const month = monthOf(a);
  const url = `${base}/news/${a.slug}`;
  const org = { '@type': 'Organization', name: 'PreConstructionMiami.net', url: base };
  const schema = {
    '@context': 'https://schema.org', '@type': 'NewsArticle', headline: a.title, description: a.summary, url, mainEntityOfPage: url,
    datePublished: a.publishedAt, dateModified: a.updatedAt, articleSection: a.category, author: org,
    publisher: { ...org, logo: { '@type': 'ImageObject', url: `${base}/icon.png` } }, image: a.image ? `${base}${a.image.src}` : `${base}/og-image.png`,
    citation: a.sources.map((s) => s.url), contentLocation: { '@type': 'Place', name: a.address ? `${a.address}` : a.area },
  };
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', url: base }, { name: 'News', url: `${base}/news` }, { name: a.title, url }]);
  const related = newsArticles.filter((n) => n.slug !== a.slug).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3);
  return (
    <>
      {[schema, breadcrumb].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, '\\u003c') }} />)}
      <div className="g page p22 pnews pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / {a.category}</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">{a.category} · {a.area}</div>
              <h1>{a.title}</h1>
              <p>{a.summary}</p>
              <p className="byline">PreConstructionMiami.net · <time dateTime={a.publishedAt}>Published {newsDate(a.publishedAt)}</time>{a.updatedAt !== a.publishedAt && <> · <time dateTime={a.updatedAt}>Updated {newsDate(a.updatedAt)}</time></>}</p>
            </div>
          </header>

          {a.image && (
            <figure className="art cover newscover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.image.src} srcSet={newsSrcSet(a.image)} sizes="(max-width: 1200px) 100vw, 1200px" alt={a.image.alt} width={a.image.width} height={a.image.height} fetchPriority="high" />
              <figcaption>
                {/rendering/i.test(a.image.license) ? 'Rendering' : 'Photo'}: {a.image.credit}, <a href={a.image.sourceUrl} target="_blank" rel="noopener noreferrer">source</a>, {a.image.licenseUrl ? <a href={a.image.licenseUrl} target="_blank" rel="noopener noreferrer license">{a.image.license}</a> : a.image.license}{a.image.modified ? ` (${a.image.modified})` : ''}
              </figcaption>
            </figure>
          )}

          <div className="readgrid">
            <aside aria-label="At a glance">
              <b>At a glance</b>
              <p className="newsstatus">{a.status}</p>
              <dl className="facts">
                <div><dt>{a.eventDateLabel}</dt><dd>{newsDate(a.eventDate)}</dd></div>
                {a.address && <div><dt>Location</dt><dd>{a.address}</dd></div>}
                {a.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            </aside>
            <article className="story">
              <div>
                <div>
                  {a.sections.map((s, i) => (
                    <section key={i}>
                      <h2>{s.heading}</h2>
                      {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                    </section>
                  ))}
                  {a.related && a.related.length > 0 && (
                    <section>
                      <h2>On this site</h2>
                      <div className="chips">{a.related.map((r) => <Link key={r.href} href={r.href}>{r.name}</Link>)}</div>
                    </section>
                  )}
                  <section className="newssources">
                    <h2>Sources</h2>
                    <ul>{a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul>
                    <p><small>This story is based on the sources above as of its publication date; it is not first-hand reporting. Proposed figures and timelines can change. Spotted an error? <Link href="/contact-us">Tell us</Link>.</small></p>
                  </section>
                </div>
                <div className="callout">
                  <div>
                    <div>
                      <h3>Following new development in Miami?</h3>
                      <p>Every new condo tower across South Florida, with stage, height and completion for each.</p>
                    </div>
                    <div><Link href="/new-condos">Browse projects</Link><Link href="/miami-3d">Open the 3D map</Link></div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {related.length > 0 && (
            <section className="block" id="more">
              <div className="sectitle"><div><h2>More development news</h2></div></div>
              <div className="posts">
                {related.map((n) => (
                  <article className="blogcard news" key={n.slug}>
                    {n.image && (
                      <figure className="art">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={n.image.src} srcSet={newsSrcSet(n.image)} sizes="(max-width: 760px) 100vw, 400px" alt={n.image.alt} width={n.image.width} height={n.image.height} loading="lazy" decoding="async" />
                      </figure>
                    )}
                    <div>
                      <span className="eyebrow">{n.category} · {n.area} · {newsDate(n.publishedAt)}</span>
                      <h3><Link href={`/news/${n.slug}`}>{n.title}</Link></h3>
                      <p>{n.summary}</p>
                      <Link href={`/news/${n.slug}`} className="textlink">Read story{arrow}</Link>
                    </div>
                  </article>
                ))}
              </div>
              <div><Link href="/news">← All development news</Link>{month && <> · <Link href={`/news/${month.slug}`}>All stories from {month.name}</Link></>}</div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
