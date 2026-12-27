'use client';
/** The coast from north to south: slide along it and each area shows its biggest project. */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export type CoastArea = { name: string; slug: string; n: number; building: number; pic: string; picName: string; tall: string; floors: number };
export default function CoastSlider({ areas, first }: { areas: CoastArea[]; first: number }) {
  const [i, setI] = useState(first), [seen, setSeen] = useState<Set<number>>(new Set());
  const box = useRef<HTMLElement>(null), near = useRef(false);
  const want = (k: number) => setSeen((s) => { const n = new Set(s); for (const j of [k - 1, k, k + 1]) if (areas[j]) n.add(j); return n.size === s.size ? s : n; });
  useEffect(() => { const io = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { io.disconnect(); near.current = true; want(first); } }, { rootMargin: '600px 0px' }); io.observe(box.current!); return () => io.disconnect(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  const a = areas[i], max = Math.max(...areas.map((x) => x.n));
  const go = (k: number) => { setI(k); want(k); };
  return (
    <section className="coast" id="areas" ref={box}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="shots">{areas.map((x, k) => (seen.has(k) ? <img key={x.slug} src={x.pic} alt="" className={k === i ? 'on' : ''} /> : null))}</div>
      <div className="coast-t"><h2 aria-live="polite">{a.name}</h2><p>{a.n} new {a.n === 1 ? 'project' : 'projects'}{a.building ? `, ${a.building === a.n ? (a.n === 1 ? 'now' : 'all') : a.building} under construction` : ''}.{a.floors > 1 ? ` Tallest: ${a.tall}, ${a.floors} floors.` : ''}</p><Link className="btn mint" href={`/new-condos-${a.slug}`}>See {a.name}</Link></div>
      <div className="line"><input type="range" min={0} max={areas.length - 1} step={1} value={i} aria-label="Slide along the coast, north to south" aria-valuetext={a.name} onChange={(e) => go(+e.target.value)} />
        <div className="dots" aria-hidden="true">{areas.map((x, k) => <div key={x.slug} className={k === i ? 'on' : ''}><u style={{ height: 10 + (x.n / max) * 76 }} /></div>)}</div>
        <div className="ends"><span>{areas[0].name}</span><span>{areas[areas.length - 1].name}</span></div></div>
      <small className="cred">{a.picName}, developer’s rendering</small>
    </section>
  );
}
