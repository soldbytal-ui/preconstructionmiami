'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { direction, eyeHeight, RADIUS_M, sayAbove, spread, type AroundTower, type Stage } from '@/lib/around';

const STAGE_TEXT: Record<Stage, string> = { proposed: 'proposed, not approved yet', planned: 'planned', building: 'being built', near: 'nearly finished', hold: 'started, work on hold' };
const R = 200, S = R / RADIUS_M, FIRST = 6;
const feet = (m: number) => Math.max(10, Math.round((m * 3.28084) / 10) * 10).toLocaleString('en-US');

/** A plan of the new towers around a listing, north up, that answers "which of these would rise above my floor?" */
export default function AroundPlan({ name, floors, heightM, towers, at }: { name: string; floors: number; heightM: number; towers: AroundTower[]; /** The floor, when a control elsewhere on the page sets it */ at?: number }) {
  const [own, setFloor] = useState(Math.max(1, Math.round(floors * 0.6))), [all, setAll] = useState(false), floor = at ?? own;
  const spots = useMemo(() => spread(towers, 21 / S), [towers]);
  const eye = eyeHeight(heightM, floors, floor);
  return (
    <div className="aplan">
      <div>
        <svg viewBox="-216 -222 432 438" role="img" aria-label={`Plan of the new towers within 2,000 feet of ${name}, north at the top. The list has the same information.`}>
          <circle r={R} fill="#eef3f2" /><circle r={R / 2} fill="none" stroke="#c3cfd1" strokeDasharray="3 4" /><circle r={R} fill="none" stroke="#c3cfd1" />
          <text y={-206} textAnchor="middle" className="apn">North</text>
          <text y={R / 2 + 13} textAnchor="middle" className="apr">1,000 ft</text>
          <rect x={-8} y={-8} width={16} height={16} rx={3} fill="#FFAA70" stroke="#081B30" strokeWidth={1.5} />
          {spots.map((t, i) => { const up = t.topM > eye; return (
            <g key={t.href} transform={`translate(${(t.x * S).toFixed(1)} ${(-t.y * S).toFixed(1)})`}>
              <title>{t.name}</title>
              <circle r={9.5} fill={up ? '#00665C' : '#fff'} stroke={up ? '#fff' : '#00665C'} strokeWidth={1.4} />
              <text y={3.6} textAnchor="middle" className="apd" fill={up ? '#fff' : '#00665C'}>{i + 1}</text>
            </g>); })}
        </svg>
        <p className="apkey"><span><i className="me" />{name}</span><span><i className="up" />Above your floor</span><span><i />Below it</span></p>
      </div>
      <div>
        {at === undefined && <label className="apfloor"><span>Your floor</span><b>{floor}</b><input type="range" min={1} max={floors} value={floor} onChange={(e) => setFloor(Number(e.target.value))} aria-label="Your floor" /></label>}
        <p aria-live="polite" className="apsay">{sayAbove(towers, eye, floor)}</p>
        <ol>
          {towers.map((t, i) => { const d = t.topM - eye; return (
            <li key={t.href} hidden={!all && i >= FIRST}>
              <span className={d > 0 ? 'n up' : 'n'}>{i + 1}</span>
              <div>
                <Link href={t.href}>{t.name}</Link>
                <span>{[t.kind, t.floors && `${t.floors} floors`, STAGE_TEXT[t.stage], t.due && /^\D*20\d\d\D*$/.test(t.due) && `due ${t.due}`].filter(Boolean).join(', ')}</span>
                <span>{t.dist < 40 ? 'Next door' : `${(Math.round((t.dist * 3.28084) / 50) * 50).toLocaleString('en-US')} ft to the ${direction(t.bearing)}`}. {d > 0 ? `Its top would be about ${feet(d)} ft above you.` : 'Its top would be below you.'}</span>
              </div>
            </li>); })}
        </ol>
        {towers.length > FIRST && !all && <button type="button" className="btn" onClick={() => setAll(true)}>Show all {towers.length} towers</button>}
      </div>
    </div>
  );
}
