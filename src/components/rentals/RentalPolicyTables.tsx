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

  const clear = () => { setArea(''); setKind(''); setQ(''); };
  // Biscayne redesign (handoff page 19): GPT's browser / filterrow / seg / output / empty / rentalgroup datatables
  return (
    <div className="browser" data-browser="rentals">
      <div className="filterrow">
        <label className="field find">Search
          <span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg>
            <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a building" autoComplete="off" />
          </span>
        </label>
        <label className="field">Area
          <select name="area" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">All areas</option>
            {areas.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>
        <div className="seg" role="group" aria-label="New or finished buildings">
          {([['', 'All'], ['new', 'New projects'], ['existing', 'Finished']] as const).map(([v, label]) => (
            <button key={v} type="button" aria-pressed={kind === v} onClick={() => setKind(v)}>{label}</button>
          ))}
        </div>
      </div>
      <output aria-live="polite">{filtered ? `${shown.length} of ${rows.length} buildings` : `${rows.length} buildings`}</output>
      {filtered && shown.length === 0 && (
        <div className="empty"><h3>No matches</h3><p>Try a shorter name or broaden your filters.</p><button type="button" className="btn" onClick={clear}>Clear filters</button></div>
      )}

      {sections.map((s) => {
        const list = shown.filter((r) => r.category === s.id);
        if (filtered && !list.length) return null;
        return (
          <section key={s.id} id={s.id} className="gblock rentalgroup scroll-mt-28">
            <div className="sectitle"><div><h2>{s.title} ({list.length})</h2></div></div>
            <p>{s.blurb}</p>
            <div className="overflow" tabIndex={0} role="region" aria-label={s.title}>
              <table className="datatable">
                <caption className="sr-only">{s.title}</caption>
                <thead><tr><th scope="col">Building</th><th scope="col">Area</th><th scope="col">{s.id === 'disputed' ? 'What each source says' : 'Rental rule'}</th><th scope="col">Sources</th></tr></thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.name}>
                      <td>
                        {r.href ? <Link href={r.href}>{r.name}</Link> : <span>{r.name}</span>}
                        {r.kind === 'new' ? <span>New project</span> : r.address ? <span>{r.address}</span> : null}
                      </td>
                      <td>{r.area}</td>
                      <td>
                        {s.id === 'disputed' ? (
                          <ul>{r.claims.map((c, i) => <li key={i}><span>{sources[c.source]?.name}:</span> {c.rule}</li>)}</ul>
                        ) : r.summary}
                      </td>
                      <td>
                        {Array.from(new Map(r.claims.map((c) => [c.source, c])).values()).map((c, i) => (
                          <span key={c.source}>{i > 0 && ', '}<a href={c.url || sources[c.source]?.url} target="_blank" rel="noopener nofollow">{sources[c.source]?.name.replace(/ \(.*\)$/, '')}</a></span>
                        ))}
                        {s.id !== 'disputed' && <span>{r.sources > 1 ? `${r.sources} sources agree` : 'One source'}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
