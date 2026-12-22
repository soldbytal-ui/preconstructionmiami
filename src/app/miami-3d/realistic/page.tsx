import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';

// Not indexed: each opening of this view is a paid Google load, so it should be reached by people, not crawlers.
export const metadata: Metadata = {
  title: { absolute: 'Realistic view of Miami | PreConstructionMiami' },
  description: 'Planned and under-construction towers standing in a photographed 3D view of Brickell, Downtown, Edgewater and Miami Beach.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://preconstructionmiami.net/miami-3d' },
};
const RealCity = dynamic(() => import('@/components/world/RealCity'), { ssr: false });

export default function RealisticPage() {
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY) notFound();      // hidden until the site has a Google key
  return (
    <div className="pt-14 min-[1140px]:pt-[70px]">
      <div className="relative h-[calc(100dvh-56px)] min-[1140px]:h-[calc(100dvh-70px)] min-h-[480px] w-full overflow-hidden bg-[#c6dcea]"><RealCity /></div>
    </div>
  );
}
