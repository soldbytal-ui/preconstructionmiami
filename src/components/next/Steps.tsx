'use client';
import { useState } from 'react';
/** The project's history as published, one dated step at a time. The full list stays in the page for search engines and screen readers. */
export default function Steps({ steps, now }: { steps: [string, string][]; now: number }) {
  const [i, setI] = useState(now);
  const year = (w: string) => w.match(/20\d\d/)?.[0] || w;
  return (<>
    <p className="yr" aria-hidden="true">{year(steps[i][0])}</p>
    <p className="ev" aria-live="polite">{steps[i][0] !== year(steps[i][0]) && <b>{steps[i][0]}. </b>}{steps[i][1]}</p>
    <input type="range" min={0} max={steps.length - 1} value={i} aria-label="Move through the project’s history" aria-valuetext={`${steps[i][0]}. ${steps[i][1]}`} onChange={(e) => setI(+e.target.value)} />
    <div className="ticks" aria-hidden="true">{steps.map(([w, t]) => <span key={w + t}>{year(w)}</span>)}</div>
    <ol className="sr">{steps.map(([w, t]) => <li key={w + t}>{w}: {t}</li>)}</ol>
  </>);
}
