'use client';

import dynamic from 'next/dynamic';
import { loadBuildings } from '@/components/map/mapShared';

const MiamiWorld = dynamic(() => import('./MiamiWorld'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-[#e9eef2] text-[#5b6770] text-sm">Building the city…</div>
  ),
});

// Ask for the towers the moment the map is rendered, while the map code is still downloading.
// This lives in the component, not at module level: Next prefetches linked routes and runs their
// modules, so a module-level fetch made every page on the site download the 3 MB tower data.
export default function DynamicWorld(props: Record<string, never>) {
  if (typeof window !== 'undefined') loadBuildings();
  return <MiamiWorld {...props} />;
}
