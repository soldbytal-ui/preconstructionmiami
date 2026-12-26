'use client';

// Home hero from GPT's Biscayne handoff (Dec 2026): a looping 3D-illustration flyover of Downtown Miami with three
// tracked tower pins, and a switch to our live night map. Styles: biscayne.css (.home, .fly-scene, .floatpin, .filmbar).
// The heavy map loads only when someone switches to it. Reduced motion shows the still poster.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import DynamicMap from '@/components/map/DynamicMap';
import CityMap from '@/components/world/CityMap';
import { FLY_PINS } from './flyoverPins';

const PINS = [
  { cls: 'waldorf', href: '/properties/waldorf-astoria-residences-miami', label: 'Waldorf Astoria', name: 'Waldorf Astoria Residences Miami' },
  { cls: 'delano', href: '/properties/delano-residences-miami', label: 'Delano Residences', name: 'Delano Residences Miami' },
  { cls: 'biscayne', href: '/properties/130-biscayne-boulevard', label: '130 Biscayne', name: '130 Biscayne Boulevard' },
];

/** Google did not answer: show the night map instead */
function Instead({ go }: { go: () => void }) { useEffect(() => { go(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []); return null; }

export default function HomeHero({ total, rising }: { total: number; rising: number }) {
  const [mode, setMode] = useState<'film' | 'city' | 'map'>('film');
  const [mapUsed, setMapUsed] = useState(false), [cityUsed, setCityUsed] = useState(false);
  const [running, setRunning] = useState(false);
  const home = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const pins = useRef<(HTMLAnchorElement | null)[]>([]);
  const want = useRef(true);      // the visitor's play/pause choice
  const visible = useRef(true);

  // Area links (?area=) open straight onto the map, as before
  useEffect(() => { if (new URLSearchParams(location.search).has('area')) { setMode('map'); setMapUsed(true); } }, []);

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
      const run = mode === 'film' && want.current && visible.current && !document.hidden;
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
  }, [mode]);

  // The real city starts only when asked for: each start is one billed Google load and takes a few seconds
  const choose = (m: 'film' | 'city' | 'map') => { setMode(m); if (m === 'map') setMapUsed(true); if (m === 'city') setCityUsed(true); };
  const toggle = () => { const v = video.current; if (!v) return; want.current = v.paused; (v as any).__apply?.(); };

  return (
    <section ref={home} className={`scene home night${mode === 'film' ? ' flying' : ''}${mode === 'city' ? ' incity' : ''}`} aria-label="Miami skyline flyover and interactive map">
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
      {mapUsed && <div className="absolute inset-0 z-0" hidden={mode !== 'map'}><DynamicMap /></div>}
      {cityUsed && <div className="absolute inset-0 z-[3]" hidden={mode !== 'city'}><CityMap now embed focus={{ lat: 25.7745, lng: -80.1875, name: 'Downtown Miami' }} fallback={<Instead go={() => choose('map')} />} /></div>}
      <div className="shade" style={{ zIndex: 1 }} />
      <div className="wrap homecopy">
        <h1>See Miami&apos;s next skyline before it&apos;s built.</h1>
        <p>Explore {total} new pre-construction condo towers across Miami, Fort Lauderdale and Palm Beach. {rising} are already rising.</p>
        <div className="actions">
          <button type="button" className="btn" onClick={() => choose('city')}>Fly the real city in 3D</button>
          <a href="#buying" className="btn glass">Watch one go up</a>
          <a href="#inquire" className="btn glass wideonly">Get price lists</a>
        </div>
      </div>
      <div className="wrap filmbar">
        <div className="motion-tools">
          <div role="group" aria-label="Skyline view" className="view-switch">
            <button type="button" aria-pressed={mode === 'film'} onClick={() => choose('film')}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14c-1 0-2 1-2 2 0 3 6 5 11 5s11-2 11-5c0-1-1-2-2-2M6 16V8l6-4 6 4v8m-6-5v5M6 8l6 3 6-3" /></svg>Flyover</button>
            <button type="button" aria-pressed={mode === 'city'} onClick={() => choose('city')}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7" /></svg>3D city</button>
            <button type="button" aria-pressed={mode === 'map'} onClick={() => choose('map')}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15" /></svg>Night map</button>
          </div>
          <button type="button" className={`playfilm${running ? ' running' : ''}`} aria-label={running ? 'Pause flyover' : 'Play flyover'} aria-controls="fly" onClick={toggle}>
            <svg viewBox="0 0 32 32" aria-hidden="true"><circle ref={ring} className="playtime" cx="16" cy="16" r="15" strokeWidth="1.8" fill="none" stroke="currentColor" pathLength={1} /><path className="stopglyph" d="M11.8 10.5h2.9v11h-2.9zm5.5 0h2.9v11h-2.9z" /><path className="playglyph" d="M12 9.8 22.2 16 12 22.2Z" /></svg>
          </button>
        </div>
        <small className="fly-credit">Downtown Miami, 3D illustration</small>
      </div>
    </section>
  );
}
