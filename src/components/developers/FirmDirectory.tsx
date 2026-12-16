'use client';
// GPT/Biscayne directory (handoff page 14): search box filtering .firm rows by name or neighbourhood.
import Link from 'next/link';
import { useMemo, useState } from 'react';
import DevLogo from '@/components/ui/DevLogo';

export type Firm = { slug: string; name: string; logoUrl?: string | null; description?: string | null; hoods: string[]; count: number; base: string; countText?: string };

export default function FirmDirectory({ firms, placeholder = 'Find a developer or neighborhood', unit = 'project' }: { firms: Firm[]; placeholder?: string; unit?: string }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return firms;
    return firms.filter((f) => f.name.toLowerCase().includes(t) || f.hoods.some((h) => h.toLowerCase().includes(t)));
  }, [q, firms]);
  return (
    <div className="browser" data-browser="firms">
      <label className="field find">Search
        <span>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg>
          <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} autoComplete="off" />
        </span>
      </label>
      {q && <output aria-live="polite">{shown.length} of {firms.length}</output>}
      {shown.length === 0 && (
        <div className="empty"><h3>No matches</h3><p>Try a shorter name{firms.some((f) => f.hoods.length) ? ' or another neighbourhood' : ''}.</p><button type="button" className="btn" onClick={() => setQ('')}>Clear search</button></div>
      )}
      <div className="directory">
        {shown.map((f) => (
          <Link key={f.slug} href={`${f.base}/${f.slug}`} className="firm">
            <div className="monogram"><DevLogo src={f.logoUrl || undefined} name={f.name} size={(f.logoUrl || '').includes(',') ? 52 : 70} /></div>
            <div>
              <h2>{f.name}</h2>
              {f.description && <p>{f.description.length > 260 ? f.description.slice(0, f.description.lastIndexOf(' ', 250)) + '…' : f.description}</p>}
              {f.hoods.length > 0 && <small>{f.hoods.slice(0, 4).join(' · ')}{f.hoods.length > 4 ? ` +${f.hoods.length - 4} more` : ''}</small>}
            </div>
            <b>{f.countText || `${f.count} ${unit}${f.count === 1 ? '' : 's'}`}</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
