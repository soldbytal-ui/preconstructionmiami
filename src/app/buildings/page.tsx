import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import { BUILDING_COLUMNS, REGISTER_SOURCE, allRows, type Building } from '@/lib/buildings';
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
  const rows = await allRows<Building>((from, to) => supabase.from('buildings').select(BUILDING_COLUMNS).not('sources', 'cs', JSON.stringify([REGISTER_SOURCE])).order('heightM', { ascending: false, nullsFirst: false }).order('id').range(from, to));
  const { count: total } = await supabase.from('buildings').select('id', { count: 'exact', head: true });
  const areas = [...new Set(rows.map((b) => b.neighborhood?.name).filter(Boolean))];
  return (
    <div className="container-main pt-28 md:pt-32 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Existing buildings', url: URL }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Existing condo towers in Miami', numberOfItems: rows.length, itemListElement: rows.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, url: `${URL}/${b.slug}` })) }) }} />
      <h1 className="display-big max-w-[16ch] text-text-primary">The towers already standing</h1>
      <p className="mt-5 max-w-[62ch] text-lg text-text-primary/85">
        {rows.length} finished condo buildings across {areas.length} areas of Miami. Each profile gives the address and the number of residences,
        and where we have confirmed them, the year built, height, developer and architect.
        These are resale buildings: units in them change hands on the open market rather than being sold by a developer.
      </p>
      {(total || 0) > rows.length && (
        <form action="/buildings/search" className="mt-6 flex max-w-xl flex-col gap-2 sm:flex-row">
          <label htmlFor="bq" className="sr-only">Find any condominium by name, street address or ZIP code</label>
          <input id="bq" name="q" type="search" required minLength={3} placeholder="Any condo by name, address or ZIP" className="flex-1 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted" />
          <button type="submit" className="btn-primary">Search all {(total || 0).toLocaleString()}</button>
        </form>
      )}
      {(total || 0) > rows.length && (
        <p className="mt-2 max-w-[62ch] text-sm text-text-muted">
          The list below is the towers we have researched. The search covers every registered condominium in Miami-Dade, Broward and Palm Beach, taken from the State of Florida&apos;s condominium register.
        </p>
      )}
      <p className="mt-3 max-w-[62ch] text-text-muted">
        Looking for something not yet built? <Link href="/new-condos" className="link-underline">See every new project</Link>.
      </p>
      <div className="mt-10">
        {/* Only the fields the table shows go to the browser: the full rows (notes, sources, photos) made this page's HTML about 670 kB. */}
        <BuildingsBrowser buildings={rows.map((b) => ({ id: b.id, name: b.name, slug: b.slug, address: b.address, floors: b.floors, heightM: b.heightM, totalUnits: b.totalUnits, yearBuilt: b.yearBuilt, tenure: b.tenure, developer: b.developer ? { name: b.developer.name, slug: b.developer.slug } : null, neighborhood: b.neighborhood ? { name: b.neighborhood.name } : null }) as unknown as Building)} />
      </div>
      <p className="mt-3 text-xs text-text-muted">Facts are taken from public sources listed on each building&apos;s page. Blank cells mean we have not confirmed the figure yet.</p>
    </div>
  );
}
