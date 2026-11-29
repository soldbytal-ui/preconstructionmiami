'use client';

import { useMemo, useState } from 'react';
import BuildingsTable from './BuildingsTable';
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
  const field = 'rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-text-primary';
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by building name or address" aria-label="Search buildings" className={`${field} sm:flex-1 placeholder:text-text-muted`} />
        <select value={area} onChange={(e) => setArea(e.target.value)} aria-label="Area" className={field}>
          <option value="">All areas ({buildings.length})</option>
          {areas.map(([a, n]) => <option key={a} value={a}>{a} ({n})</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort" className={field}>
          <option value="units">Most residences first</option>
          <option value="name">A to Z</option>
          <option value="height">Tallest first</option>
        </select>
      </div>
      <p className="mt-3 text-sm text-text-muted" aria-live="polite">
        {rows.length === buildings.length ? `${rows.length} buildings` : `${rows.length} of ${buildings.length} buildings`}
      </p>
      <div className="mt-3">
        {rows.length ? (
          <BuildingsTable buildings={rows} showDeveloper caption="Existing condo buildings: developer, area, year built, storeys, height and residences" />
        ) : (
          <p className="rounded-2xl border border-border bg-surface p-6 text-text-muted">
            No building matches that. <button onClick={() => { setQ(''); setArea(''); }} className="link-underline">Clear the search</button>
          </p>
        )}
      </div>
    </div>
  );
}
