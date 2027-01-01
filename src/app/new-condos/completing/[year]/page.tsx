import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice, STATUS_LABELS } from '@/lib/utils';
import { progressOf, atFullHeight, LOOKED } from '@/lib/progress';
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
  const areas = new Map<string, { name: string; slug: string; n: number; homes: number }>();
  for (const p of rows) if (p.neighborhood?.slug) {
    const a = areas.get(p.neighborhood.slug) || { name: p.neighborhood.name, slug: p.neighborhood.slug, n: 0, homes: 0 };
    a.n++; a.homes += p.totalUnits || 0; areas.set(p.neighborhood.slug, a);
  }
  const topAreas = [...areas.values()].sort((a, b) => b.n - a.n);
  const priced = rows.filter((p) => p.priceMin);
  const lowest = priced.length ? Math.min(...priced.map((p) => p.priceMin)) : null;
  const tallest = rows[0];
  const building = rows.filter((p) => p.status === 'UNDER_CONSTRUCTION' || p.status === 'NEAR_COMPLETION').length;

  const homes = rows.reduce((t, p) => t + (p.totalUnits || 0), 0);
  const count = (n: number, one: string, many: string) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;

  // the last published word on each building, grouped; a project we have no dated report for is left out
  const told = rows.map((p) => ({ p, w: progressOf(p.slug) })).filter((x) => x.w).sort((a, b) => a.p.name.localeCompare(b.p.name));
  const groups = [
    { id: 'full-height', title: 'Reported at full height', note: 'The structure is up. Glass, interiors and inspections still have to be finished before anyone can close.', rows: told.filter(({ w }) => w!.stage === 'started' && atFullHeight(w!.text)) },
    { id: 'rising', title: 'Started, full height not reported', note: 'Work has begun. The last report we found does not say that the structure is complete.', rows: told.filter(({ w }) => w!.stage === 'started' && !atFullHeight(w!.text)) },
    { id: 'not-started', title: 'No report of a start', note: `They are still listed for ${year}, but we have found no report that building has begun. Ask for the outside completion date in the contract.`, rows: told.filter(({ w }) => w!.stage === 'waiting') },
  ].filter((g) => g.rows.length);
  const shown = groups.reduce((t, g) => t + g.rows.length, 0);
  const full = groups.find((g) => g.id === 'full-height')?.rows.length || 0;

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
            {homes ? <div><dt>Homes planned</dt><dd>{homes.toLocaleString('en-US')}</dd></div> : null}
            <div><dt>Under construction</dt><dd>{building}</dd></div>
            {lowest ? <div><dt>Lowest published starting price</dt><dd>{formatPrice(lowest)}</dd></div> : null}
            {tallest?.floors ? <div><dt>Tallest</dt><dd>{tallest.floors} storeys</dd></div> : null}
          </dl>

          {told.length > 0 && (
            <section className="gblock" id="progress">
              <div className="sectitle"><div><h2>How far along each building is</h2>
                <p>{full ? `${full} of the ${rows.length} are reported at full height. ` : ''}Each line is the last published report we found, with its source. We last looked on {LOOKED}, so newer reports may exist.{told.length > shown ? ' Not every project fits these groups: read its own page too.' : ''}</p></div></div>
              {groups.map((g) => (
                <div key={g.id} id={g.id} className="mt-10">
                  <h3 className="text-2xl">{g.title} ({g.rows.length})</h3>
                  <p className="mt-2">{g.note}</p>
                  <ul style={{ paddingLeft: 0, listStyle: 'none' }} className="mt-5 grid gap-x-10 min-[900px]:grid-cols-2">
                    {g.rows.map(({ p, w }) => (
                      <li key={p.id} className="border-t border-black/15 py-4">
                        <Link href={`/properties/${p.slug}`} className="font-semibold underline underline-offset-4">{p.name}</Link>
                        {p.neighborhood ? <span>, {p.neighborhood.name}</span> : null}
                        <p className="mt-1">{w!.text}</p>
                        <p className="muted mt-1">Source: <a href={w!.source.url} target="_blank" rel="noopener nofollow" className="underline">{w!.source.name}</a>, {w!.source.date}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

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
                {topAreas.map((a) => <Link key={a.slug} href={`/new-condos-${a.slug}`}>{a.name}: {count(a.n, 'building', 'buildings')}{a.homes ? `, ${count(a.homes, 'home', 'homes')}` : ''}</Link>)}
              </div>
            </section>
          )}

          <section className="gblock" id="buying">
            <div className="sectitle"><div><h2>If you buy in a building due in {year}</h2></div></div>
            <div className="story"><div><div>
              <ul>
                <li><strong>Ask for the outside date.</strong> The advertised year is an estimate. The contract says how late the developer may be and what you can do after that.</li>
                <li><strong>You can still cancel a new contract.</strong> Florida law gives you 15 days after you sign and receive all the required documents. That right ends at closing. See <Link href="/florida-condo-buyer-rights">buyer rights and deposits</Link>.</li>
                <li><strong>Plan for the cash due at closing.</strong> On top of the rest of the price come the deed tax, title insurance, recording and often a developer closing fee. The <Link href="/closing-cost-calculator">closing cost calculator</Link> adds them up.</li>
                <li><strong>Expect the property tax to change.</strong> The county values your condo as of January 1, so the first bill may not show what you will pay later. The <Link href="/monthly-cost-calculator">monthly cost calculator</Link> uses each city&rsquo;s rate.</li>
                <li><strong>Want to move sooner?</strong> Look at buildings that are <Link href="/new-condos/move-in-ready">finished and ready now</Link>.</li>
              </ul>
            </div></div></div>
            <p className="muted">General information, not legal or tax advice.</p>
          </section>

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
