'use client';

/** The page of new towers: Google's city with the new towers standing out (opens first), or our own night map. */
import { useEffect, useRef, useState } from 'react';
import DynamicMap from '@/components/map/DynamicMap';
import CityMap from './CityMap';

export default function PreconMaps() {
  const [night, setNight] = useState<boolean | null>(null), used = useRef(false);
  useEffect(() => setNight(new URLSearchParams(window.location.search).get('view') === 'night'), []);
  const show = (n: boolean) => {
    const u = new URL(window.location.href); if (n) u.searchParams.set('view', 'night'); else u.searchParams.delete('view');
    window.history.replaceState(window.history.state, '', u.pathname + u.search); setNight(n);
  };
  if (night === null) return null;
  if (!night) used.current = true;
  return (
    <>
      {/* Kept in place while the night map is shown: coming back is then instant, and not a second paid load */}
      {used.current && <div className="absolute inset-0" style={night ? { display: 'none' } : undefined}><CityMap solo onGround={() => show(true)} grounds={[['night', 'Night']]} shown={!night} fallback={<div className="theme-dark absolute inset-0 bg-bg"><DynamicMap /></div>} /></div>}
      {night && (
        <div className="theme-dark absolute inset-0 bg-bg">
          <DynamicMap />
          <div role="group" aria-label="Map type" className="absolute left-3 top-3 z-30 flex gap-0.5 rounded-full bg-white p-1 text-[13px] font-semibold text-[#081B30] shadow-lg">
            <button type="button" aria-pressed={false} onClick={() => show(false)} className="rounded-full px-3 py-1.5">3D city</button>
            <button type="button" aria-pressed className="rounded-full bg-[#081B30] px-3 py-1.5 text-white">Night</button>
          </div>
        </div>
      )}
    </>
  );
}
