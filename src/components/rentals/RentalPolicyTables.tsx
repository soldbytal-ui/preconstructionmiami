'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { RentalBuilding, RentalCategory, RentalSource } from '@/lib/rentalPolicies';

type Row = RentalBuilding & { summary: string };
type Section = { id: RentalCategory; title: string; blurb: string };

/**
 * The building lists, one table per minimum stay, with a filter by area, by new or finished building and by name.
 * When the MLS feed is switched on, each row can carry the building's units for sale and for rent: the place for
 * that is the last cell of the row (see `listingsFor`).
 */
export default function RentalPolicyTables({ rows, sections, sources }: { rows: Row[]; sections: Section[]; sources: Record<string, RentalSource> }) {
  const [area, setArea] = useState('');
  const [kind, setKind] = useState<'' | 'new' | 'existing'>('');
  const [q, setQ] = useState('');
  const areas = useMemo(() => Array.from(new Set(rows.map((r) => r.area))).sort(), [rows]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => (!area || r.area === area) && (!kind || r.kind === kind) && (!needle || r.name.toLowerCase().includes(needle)));
  }, [rows, area, kind, q]);
  const filtered = area || kind || q.trim();

  return (
    <div>
      <div className="sm:sticky top-16 z-10 -mx-4 px-4 py-3 bg-bg/95 backdrop-blur border-b border-border flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="rp-q">Find a building</label>
        <input id="rp-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a building" className="h-10 w-full sm:w-56 rounded-lg border border-border bg-surface px-3 text-sm text-text-primary placeholder:text-text-muted" />
        <label className="sr-only" htmlFor="rp-area">Area</label>
        <select id="rp-area" value={area} onChange={(e) => setArea(e.target.value)} className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-text-primary">
          <option value="">All areas</option>
          {areas.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <div role="group" aria-label="New or finished buildings" className="inline-flex rounded-lg border border-border overflow-hidden text-sm">
          {([['', 'All'], ['new', 'New projects'], ['existing', 'Finished']] as const).map(([v, label]) => (
            <button key={v} type="button" aria-pressed={kind === v} onClick={() => setKind(v)}
              className={`h-10 px-3 ${kind === v ? 'bg-text-primary text-bg' : 'bg-surface text-text-primary hover:bg-border/40'}`}>{label}</button>
          ))}
        </div>
        <p className="text-sm text-text-muted" aria-live="polite">{shown.length} of {rows.length} buildings</p>
        {filtered && <button type="button" onClick={() => { setArea(''); setKind(''); setQ(''); }} className="text-sm underline underline-offset-4 text-text-primary">Clear filters</button>}
      </div>

      {sections.map((s) => {
        const list = shown.filter((r) => r.category === s.id);
        return (
          <section key={s.id} id={s.id} className="mt-14 scroll-mt-36">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary">{s.title} <span className="text-text-muted font-normal">({list.length})</span></h2>
            <p className="mt-2 max-w-3xl text-text-muted">{s.blurb}</p>
            {list.length === 0 ? (
              <p className="mt-6 text-text-muted">No buildings in this group match the filters.</p>
            ) : (
              <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[760px] text-sm">
                  <thead>
                    <tr className="text-left text-text-muted">
                      <th scope="col" className="px-4 py-3 font-medium">Building</th>
                      <th scope="col" className="px-4 py-3 font-medium">Area</th>
                      <th scope="col" className="px-4 py-3 font-medium">{s.id === 'disputed' ? 'What each source says' : 'Rental rule'}</th>
                      <th scope="col" className="px-4 py-3 font-medium">Sources</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((r) => (
                      <tr key={r.name} className="border-t border-border align-top hover:bg-surface">
                        <td className="px-4 py-3">
                          {r.href ? <Link href={r.href} className="font-medium text-text-primary hover:underline underline-offset-4">{r.name}</Link> : <span className="font-medium text-text-primary">{r.name}</span>}
                          {r.kind === 'new' && <span className="ml-2 rounded-full border border-border px-2 py-0.5 text-xs text-text-muted">New project</span>}
                          {r.address && <span className="block text-xs text-text-muted mt-0.5">{r.address}</span>}
                        </td>
                        <td className="px-4 py-3 text-text-muted">{r.area}</td>
                        <td className="px-4 py-3 text-text-primary">
                          {s.id === 'disputed' ? (
                            <ul className="space-y-1">
                              {r.claims.map((c, i) => <li key={i}><span className="text-text-muted">{sources[c.source]?.name}:</span> {c.rule}</li>)}
                            </ul>
                          ) : r.summary}
                        </td>
                        <td className="px-4 py-3 text-text-muted">
                          {Array.from(new Map(r.claims.map((c) => [c.source, c])).values()).map((c, i) => (
                            <span key={c.source}>{i > 0 && ', '}<a href={c.url || sources[c.source]?.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-4 hover:text-text-primary">{sources[c.source]?.name.replace(/ \(.*\)$/, '')}</a></span>
                          ))}
                          {s.id !== 'disputed' && <span className="block text-xs mt-0.5">{r.sources > 1 ? `${r.sources} sources agree` : 'One source'}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
