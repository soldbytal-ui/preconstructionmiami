'use client';

/**
 * The 3D map inside another website's page. Opening the city is a paid Google load, so it waits behind a cover until a
 * visitor asks for it: a page view on the other site costs nothing. Links open in a new tab, because our listing pages
 * refuse to be shown inside other sites.
 */
import { useEffect, useState } from 'react';
import MapSwitch from './MapSwitch';

export default function EmbedMap() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    // Runs before the site's own link handling, which would otherwise load the page inside the frame
    const out = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || a.target === '_blank' || !/^https?:/.test(a.href)) return;
      e.preventDefault(); e.stopPropagation(); window.open(a.href, '_blank', 'noopener');
    };
    document.addEventListener('click', out, true);
    return () => document.removeEventListener('click', out, true);
  }, []);
  return (
    <div className="fixed inset-0 overflow-hidden bg-[#081B30]">
      <h1 className="sr-only">Miami 3D map by PreConstructionMiami.net</h1>
      {on ? (
        <>
          <MapSwitch />
          {/* Kept narrow: Google's credits must stay readable beside it */}
          <a href="https://preconstructionmiami.net/miami-3d" target="_blank" rel="noopener" aria-label="Open the full map on PreConstructionMiami.net" title="PreConstructionMiami.net" className="absolute bottom-3 right-2 z-30 rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#081B30] shadow-lg">Full site</a>
        </>
      ) : (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 h-full w-full text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/flyover/cover.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-[#081B30]/45" />
          <span className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="text-2xl font-semibold leading-tight sm:text-4xl">Miami&apos;s new towers, in 3D</span>
            <span className="rounded-full bg-[#64F4D0] px-6 py-3 text-base font-semibold text-[#081B30]">Open the live map</span>
            <span className="text-sm">Live from PreConstructionMiami.net</span>
          </span>
        </button>
      )}
    </div>
  );
}
