'use client';

// Home hero: the real 3D city, live, drifting slowly behind the headline. A photograph is there from the first moment and
// stays if the city cannot start. Each start is one billed Google load, so it waits for a person, never for a crawler, and
// not on a slow or data-saving connection (there the button starts it).
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import DynamicMap from '@/components/map/DynamicMap';
import CityMap from '@/components/world/CityMap';

const CRAWLER = /bot|crawl|spider|slurp|lighthouse|pagespeed|externalhit|gpt|claude|perplexity|headless/i;

/** Google did not answer: say so once */
function Instead({ go }: { go: () => void }) { useEffect(() => { go(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []); return null; }

export type HeroPick = { slug: string; name: string; area: string; price: string; pic: string };

export default function HomeHero({ total, rising, picks }: { total: number; rising: number; picks: HeroPick[] }) {
  const [mode, setMode] = useState<'open' | 'city' | 'map'>('open');       // open: the picture with the headline
  const [mapUsed, setMapUsed] = useState(false), [cityOn, setCityOn] = useState(false), [seen, setSeen] = useState(false), [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(true), [moving, setMoving] = useState(false);

  // Area links (?area=) open straight onto the map, as before
  useEffect(() => { if (new URLSearchParams(location.search).has('area')) { setMode('map'); setMapUsed(true); } }, []);
  useEffect(() => {
    const net = (navigator as any).connection;
    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || CRAWLER.test(navigator.userAgent) || navigator.webdriver && !/[?&]live=1/.test(location.search) || net?.saveData || /2g|3g/.test(net?.effectiveType || '') || new URLSearchParams(location.search).has('area')) return;
    // Phones and tablets keep the photograph: the city is heavy on data there, so it starts from the button
    if (matchMedia('(max-width: 860px), (pointer: coarse)').matches) return;
    let timer = 0; const signs = ['pointermove', 'touchstart', 'keydown'];
    const off = () => { clearTimeout(timer); signs.forEach((n) => window.removeEventListener(n, start)); window.removeEventListener('load', wait); };
    // Only while the top of the page is on screen: someone who scrolled straight past it does not need it
    const start = () => { if (document.readyState !== 'complete' || document.hidden || window.scrollY > window.innerHeight * 0.7) return; off(); setCityOn(true); };
    const wait = () => { timer = window.setTimeout(start, 2500); };
    signs.forEach((n) => window.addEventListener(n, start, { passive: true }));
    if (document.readyState === 'complete') wait(); else window.addEventListener('load', wait);
    return off;
  }, []);

  const choose = (m: 'open' | 'city' | 'map') => { if (m === 'city' && failed) m = 'map'; setMode(m); if (m !== 'open' && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' }); if (m === 'map') setMapUsed(true); if (m === 'city') setCityOn(true); };
  const wanted = useRef(mode); wanted.current = mode;
  const gone = () => { setFailed(true); if (wanted.current === 'city') choose('map'); };

  return (
    <section className={`scene home night ${mode === 'open' ? 'flying openview' : mode === 'city' ? 'incity' : ''}`} aria-label="Miami in 3D">
      {mode === 'open' && (
        <div className={`herophoto${seen && !failed ? ' away' : ''}`}>
          {/* phones get a small upright crop */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <picture><source media="(max-width: 760px)" srcSet="/home/brickell-tall.webp" width={676} height={800} /><img src="/home/brickell.webp" srcSet="/home/brickell-800.webp 800w, /home/brickell.webp 1600w" sizes="100vw" width={1600} height={900} alt="Brickell towers with Biscayne Bay behind them" fetchPriority="high" /></picture>
          <small>Photo: <a href="https://commons.wikimedia.org/wiki/User:Rhododendrites" rel="noopener nofollow">Rhododendrites</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener nofollow">CC BY-SA 4.0</a>, cropped</small>
        </div>
      )}
      {mapUsed && <div className="absolute inset-0 z-0" hidden={mode !== 'map'}><DynamicMap /></div>}
      {cityOn && !failed && (
        <div className={`herocity${seen || mode === 'city' ? ' on' : ''}`} hidden={mode === 'map'}>
          <CityMap now embed backdrop={mode === 'open'} taken={mode === 'city'} playing={playing} onShown={() => setSeen(true)} onDrift={setMoving} onUse={() => choose('city')} focus={{ lat: 25.7722, lng: -80.189, name: 'Downtown Miami' }} fallback={<Instead go={gone} />} />
        </div>
      )}
      <div className="shade" />
      <div className="wrap homecopy">
        <h1>See Miami&apos;s next skyline <em>before it&apos;s built.</em></h1>
        <p>Explore {total} new pre-construction condo towers across Miami, Fort Lauderdale and Palm Beach. {rising} are already rising.</p>
        <form className="herosearch" action="/new-condos" role="search">
          <label><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 20l-4.5-4.5M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z" /></svg><input name="q" type="search" placeholder="Tower, area or developer" aria-label="Tower, area or developer" /></label>
          <button type="submit" className="btn">Search</button>
        </form>
        <div className="heroquick"><button type="button" onClick={() => choose('city')}>Explore the city in 3D</button><Link href="/new-condos?stage=building">Being built now</Link><Link href="/new-condos/move-in-ready">Move-in ready</Link><Link href="/areas">Neighborhoods</Link></div>
      </div>
      <div className="wrap heronow">
        <a href="#inquire" className="help"><span>Get price lists from a licensed local agent</span><b>Get price lists</b></a>
        {picks.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <Link key={p.slug} href={`/properties/${p.slug}`}><img src={p.pic} alt="" width={132} height={112} /><span><small>{p.area}</small><b>{p.name}</b><i>{p.price}</i></span></Link>
        ))}
      </div>
      <div className="wrap filmbar">
        <div className="motion-tools">
          {mode !== 'open' && <button type="button" className="heroback" onClick={() => choose('open')}>Back</button>}
          <div role="group" aria-label="Map type" className="view-switch">
            <button type="button" aria-pressed={mode !== 'map'} onClick={() => choose(mode === 'open' ? 'open' : 'city')}>3D city</button>
            <button type="button" aria-pressed={mode === 'map'} onClick={() => choose('map')}>Night map</button>
          </div>
          {mode === 'open' && seen && !failed && (
            <button type="button" className={`playfilm${moving ? ' running' : ''}`} aria-label={moving ? 'Hold the city still' : 'Let the city move'} onClick={() => { if (moving) setPlaying(false); else { setPlaying(false); setTimeout(() => setPlaying(true), 0); } }}>
              <svg viewBox="0 0 32 32" aria-hidden="true"><path className="stopglyph" d="M11.8 10.5h2.9v11h-2.9zm5.5 0h2.9v11h-2.9z" /><path className="playglyph" d="M12 9.8 22.2 16 12 22.2Z" /></svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
