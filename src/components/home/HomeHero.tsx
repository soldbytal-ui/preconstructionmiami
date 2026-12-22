'use client';

// Home hero from GPT's Biscayne handoff (Dec 2026): a looping 3D-illustration flyover of Downtown Miami with three
// tracked tower pins. Styles: biscayne.css (.home, .fly-scene, .floatpin, .filmbar).
// Reduced motion shows the still poster.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FLY_PINS } from './flyoverPins';

const PINS = [
  { cls: 'waldorf', href: '/properties/waldorf-astoria-residences-miami', label: 'Waldorf Astoria', name: 'Waldorf Astoria Residences Miami' },
  { cls: 'delano', href: '/properties/delano-residences-miami', label: 'Delano Residences', name: 'Delano Residences Miami' },
  { cls: 'biscayne', href: '/properties/130-biscayne-boulevard', label: '130 Biscayne', name: '130 Biscayne Boulevard' },
];

export default function HomeHero({ total, rising }: { total: number; rising: number }) {
  const [running, setRunning] = useState(false);
  const home = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const pins = useRef<(HTMLAnchorElement | null)[]>([]);
  const want = useRef(true);      // the visitor's play/pause choice
  const visible = useRef(true);


  useEffect(() => {
    const v = video.current; if (!v) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    want.current = !reduce.matches;
    let raf = 0;
    const paint = () => {
      const step = (v.currentTime * 6) % FLY_PINS.length, a = Math.floor(step), b = (a + 1) % FLY_PINS.length, k = step - a;
      pins.current.forEach((el, i) => {
        if (!el) return;
        el.style.left = (FLY_PINS[a][i][0] * (1 - k) + FLY_PINS[b][i][0] * k) * 100 + '%';
        el.style.top = (FLY_PINS[a][i][1] * (1 - k) + FLY_PINS[b][i][1] * k) * 100 + '%';
      });
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - step / FLY_PINS.length);
      if (!v.paused) raf = requestAnimationFrame(paint);
    };
    const sync = () => { setRunning(!v.paused); cancelAnimationFrame(raf); paint(); };
    const apply = () => {
      const run = want.current && visible.current && !document.hidden;
      if (run) { v.muted = true; v.play().catch(sync); } else v.pause();
    };
    (v as any).__apply = apply;
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    document.addEventListener('visibilitychange', apply);
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; apply(); });
    if (home.current) io.observe(home.current);
    const onReduce = () => { want.current = !reduce.matches; apply(); };
    reduce.addEventListener('change', onReduce);
    apply(); paint();
    return () => { cancelAnimationFrame(raf); v.removeEventListener('play', sync); v.removeEventListener('pause', sync); document.removeEventListener('visibilitychange', apply); io.disconnect(); reduce.removeEventListener('change', onReduce); };
  }, []);

  const toggle = () => { const v = video.current; if (!v) return; want.current = v.paused; (v as any).__apply?.(); };

  return (
    <section ref={home} className="scene home night flying" aria-label="Miami skyline flyover">
      <div className="fly-scene">
        <div className="film-inner">
          <video ref={video} id="fly" poster="/flyover/cover.webp" muted loop playsInline disablePictureInPicture preload="metadata" width={1728} height={864}
            aria-label="Illustrated orbit around the Waldorf Astoria and nearby towers in Downtown Miami, looking across Biscayne Bay">
            {/* Phones get a 720-wide encode; browsers that ignore media= keep the full file */}
            <source src="/flyover/coast.mp4" type="video/mp4" media="(min-width: 761px)" />
            <source src="/flyover/coast-720.mp4" type="video/mp4" />
          </video>
          <div className="anchors">
            {PINS.map((p, i) => (
              <Link key={p.cls} ref={(el) => { pins.current[i] = el; }} href={p.href} className={`floatpin ${p.cls}`} aria-label={p.name}
                style={{ left: FLY_PINS[0][i][0] * 100 + '%', top: FLY_PINS[0][i][1] * 100 + '%' }}><i /><span>{p.label}</span></Link>
            ))}
          </div>
        </div>
      </div>
      <div className="shade" style={{ zIndex: 1 }} />
      <div className="wrap homecopy">
        <div className="eyebrow">
          <svg className="sun" aria-hidden="true" viewBox="0 0 43 25" width="38" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1 18h41M6 22h31M11 17a10.5 10.5 0 0 1 21 0M21.5 1v3M12 3l1.8 2.7M5 9l3 2M31 3l-1.8 2.7M38 9l-3 2" /></svg>
          South Florida · New condos
        </div>
        <h1>See Miami&apos;s<br /> <em>next skyline</em><br /> before it&apos;s built.</h1>
        <p>Explore {total} new pre-construction condo towers across Miami, Fort Lauderdale and Palm Beach. {rising} are already rising.</p>
        <div className="actions">
          <Link href="/miami-3d" className="btn"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7" /></svg>Open the 3D map</Link>
          <a href="#inquire" className="btn glass">Get price lists</a>
        </div>
      </div>
      <div className="wrap filmbar">
        <div className="motion-tools">
          <button type="button" className={`playfilm${running ? ' running' : ''}`} aria-label={running ? 'Pause flyover' : 'Play flyover'} aria-controls="fly" onClick={toggle}>
            <svg viewBox="0 0 32 32" aria-hidden="true"><circle ref={ring} className="playtime" cx="16" cy="16" r="15" strokeWidth="1.8" fill="none" stroke="currentColor" pathLength={1} /><path className="stopglyph" d="M11.8 10.5h2.9v11h-2.9zm5.5 0h2.9v11h-2.9z" /><path className="playglyph" d="M12 9.8 22.2 16 12 22.2Z" /></svg>
          </button>
        </div>
        <small className="fly-credit">Downtown Miami <b>·</b> 3D illustration</small>
      </div>
    </section>
  );
}
