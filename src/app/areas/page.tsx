import { paint } from '@/lib/place-colors';
import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { formatPrice } from '@/lib/utils';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import { REGIONS, regionOf } from '@/lib/construction';
import RENDERS from '@/lib/skyline-renders.json';

// The intro figure: five of the tallest new towers, drawn from the map's own 3D models (public/skyline)
const LINEUP: [string, string][] = [
  ['delano-residences-miami', 'Delano Residences Miami'],
  ['ora-by-casa-tua', 'ORA by Casa Tua'],
  ['waldorf-astoria-residences-miami', 'Waldorf Astoria Residences Miami'],
  ['the-residences-at-1428-brickell', 'The Residences at 1428 Brickell'],
  ['cipriani-residences-miami', 'Cipriani Residences Miami'],
];

export const revalidate = 21600;

const URL = 'https://preconstructionmiami.net/areas';
const TITLE = 'Miami Neighborhoods with New Condos | PreConstructionMiami';
const DESC = 'Every South Florida neighborhood with pre-construction condos, from Brickell to West Palm Beach, with the number of projects and starting prices in each.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
};

export default async function AreasPage() {
  const [{ data: hoods, error }, { data: projects, error: e2 }] = await Promise.all([
    supabase.from('neighborhoods').select('id, name, slug').order('name'),
    supabase.from('projects').select('slug, neighborhoodId, priceMin, status, floors, name'),
  ]);
  throwIfOutage(error);
  throwIfOutage(e2);

  const stats = new Map<string, { count: number; from: number | null; tall: number; tallName: string }>();
  for (const p of projects || []) {
    if (!p.neighborhoodId || p.status === 'COMPLETED') continue;
    const s = stats.get(p.neighborhoodId) || { count: 0, from: null, tall: 0, tallName: '' };
    if ((p.floors || 0) > s.tall) { s.tall = p.floors || 0; s.tallName = p.name; }
    s.count += 1;
    if (p.priceMin) s.from = s.from ? Math.min(s.from, p.priceMin) : p.priceMin;
    stats.set(p.neighborhoodId, s);
  }
  const rows = (hoods || [])
    .map((h) => ({ ...h, ...(stats.get(h.id) || { count: 0, from: null, tall: 0, tallName: '' }) }))
    .filter((h) => h.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const R = RENDERS as Record<string, number[]>;
  const tallest = Math.max(...LINEUP.map(([sl]) => R[sl]?.[2] || 0));
  const counties = REGIONS.map((r) => ({ region: r, rows: rows.filter((h) => regionOf({ area: h.name }) === r) })).filter((c) => c.rows.length);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Neighborhoods', url: URL }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'South Florida neighborhoods with new condo projects', numberOfItems: rows.length, itemListElement: rows.map((h, i) => ({ '@type': 'ListItem', position: i + 1, name: `New condos in ${h.name}`, url: `https://preconstructionmiami.net/new-condos-${h.slug}` })) }) }} />
      {/* Biscayne redesign (handoff page 5): crumb / intro with elevation / one section per county / tallest table */}
      <div className="g page p5 pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Neighbourhoods index</nav>
          <header className="intro withart">
            <div>
              <div className="eyebrow">Neighborhood directory</div>
              <h1>Where it&apos;s being built</h1>
              <p>{rows.length} neighborhoods from Coral Gables to West Palm Beach have new projects planned or under construction. Pick one to see every project in it.</p>
              <p>{rows[0] && `${rows[0].name} has the most, with ${rows[0].count} projects. `}Counts leave out towers that are already finished. Starting prices are the lowest published by a developer in that area.</p>
            </div>
            <figure className="elevation">
              <div>
                {LINEUP.filter(([sl]) => R[sl]).map(([slug, name]) => (
                  <Link key={slug} href={`/properties/${slug}`} style={{ height: `${Math.round((R[slug][2] / tallest) * 98)}%` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/skyline/${slug}.webp`} alt={`${name} · illustration`} width={Math.round(R[slug][0])} height={Math.round(R[slug][1])} />
                  </Link>
                ))}
              </div>
              <figcaption>3D illustrations · PreConstructionMiami.net</figcaption>
            </figure>
          </header>

          {counties.map(({ region, rows: list }) => (
            <section key={region} className="block !mt-14" id={region.toLowerCase().replace(/\s+/g, '-')}>
              <div className="sectitle"><div><h2>{region}</h2></div></div>
              <div className="areas">
                {list.map((h) => (
                  <Link key={h.id} href={`/new-condos-${h.slug}`} style={paint(h.slug)}>
                    <strong>{h.name}</strong>
                    <span>{h.count} {h.count === 1 ? 'project' : 'projects'}</span>
                    {h.from ? <small>from {formatPrice(h.from)}</small> : null}
                  </Link>
                ))}
              </div>
            </section>
          ))}

          <section className="block !mt-16" id="highest">
            <div className="sectitle"><div><h2>Tallest new tower in each neighborhood</h2></div></div>
            <div className="overflow" tabIndex={0} role="region" aria-label="Scrollable data table">
              <table className="datatable">
                <thead><tr><th scope="col">Neighborhood</th><th scope="col">Projects</th><th scope="col">From</th><th scope="col">Tallest</th></tr></thead>
                <tbody>
                  {rows.map((h) => (
                    <tr key={h.id}>
                      <th scope="row"><Link href={`/new-condos-${h.slug}`}>{h.name}</Link></th>
                      <td>{h.count}</td>
                      <td>{h.from ? formatPrice(h.from) : ''}</td>
                      <td>{h.tall ? `${h.tallName}, ${h.tall} storeys` : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
