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
  /** A listing: open on this tower */ tower?: { slug: string; name: string; lat: number; lng: number; heightM: number };
  /** A neighbourhood page: open here */ focus?: { lat: number; lng: number; name: string };
  /** Sits inside a page, below other content */ embed?: boolean;
  /** The previous map, for when Google's is not available */ fallback?: ReactNode;
};

export default function CityMap({ fallback = null, ...props }: CityMapProps) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'wait' | 'on' | 'off'>(process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ? 'wait' : 'off');
  useEffect(() => {
    if (state !== 'wait' || CRAWLER.test(navigator.userAgent)) return;
    const begin = () => { load(); import('./realCity'); loadBuildings(); setState('on'); };
    if (!props.embed) { begin(); return; }
    let near = false, used = window.scrollY > 0;
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near && used) begin(); }, { rootMargin: '250px 0px' });
    if (box.current) io.observe(box.current);
    const act = () => { used = true; if (near) begin(); }, on = ['scroll', 'pointermove', 'touchstart', 'keydown'];
    on.forEach((n) => window.addEventListener(n, act, { passive: true }));
    return () => { io.disconnect(); on.forEach((n) => window.removeEventListener(n, act)); };
  }, [state, props.embed]);
  if (state === 'off') return <>{fallback}</>;
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#bfd8ea] to-[#dbe7ea]">
      {state === 'on' ? <View {...props} onFail={() => setState('off')} /> : null}
    </div>
  );
}
