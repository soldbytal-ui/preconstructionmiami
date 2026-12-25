import type { Metadata } from 'next';
import EmbedMap from '@/components/world/EmbedMap';

/** The 3D map on its own, for the other sites named in next.config.js (FRAME_SITES) to show in a frame. */
export const metadata: Metadata = {
  title: { absolute: 'Miami 3D Map | PreConstructionMiami.net' },
  description: 'Every new Miami condo tower in place on a 3D map of the city.',
  alternates: { canonical: 'https://preconstructionmiami.net/miami-3d' },
  robots: { index: false, follow: true },
};

export default function EmbedMiami3DPage() {
  return <EmbedMap />;
}
