'use client';
/** Towers drawn to one scale that visitors drag next to each other. Pictures are the 3D map's own models, seen from the front. */
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

export type YardTower = { slug: string; name: string; /** metres */ h: number; w: number; imgH: number; about?: boolean; floors?: number | null };
type Placed = { t: YardTower; x: number };
const ft = (m: number) => Math.round(m * 3.28084);
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export default function HeightsYard({ towers, start, title = 'Stand them side by side.', id = 'skyline', lead = 'Drag a tower next to another. Heights are the ones filed or announced for each project; “about” marks our estimate.' }: { towers: YardTower[]; start: string[]; title?: string; id?: string; lead?: string }) {
  const yard = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1280, h: 720 });
  const small = size.w < 860;
  const [on, setOn] = useState<Placed[]>(() => start.map((s, i) => ({ t: towers.find((q) => q.slug === s)!, x: [0.44, 0.61, 0.775, 0.92][i] })).filter((p) => p.t));
  const [last, setLast] = useState(start[1] || start[0]);
  const [find, setFind] = useState('');
  useEffect(() => {
    const el = yard.current!; const fit = () => setSize({ w: el.clientWidth, h: el.clientHeight }); fit();
    if (el.clientWidth < 860) setOn((p) => p.filter((_, i) => i === 0 || i === p.length - 1).map((q, i) => ({ ...q, x: [0.3, 0.74][i] })));
    const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  const k = (size.h * (small ? 0.42 : 0.66)) / 320;
  const move = useCallback((slug: string, x: number) => { setLast(slug); setOn((p) => p.map((q) => (q.t.slug === slug ? { ...q, x: clamp(x, 0.04, 0.96) } : q))); }, []);
  const toggle = (t: YardTower) => {
    if (on.some((o) => o.t.slug === t.slug)) { setOn(on.filter((o) => o.t.slug !== t.slug)); return; }
    let best = 0.5, gap = -1; for (let x = small ? 0.12 : 0.4; x <= 0.95; x += 0.03) { const d = Math.min(1, ...on.map((o) => Math.abs(o.x - x))); if (d > gap) { gap = d; best = x; } }
    setOn([...on, { t, x: best }]); setLast(t.slug);
  };
  const a = on.find((o) => o.t.slug === last) || on[on.length - 1];
  let say = on.length ? 'Add another tower to compare.' : 'Pick a tower below.';
  if (a && on.length > 1) {
    const b = on.filter((o) => o !== a).sort((p, q) => Math.abs(p.x - a.x) - Math.abs(q.x - a.x))[0], [hi, lo] = a.t.h >= b.t.h ? [a.t, b.t] : [b.t, a.t], d = ft(hi.h) - ft(lo.h), about = hi.about || lo.about;
    say = d ? `${hi.name} stands ${about ? 'about ' : ''}${d.toLocaleString('en-US')} ft above ${lo.name}.` : `${hi.name} and ${lo.name} are the same height.`;
  }
  const needle = find.trim().toLowerCase();
  const list = needle ? towers.filter((t) => t.name.toLowerCase().includes(needle)) : towers.slice(0, 24);
  return (
    <section className="heights" id={id}>
      <div className="yard" ref={yard}>
        <div className="yh"><h2>{title}</h2><p className="lead">{lead}</p><p className="say" aria-live="polite">{say}</p>{a && <Link className="btn" href={`/properties/${a.t.slug}`}>See {a.t.name}</Link>}</div>
        {[500, 1000].map((h) => <div key={h}><hr style={{ bottom: 34 + (h / 3.28084) * k }} /><span className="mark" style={{ bottom: 34 + (h / 3.28084) * k }}>{h.toLocaleString('en-US')} ft</span></div>)}
        <div className="ground" />
        {on.map((o) => {
          const s = (o.t.h / o.t.imgH) * k;
          return (
            <button key={o.t.slug} type="button" className="tw" aria-label={`${o.t.name}, ${ft(o.t.h)} feet. Use the left and right arrow keys to move it.`} style={{ left: o.x * size.w - (o.t.w * s) / 2, width: o.t.w * s, zIndex: o.t.slug === last ? 3 : 2 }}
              onPointerDown={(e) => { const el = e.currentTarget, x0 = e.clientX, s0 = o.x; setLast(o.t.slug); el.setPointerCapture(e.pointerId); el.onpointermove = (m) => move(o.t.slug, s0 + (m.clientX - x0) / size.w); el.onpointerup = el.onpointercancel = () => { el.onpointermove = null; }; }}
              onKeyDown={(e) => { const d = ({ ArrowLeft: -0.03, ArrowRight: 0.03 } as Record<string, number>)[e.key]; if (d) { e.preventDefault(); move(o.t.slug, o.x + d); } }}>
              <span><b>{o.t.about ? 'About ' : ''}{ft(o.t.h).toLocaleString('en-US')} ft</b>{o.t.name}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/skyline/${o.t.slug}.webp`} alt="" draggable={false} loading="lazy" />
            </button>);
        })}
      </div>
      <div className="shelfbar"><label><span className="sr">Find a tower</span><input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder={`Find one of ${towers.length} towers`} /></label>
        <div className="shelf" role="group" aria-label="Add or remove a tower">{list.map((t) => <button key={t.slug} type="button" aria-pressed={on.some((o) => o.t.slug === t.slug)} onClick={() => toggle(t)}>{t.name}</button>)}{!list.length && <p>No tower by that name.</p>}</div></div>
      <p className="fine under">Towers are our own 3D illustrations, drawn to one scale. They are not accurate and should not be relied on.</p>
    </section>
  );
}
