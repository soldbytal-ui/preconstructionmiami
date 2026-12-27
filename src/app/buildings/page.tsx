import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import { BUILDING_COLUMNS, REGISTER_SOURCE, allRows, type Building } from '@/lib/buildings';
import { withYear } from '@/lib/building-years';
import BuildingsBrowser from '@/components/projects/BuildingsBrowser';

export const revalidate = 21600;

const URL = 'https://preconstructionmiami.net/buildings';
const TITLE = 'Miami Condo Buildings: Profiles of Existing Towers';
const DESC = 'Profiles of existing condo buildings in Miami, Miami Beach, Sunny Isles, Aventura and beyond: address, residences, height, developer and architect.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
};

export default async function BuildingsPage() {
  // The towers with researched profiles are listed here; the thousands of condominiums taken from the state register are
  // reached by the search below and on the 3D map.
  const { error } = await supabase.from('buildings').select('id').limit(1);
  throwIfOutage(error);
  const rows = await allRows<Building>((from, to) => supabase.from('buildings').select(BUILDING_COLUMNS).not('sources', 'cs', JSON.stringify([REGISTER_SOURCE])).order('heightM', { ascending: false, nullsFirst: false }).order('id').range(from, to)).then((r) => r.map(withYear));
  const { count: total } = await supabase.from('buildings').select('id', { count: 'exact', head: true });
  const areas = [...new Set(rows.map((b) => b.neighborhood?.name).filter(Boolean))];
  return (
    <div className="g page p11 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Existing buildings', url: URL }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Existing condo towers in Miami', numberOfItems: rows.length, itemListElement: rows.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, url: `${URL}/${b.slug}` })) }) }} />
      {/* Biscayne redesign (page 11): markup and classes from GPT's handoff, styles in gpt.css + biscayne.css */}
      <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Existing buildings</nav>
      <header className="intro">
        <div>
          <div className="eyebrow">Existing buildings</div>
          <h1>The towers already standing</h1>
          <p>
            {rows.length} finished condo buildings across {areas.length} areas of Miami. Each profile gives the address and the number of residences,
            and where we have confirmed them, the year built, height, developer and architect.
            These are resale buildings: units in them change hands on the open market rather than being sold by a developer.
          </p>
        </div>
      </header>
      {(total || 0) > rows.length && (
        <form className="registry" action="/buildings/search">
          <label className="field find">Search<span><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg><input type="search" required minLength={3} name="q" placeholder="Any condo by name, address or ZIP" autoComplete="off" /></span></label>
          <button className="btn">Search all {(total || 0).toLocaleString()}<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></button>
        </form>
      )}
      {(total || 0) > rows.length && <p>The list below is the towers we have researched. The search covers every registered condominium in Miami-Dade, Broward and Palm Beach, taken from the State of Florida&apos;s condominium register.</p>}
      <p>Looking for something not yet built? <Link href="/new-condos">See every new project</Link>.</p>
      {/* Only the fields the table shows go to the browser: the full rows (notes, sources, photos) made this page's HTML about 670 kB. */}
      <BuildingsBrowser buildings={rows.map((b) => ({ id: b.id, name: b.name, slug: b.slug, address: b.address, floors: b.floors, heightM: b.heightM, totalUnits: b.totalUnits, yearBuilt: b.yearBuilt, tenure: b.tenure, developer: b.developer ? { name: b.developer.name, slug: b.developer.slug } : null, neighborhood: b.neighborhood ? { name: b.neighborhood.name } : null }) as unknown as Building)} />
      <p>Facts are taken from public sources listed on each building&apos;s page. Blank cells mean we have not confirmed the figure yet.</p>
      </div>
    </div>
  );
}
