'use client';

/** The 3D map page's three maps: Google's photographed city (opens first), our own 3D map, and the same on satellite pictures. */
import { useEffect, useRef, useState } from 'react';
import CityMap from './CityMap';
import DynamicWorld from './DynamicWorld';

export type Ground = 'city' | 'map' | 'satellite';
export default function MapSwitch() {
  const [ground, setGround] = useState<Ground | null>(null), used = useRef(false);
  useEffect(() => { const v = new URLSearchParams(window.location.search).get('view'); setGround(v === 'map' || v === 'satellite' ? v : 'city'); }, []);
  const show = (g: Ground) => {
    const u = new URL(window.location.href); if (g === 'city') u.searchParams.delete('view'); else u.searchParams.set('view', g);
    window.history.replaceState(window.history.state, '', u.pathname + u.search); setGround(g);
  };
  if (!ground) return null;
  if (ground === 'city') used.current = true;
  return (
    <>
      {/* Kept in place while another map is shown: coming back is then instant, and not a second paid load */}
      {used.current && <div className="absolute inset-0" style={ground === 'city' ? undefined : { display: 'none' }}><CityMap onGround={show} shown={ground === 'city'} fallback={<DynamicWorld />} /></div>}
      {ground !== 'city' && <DynamicWorld key={ground} satellite={ground === 'satellite'} onCity={() => show('city')} />}
    </>
  );
}
