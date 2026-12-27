import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { withYear } from '@/lib/building-years';
import { BUILDING_COLUMNS, feet, cityOf, type Building } from '@/lib/buildings';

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
    rows = ((data || []) as unknown as Building[]).map(withYear);
  }
  const searchIcon = <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg>;
  const arrow = <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;
  // Biscayne redesign (handoff page 12): GPT's crumb / intro / registry / datatable markup, styles in gpt.css + biscayne.css
  return (
    <div className="g page p12 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/buildings">Existing buildings</Link> / Find a condo building</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Existing buildings</div>
            <h1>Find a condo building</h1>
            <p>Type at least three letters of a building name or street, or a five-digit ZIP code. The search covers every registered condominium in Miami-Dade, Broward and Palm Beach, from the State of Florida&apos;s condominium register.</p>
          </div>
        </header>
        <div className="browser" data-browser="search">
          <form className="registry" action="/buildings/search">
            <label className="field find">Search<span>{searchIcon}<input type="search" name="q" defaultValue={q} required minLength={3} placeholder="Name, street address or ZIP code" autoComplete="off" /></span></label>
            <button type="submit" className="btn">Search{arrow}</button>
          </form>
          {q.length >= 3 && (
            <output aria-live="polite">{rows.length >= limit ? `The first ${rows.length} matches` : `${rows.length} ${rows.length === 1 ? 'building' : 'buildings'}`} for “{q}”</output>
          )}
          {q.length >= 3 && !rows.length && (
            <div className="empty"><h3>No matches</h3><p>No condo building matches “{q}”. Try part of the name, or the street number and name.</p><Link href="/buildings" className="btn">Browse researched towers</Link></div>
          )}
          {rows.length > 0 && (
            <div className="overflow" tabIndex={0} role="region" aria-label="Building search results">
              <table className="datatable buildings">
                <caption className="sr-only">Condo buildings matching {q}</caption>
                <thead><tr><th scope="col">Building</th><th scope="col">Address</th><th scope="col">Area</th><th scope="col">Storeys</th><th scope="col">Height</th><th scope="col">Residences</th><th scope="col">Built</th><th scope="col">Developer</th></tr></thead>
                <tbody>
                  {rows.map((b) => (
                    <tr key={b.slug}>
                      <th scope="row"><Link href={`/buildings/${b.slug}`}>{b.name}</Link>{b.tenure === 'rental' && <small> rental</small>}</th>
                      <td>{b.address || '—'}</td>
                      <td>{b.neighborhood?.name || cityOf(b.address) || '—'}</td>
                      <td>{b.floors || '—'}</td>
                      <td>{b.heightM ? `${feet(b.heightM)?.toLocaleString()} ft` : '—'}</td>
                      <td>{b.totalUnits ? b.totalUnits.toLocaleString() : '—'}</td>
                      <td>{b.yearBuilt || '—'}</td>
                      <td>{b.developer ? <Link href={`/developers/${b.developer.slug}`}>{b.developer.name}</Link> : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <p>Looking for something not yet built? <Link href="/new-condos">See every new project</Link>.</p>
      </div>
    </div>
  );
}
