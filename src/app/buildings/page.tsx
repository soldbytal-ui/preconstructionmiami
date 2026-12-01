import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import { BUILDING_COLUMNS, type Building } from '@/lib/buildings';
import BuildingsBrowser from '@/components/projects/BuildingsBrowser';

export const revalidate = 21600;

const URL = 'https://preconstructionmiami.net/buildings';
const TITLE = 'Miami Condo Buildings: Profiles of Existing Towers';
const DESC = 'Profiles of the condo buildings already standing across Miami, Miami Beach, Sunny Isles, Aventura and more: address, residences, and where known the height, developer and architect.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
};

export default async function BuildingsPage() {
  const { data, error } = await supabase.from('buildings').select(BUILDING_COLUMNS).order('heightM', { ascending: false, nullsFirst: false });
  throwIfOutage(error);
  const rows = (data || []) as unknown as Building[];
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
      <p className="mt-3 max-w-[62ch] text-text-muted">
        Looking for something not yet built? <Link href="/new-condos" className="link-underline">See every new project</Link>.
      </p>
      <div className="mt-10">
        <BuildingsBrowser buildings={rows} />
      </div>
      <p className="mt-3 text-xs text-text-muted">Facts are taken from public sources listed on each building&apos;s page. Blank cells mean we have not confirmed the figure yet.</p>
    </div>
  );
}
