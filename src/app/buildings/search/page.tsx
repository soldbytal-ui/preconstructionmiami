import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { BUILDING_COLUMNS, type Building } from '@/lib/buildings';
import BuildingsTable from '@/components/projects/BuildingsTable';

// Search across every condominium profile: name, street address or ZIP code. Results pages are not for search engines.
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Find a condo building', robots: { index: false, follow: true } };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function BuildingSearch({ searchParams }: Props) {
  const q = ((await searchParams).q || '').trim().slice(0, 80);
  let rows: Building[] = [];
  let limit = 60;
  if (q.length >= 3) {
    const zip = /^\d{5}$/.test(q) ? q : null;
    limit = zip ? 100 : 60;
    const term = q.replace(/[%_,()]/g, ' ').replace(/\s+/g, ' ').trim();
    const base = supabase.from('buildings').select(BUILDING_COLUMNS);
    const { data } = zip
      ? await base.eq('zip', zip).order('totalUnits', { ascending: false, nullsFirst: false }).limit(limit)
      : await base.or(`name.ilike.%${term}%,address.ilike.%${term}%`).order('totalUnits', { ascending: false, nullsFirst: false }).limit(limit);
    rows = (data || []) as unknown as Building[];
  }
  return (
    <div className="container-main pt-28 md:pt-32 pb-24">
      <nav className="text-sm text-text-muted mb-6"><Link href="/buildings" className="hover:text-accent-green">Existing buildings</Link></nav>
      <h1 className="text-3xl font-semibold text-text-primary">Find a condo building</h1>
      <form action="/buildings/search" className="mt-5 flex max-w-xl flex-col gap-2 sm:flex-row">
        <label htmlFor="bq" className="sr-only">Name, street address or ZIP code</label>
        <input id="bq" name="q" type="search" defaultValue={q} required minLength={3} placeholder="Name, street address or ZIP code" className="flex-1 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted" />
        <button type="submit" className="btn-primary">Search</button>
      </form>
      <div className="mt-8">
        {q.length < 3 ? (
          <p className="text-text-muted">Type at least three letters of a building name or street, or a five-digit ZIP code.</p>
        ) : rows.length ? (
          <>
            <p className="mb-3 text-sm text-text-muted" aria-live="polite">{rows.length >= limit ? `The first ${rows.length} matches` : `${rows.length} ${rows.length === 1 ? 'building' : 'buildings'}`} for &ldquo;{q}&rdquo;</p>
            <BuildingsTable buildings={rows} caption={`Condo buildings matching ${q}`} />
          </>
        ) : (
          <p className="text-text-muted">No condo building matches &ldquo;{q}&rdquo;. Try part of the name, or the street number and name.</p>
        )}
      </div>
    </div>
  );
}
