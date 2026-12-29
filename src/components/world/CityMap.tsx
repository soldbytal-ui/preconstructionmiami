'use client';

/**
 * Decides when the city map starts and what stands in for it. Each start is one paid Google load, so it starts for
 * people only, and on pages where the map sits lower down, once a visitor who is actually using the page reaches it.
 * If Google does not answer (or the site has no key), the previous map is shown instead.
 */
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { loadBuildings } from '@/components/map/mapShared';

const load = () => import('./CityMapView');
const View = dynamic(load, { ssr: false });
const CRAWLER = /bot|crawl|spider|slurp|lighthouse|pagespeed|externalhit|gpt|claude|perplexity/i;

export type CityMapProps = {
  /** The visitor just asked for it with a button: start at once */ now?: boolean;
  /** A listing: open on this tower */ tower?: { slug: string; name: string; lat: number; lng: number; heightM: number };
  /** A neighbourhood page: open here */ focus?: { lat: number; lng: number; name: string };
  /** Sits inside a page, below other content */ embed?: boolean;
  /** The previous map, for when Google's is not available */ fallback?: ReactNode;
  /** Offer that previous map as a second choice, under this name */ otherLabel?: string;
  /** The 3D map page: switch to one of the other maps */ onGround?: (g: any) => void; /** Those other maps, as key and name */ grounds?: [string, string][]; shown?: boolean;
  /** The home page's opening picture: quiet and slowly drifting until `backdrop` turns false */ backdrop?: boolean; playing?: boolean; onShown?: () => void; onDrift?: (on: boolean) => void; /** A tower or the picture was chosen */ onUse?: () => void;
  /** Opened by a tap on this very spot: do not ask for a second one */ taken?: boolean;
  /** Start with the new towers only: pale city, stage colours, no names on finished buildings */ solo?: boolean;
};

export default function CityMap({ fallback = null, otherLabel, ...props }: CityMapProps) {
  const [other, setOther] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'wait' | 'on' | 'off'>(process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ? 'wait' : 'off');
  useEffect(() => {
    if (state !== 'wait' || CRAWLER.test(navigator.userAgent)) return;
    const begin = () => {
      load(); import('./realCity'); loadBuildings(); const first = props.tower?.slug || new URLSearchParams(window.location.search).get('project'); if (first) import('./arch/heroIndex').then((m) => m.loadHero(first)).catch(() => {});
      setState('on'); };
    if (!props.embed || props.now) { begin(); return; }
    let near = false, used = window.scrollY > 0;
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near && used) begin(); }, { rootMargin: '250px 0px' });
    if (box.current) io.observe(box.current);
    const act = () => { used = true; if (near) begin(); }, on = ['scroll', 'pointermove', 'touchstart', 'keydown'];
    on.forEach((n) => window.addEventListener(n, act, { passive: true }));
    return () => { io.disconnect(); on.forEach((n) => window.removeEventListener(n, act)); };
  }, [state, props.embed, props.now]);
  if (state === 'off') return props.embed ? <div className="absolute inset-0 overflow-y-auto">{fallback}</div> : <>{fallback}</>;
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#bfd8ea] to-[#dbe7ea]">
      {state === 'on' ? <View {...props} onFail={() => setState('off')} /> : null}
      {other && <div className="absolute inset-0 z-40 overflow-y-auto bg-white">{fallback}</div>}
      {otherLabel && (
        <div role="group" aria-label="Map type" className="absolute left-3 top-3 z-50 flex gap-0.5 rounded-full bg-white p-1 text-[13px] font-semibold text-[#081B30] shadow-lg">
          {[[false, '3D city'], [true, otherLabel]].map(([v, l]) => <button key={l as string} type="button" aria-pressed={other === v} onClick={() => setOther(v as boolean)} className={`rounded-full px-3 py-1.5 ${other === v ? 'bg-[#081B30] text-white' : ''}`}>{l}</button>)}
        </div>
      )}
    </div>
  );
}
