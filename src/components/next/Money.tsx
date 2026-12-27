'use client';
import { useEffect, useRef, useState } from 'react';
const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
/** Starting price and the published deposit plan, worked out in dollars. */
export default function Money({ types, words, note, plan }: { types: [string, number][]; words: string | null; note: string; plan: [number, string][] | null }) {
  const [i, setI] = useState(0), [shown, setShown] = useState(types[0][1]), from = useRef(types[0][1]);
  const p = types[i][1];
  useEffect(() => {
    const a = from.current; from.current = p; if (a === p) return; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { setShown(p); return; }
    let raf = 0; const t0 = performance.now(); const go = (n: number) => { const k = Math.min(1, (n - t0) / 600); setShown(a + (p - a) * (1 - (1 - k) ** 3)); if (k < 1) raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); return () => cancelAnimationFrame(raf);
  }, [p]);
  return (<>
    {types.length > 1 && <div className="types" role="group" aria-label="Home type">{types.map(([n], j) => <button key={n} type="button" aria-pressed={i === j} onClick={() => setI(j)}>{n}</button>)}</div>}
    <p className="big"><b>{words && types.length === 1 ? words : usd(shown)}</b><span>{note}</span></p>
    {plan && <div className="split" aria-live="polite" style={{ '--cols': plan.map(([s]) => `${Math.max(s, 12)}fr`).join(' ') } as React.CSSProperties}>{plan.map(([s, t], j) => <div key={t} className={j === plan.length - 1 ? 'end' : ''}><b>{words && types.length === 1 ? `${s}%` : usd((p * s) / 100)}</b><span>{words && types.length === 1 ? '' : `${s}%. `}{t}</span></div>)}</div>}
  </>);
}
