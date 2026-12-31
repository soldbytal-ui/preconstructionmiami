import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice, STATUS_LABELS } from '@/lib/utils';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';

export const revalidate = 21600;

const BASE = 'https://preconstructionmiami.net';
// Years with their own data page. 2026 and 2028 already have written guides, linked from the year row instead.
const YEARS = [2027, 2029, 2030];
const GUIDES: Record<number, string> = { 2026: '/blog/new-miami-condos-completing-2026', 2028: '/blog/new-miami-condos-completing-2028' };

export function generateStaticParams() {
  return YEARS.map((y) => ({ year: String(y) }));
}
export const dynamicParams = false;

/** The year a developer has published for completion ("2027", "Q4 2027", "Late 2027"), or null. */
const yearOf = (s: string | null | undefined) => {
  const m = String(s || '').match(/\b(20\d\d)\b/);
  return m ? Number(m[1]) : null;
};

async function load(year: number) {
  const { data, error } = await supabase.from('projects').select(`${CARD_COLUMNS}, heightM`);
  throwIfOutage(error);
  const rows = ((data as any[]) || []).filter((p) => p.status !== 'COMPLETED' && yearOf(p.estCompletion) === year);
  return rows.sort((a, b) => (b.floors || 0) - (a.floors || 0) || a.name.localeCompare(b.name));
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const year = Number((await params).year);
  const rows = await load(year);
  const title = `New Miami Condos Completing in ${year} (${rows.length} Projects)`;
  const description = `${rows.length} South Florida condo towers with a ${year} completion date from their developers: area, stage, storeys and starting price for each.`;
  const url = `${BASE}/new-condos/completing/${year}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url, images: DEFAULT_OG, type: 'website' }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function CompletingPage({ params }: { params: Promise<{ year: string }> }) {
  const year = Number((await params).year);
  if (!YEARS.includes(year)) notFound();
  const rows = await load(year);
  const url = `${BASE}/new-condos/completing/${year}`;
  const areas = new Map<string, { name: string; slug: string; n: number }>();
  for (const p of rows) if (p.neighborhood?.slug) {
    const a = areas.get(p.neighborhood.slug) || { name: p.neighborhood.name, slug: p.neighborhood.slug, n: 0 };
    a.n++; areas.set(p.neighborhood.slug, a);
  }
  const topAreas = [...areas.values()].sort((a, b) => b.n - a.n);
  const priced = rows.filter((p) => p.priceMin);
  const lowest = priced.length ? Math.min(...priced.map((p) => p.priceMin)) : null;
  const tallest = rows[0];
  const building = rows.filter((p) => p.status === 'UNDER_CONSTRUCTION' || p.status === 'NEAR_COMPLETION').length;

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: BASE },
    { name: 'New condos', url: `${BASE}/new-condos` },
    { name: `Completing in ${year}`, url },
  ]);
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: `New Miami condos completing in ${year}`, numberOfItems: rows.length,
    itemListElement: rows.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${BASE}/properties/${p.slug}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <div className="g page pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/new-condos">New condos</Link> / Completing in {year}</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">By completion year</div>
              <h1>New Miami condos completing in {year}</h1>
              <p>
                {rows.length} condo projects across South Florida have a {year} completion date published by their developer.
                {building === 1 ? ' One of them is already under construction.' : building ? ` ${building} of them are already under construction.` : ''}
                {topAreas[0] ? ` ${topAreas[0].name} has the most, with ${topAreas[0].n}.` : ''}
              </p>
              <p>Completion dates are the developers&apos; own estimates and often move. Each project page shows where its date comes from.</p>
            </div>
          </header>

          <dl className="stats">
            <div><dt>Projects</dt><dd>{rows.length}</dd></div>
            <div><dt>Under construction</dt><dd>{building}</dd></div>
            {lowest ? <div><dt>Lowest published starting price</dt><dd>{formatPrice(lowest)}</dd></div> : null}
            {tallest?.floors ? <div><dt>Tallest</dt><dd>{tallest.floors} storeys</dd></div> : null}
          </dl>

          <section className="gblock" id="projects">
            <div className="sectitle"><div><h2>Every project with a {year} date</h2></div></div>
            <div className="overflow" tabIndex={0} role="region" aria-label="Scrollable data table">
              <table className="datatable">
                <thead><tr><th scope="col">Project</th><th scope="col">Area</th><th scope="col">Developer</th><th scope="col">Stage</th><th scope="col">Storeys</th><th scope="col">From</th><th scope="col">Completion</th></tr></thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id}>
                      <th scope="row"><Link href={`/properties/${p.slug}`}>{p.name}</Link></th>
                      <td>{p.neighborhood ? <Link href={`/new-condos-${p.neighborhood.slug}`}>{p.neighborhood.name}</Link> : ''}</td>
                      <td>{p.developer ? <Link href={`/developers/${p.developer.slug}`}>{p.developer.name}</Link> : ''}</td>
                      <td>{STATUS_LABELS[p.status] || p.status}</td>
                      <td>{p.floors || ''}</td>
                      <td>{p.priceMin ? formatPrice(p.priceMin) : p.soldOut ? 'Sold out' : 'On request'}</td>
                      <td>{p.estCompletion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {topAreas.length > 1 && (
            <section className="gblock" id="areas">
              <div className="sectitle"><div><h2>Where they are</h2></div></div>
              <div className="chips">
                {topAreas.map((a) => <Link key={a.slug} href={`/new-condos-${a.slug}`}>{a.name} ({a.n})</Link>)}
              </div>
            </section>
          )}

          <section className="gblock" id="years">
            <div className="sectitle"><div><h2>Other completion years</h2></div></div>
            <div className="chips">
              {[2026, 2027, 2028, 2029, 2030].filter((y) => y !== year).map((y) =>
                YEARS.includes(y)
                  ? <Link key={y} href={`/new-condos/completing/${y}`}>Completing in {y}</Link>
                  : GUIDES[y] ? <Link key={y} href={GUIDES[y]}>{y < new Date().getFullYear() ? `${y}: what finished and what is left` : `Completing in ${y} (guide)`}</Link> : null
              )}
              <Link href="/new-condos/move-in-ready">Move-in ready now</Link>
              <Link href="/new-condos/boutique">Boutique buildings</Link>
              <Link href="/preconstruction-3d">New towers in 3D</Link>
              <Link href="/new-condos">All new condos</Link>
              <Link href="/florida-condo-buyer-rights">Buyer rights and deposits</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
