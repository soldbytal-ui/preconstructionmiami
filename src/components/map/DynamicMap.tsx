'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import MapSkeleton from './MapSkeleton';
import { loadBuildings } from './mapShared';

type Focus = { lng: number; lat: number; zoom?: number; name: string };

let mapModule: Promise<typeof import('./MiamiMap')> | null = null;
const loadMap = () => (mapModule ||= import('./MiamiMap'));

const MiamiMap = dynamic<{ focus?: Focus }>(loadMap, { ssr: false, loading: () => <MapSkeleton /> });

// Start the map code and the tower data together as soon as the map is rendered. Kept inside the
// component: Next prefetches linked routes and runs their modules, so a module-level fetch made every
// page on the site download the 3 MB tower data even with no map on it.
export default function DynamicMap({ lazy, ...props }: { focus?: Focus; lazy?: boolean }) {
  // lazy: wait until the map is near the screen (pages where it sits below the fold), so phones
  // don't download the map code, tower data and 3D tiles for a map the reader may never reach.
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(!lazy);
  useEffect(() => {
    if (near || !box.current) return;
    if (!('IntersectionObserver' in window)) { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '300px 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);
  if (!near) return <div ref={box} className="h-full w-full"><MapSkeleton /></div>;
  if (typeof window !== 'undefined') { loadMap(); loadBuildings(); }
  return <MiamiMap {...props} />;
}
