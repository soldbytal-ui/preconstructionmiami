'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

/** name, slug, town, ZIP, homes, year built, 2 = reported July 2025 or later, 1 = before */
export type SirsRow = [string, string, string, string, number | null, number | null, number];
const SHOW = 100;

/** Condos with a reserve study in the State's database, with a search box and a city filter. */
export default function SirsBrowser({ rows }: { rows: SirsRow[] }) {
  const [q, setQ] = useState(''), [town, setTown] = useState(''), [all, setAll] = useState(false);
  const towns = useMemo(() => { const n = new Map<string, number>(); rows.forEach((r) => n.set(r[2], (n.get(r[2]) || 0) + 1)); return [...n].sort((a, b) => a[0].localeCompare(b[0])); }, [rows]);
  const hits = useMemo(() => { const w = q.trim().toLowerCase().split(/\s+/).filter(Boolean); return rows.filter((r) => (!town || r[2] === town) && w.every((x) => r[0].toLowerCase().includes(x) || r[3].startsWith(x))); }, [rows, q, town]);
  const list = all ? hits : hits.slice(0, SHOW);
  return (
    <div className="browser">
      <div className="filterrow">
        <label className="field find">Search<span><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg><input id="sirs-q" type="search" value={q} onChange={(e) => { setQ(e.target.value); setAll(false); }} placeholder="Building name or ZIP" autoComplete="off" /></span></label>
        <label className="field">City<select id="sirs-town" value={town} onChange={(e) => { setTown(e.target.value); setAll(false); }}>
          <option value="">All cities ({rows.length.toLocaleString('en-US')})</option>
          {towns.map(([t, n]) => <option key={t} value={t}>{t} ({n})</option>)}
        </select></label>
      </div>
      <output aria-live="polite">{hits.length.toLocaleString('en-US')} {hits.length === 1 ? 'building' : 'buildings'}{list.length < hits.length ? `, the ${SHOW} largest shown` : ''}</output>
      {hits.length ? (
        <div className="overflow" tabIndex={0} role="region" aria-label="Condos with a reserve study on file">
          <table className="datatable buildings">
            <caption className="sr-only">Condo buildings with a structural integrity reserve study in the State of Florida’s database</caption>
            <thead><tr><th scope="col">Building</th><th scope="col">City</th><th scope="col">ZIP</th><th scope="col">Residences</th><th scope="col">Built</th><th scope="col">Study reported</th></tr></thead>
            <tbody>{list.map((r) => (
              <tr key={r[1]}><th scope="row"><Link prefetch={false} href={`/buildings/${r[1]}`}>{r[0]}</Link></th><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]?.toLocaleString('en-US') || '—'}</td><td>{r[5] || '—'}</td><td>{r[6] === 2 ? 'July 2025 or later' : 'Before July 2025'}</td></tr>
            ))}</tbody>
          </table>
        </div>
      ) : (
        <div className="empty"><h3>Not found in our match</h3><p>That does not mean the building has not filed. It may be listed under another name, or have fewer than three storeys. Check the State’s database or ask the association.</p></div>
      )}
      {list.length < hits.length && <button type="button" className="btn" onClick={() => setAll(true)}>Show all {hits.length.toLocaleString('en-US')}</button>}
    </div>
  );
}
