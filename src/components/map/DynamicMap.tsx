'use client';

import dynamic from 'next/dynamic';
import MapSkeleton from './MapSkeleton';
import { loadBuildings } from './mapShared';

type Focus = { lng: number; lat: number; zoom?: number; name: string };

let mapModule: Promise<typeof import('./MiamiMap')> | null = null;
const loadMap = () => (mapModule ||= import('./MiamiMap'));

const MiamiMap = dynamic<{ focus?: Focus }>(loadMap, { ssr: false, loading: () => <MapSkeleton /> });

// Start the map code and the tower data together as soon as the map is rendered. Kept inside the
// component: Next prefetches linked routes and runs their modules, so a module-level fetch made every
// page on the site download the 3 MB tower data even with no map on it.
export default function DynamicMap(props: { focus?: Focus }) {
  if (typeof window !== 'undefined') { loadMap(); loadBuildings(); }
  return <MiamiMap {...props} />;
}
