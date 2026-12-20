'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { feet, cityOf } from '@/lib/buildingFormat';
import type { Building } from '@/lib/buildings';

type Sort = 'units' | 'name' | 'height';

/** The building list with a search box, an area filter and a sort, so several hundred buildings stay easy to scan. */
export default function BuildingsBrowser({ buildings }: { buildings: Building[] }) {
  const [q, setQ] = useState('');
  const [area, setArea] = useState('');
  const [sort, setSort] = useState<Sort>('units');
  const areas = useMemo(() => {
    const n = new Map<string, number>();
    for (const b of buildings) { const a = b.neighborhood?.name; if (a) n.set(a, (n.get(a) || 0) + 1); }
    return [...n.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [buildings]);
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    const list = buildings.filter((b) => (!area || b.neighborhood?.name === area) && (!t || b.name.toLowerCase().includes(t) || (b.address || '').toLowerCase().includes(t)));
    const by: Record<Sort, (a: Building, b: Building) => number> = {
      units: (a, b) => (b.totalUnits || 0) - (a.totalUnits || 0) || a.name.localeCompare(b.name),
      name: (a, b) => a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, '')),
      height: (a, b) => (b.heightM || 0) - (a.heightM || 0) || (b.totalUnits || 0) - (a.totalUnits || 0),
    };
    return [...list].sort(by[sort]);
  }, [buildings, q, area, sort]);
  // Biscayne redesign (handoff page 11): GPT's .browser / .filterrow / .datatable markup; needs a .g ancestor.
  const Find = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg>;
  return (
    <div className="browser">
      <div className="filterrow">
        <label className="field find">Search<span><Find /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search buildings" autoComplete="off" /></span></label>
        <label className="field">Area<select value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">All areas ({buildings.length})</option>
          {areas.map(([a, n]) => <option key={a} value={a}>{a} ({n})</option>)}
        </select></label>
        <label className="field">Sort<select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="units">Most residences first</option>
          <option value="name">A to Z</option>
          <option value="height">Tallest first</option>
        </select></label>
      </div>
      <output aria-live="polite">{rows.length === buildings.length ? `${rows.length} buildings` : `${rows.length} of ${buildings.length} buildings`}</output>
      {rows.length ? (
        <div className="overflow" tabIndex={0} role="region" aria-label="Existing building results">
          <table className="datatable buildings">
            <caption className="sr-only">Existing condo buildings: address, area, storeys, height, residences, year built and developer</caption>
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
      ) : (
        <div className="empty"><h3>No matches</h3><p>Try a shorter name or broaden your filters.</p><button type="button" className="btn" onClick={() => { setQ(''); setArea(''); }}>Clear filters</button></div>
      )}
    </div>
  );
}
