'use client';
import { useEffect, useState } from 'react';
import CompareTable, { type CompareRow } from './CompareTable';

/** Pick two or three projects; the choice is kept in the page address so it can be sent to someone. */
export default function CompareTool({ rows, start }: { rows: CompareRow[]; start: string[] }) {
  const [on, setOn] = useState<string[]>([start[0], start[1], '']);
  const by = new Map(rows.map((r) => [r.slug, r]));
  useEffect(() => {
    const want = (new URLSearchParams(window.location.search).get('p') || '').split(',').filter((s) => by.has(s)).slice(0, 3);
    if (!want.length) return;
    const near = want.length === 1 ? rows.filter((r) => r.slug !== want[0] && r.area === by.get(want[0])!.area && r.from).sort((a, b) => Math.abs((a.from || 0) - (by.get(want[0])!.from || 0)) - Math.abs((b.from || 0) - (by.get(want[0])!.from || 0)))[0] || rows.find((r) => r.slug !== want[0])! : null;
    setOn([want[0], want[1] || near!.slug, want[2] || '']);
    // Read once, when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pick = (i: number, s: string) => { const next = on.map((v, k) => (k === i ? s : v)); setOn(next); window.history.replaceState(null, '', `/compare?p=${next.filter(Boolean).join(',')}`); };
  const areas = [...new Set(rows.map((r) => r.area))].sort();
  const shown = on.map((s) => by.get(s)).filter(Boolean) as CompareRow[];
  return (
    <>
      <div className="pickers">
        {['First condo', 'Second condo', 'Third condo'].map((label, i) => (
          <label key={label} htmlFor={`pick-${i}`}><span>{label}</span>
            <select id={`pick-${i}`} value={on[i]} onChange={(e) => pick(i, e.target.value)}>
              {i === 2 && <option value="">None</option>}
              {areas.map((a) => <optgroup key={a} label={a}>{rows.filter((r) => r.area === a).map((r) => <option key={r.slug} value={r.slug} disabled={on.includes(r.slug) && on[i] !== r.slug}>{r.name}</option>)}</optgroup>)}
            </select></label>
        ))}
      </div>
      <div aria-live="polite"><p className="sr">Now comparing {shown.map((r) => r.name).join(', ')}.</p></div>
      <CompareTable rows={shown} />
    </>
  );
}
