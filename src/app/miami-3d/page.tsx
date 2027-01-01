import type { Metadata } from 'next';
import { DEFAULT_OG } from '@/lib/seo';
import Link from 'next/link';
import MapSwitch from '@/components/world/MapSwitch';
import ReactDOM from 'react-dom';

export const metadata: Metadata = {
  title: { absolute: 'Miami 3D Map: Every New Condo Tower | PreConstructionMiami' },
  description:
    'Fly around Miami in 3D. See every pre-construction and under-construction tower in place among the existing skyline, and check the view from any floor.',
  alternates: { canonical: 'https://preconstructionmiami.net/miami-3d' },
  openGraph: {
      images: DEFAULT_OG,
    title: 'Miami 3D | PreConstructionMiami.net',
    description: 'Every new tower in place on a 3D map of Miami. Check the view from any floor.',
    url: 'https://preconstructionmiami.net/miami-3d',
    type: 'website',
  },
};

const FAQ = [
  ['What does the Miami 3D map show?', 'The real city, photographed in 3D by Google, with every pre-construction and under-construction condo tower we list standing on its own lot. New towers are lit up and named. Click one to see its stage, expected completion, floors and starting price, or to ask for prices and availability.'],
  ['Can I see the view from a specific floor?', 'Yes. Select a tower and move the floor slider. You are placed at that height at the centre of the building and can turn to look in any direction. It is an illustration, not the view from a particular residence.'],
  ['How accurate are the towers?', 'Positions come from county property records. Heights use published figures where a developer or city filing states one and are otherwise estimated from the storey count. Shapes are simplified. Always confirm details with the developer.'],
  ['Which areas are covered?', 'Downtown Miami, Brickell, Edgewater, Midtown and Wynwood, Miami Beach, Coconut Grove, Coral Gables, Sunny Isles Beach, Fort Lauderdale and the rest of Miami-Dade, Broward and Palm Beach counties where we list projects.'],
];

export default function Miami3DPage() {
  // Open the connections the map needs before its code asks for them
  (ReactDOM as any).preconnect?.('https://tile.googleapis.com', { crossOrigin: 'anonymous' });
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Miami 3D',
    url: 'https://preconstructionmiami.net/miami-3d',
    applicationCategory: 'Map',
    operatingSystem: 'Any',
    description: 'An interactive 3D map of Miami showing every pre-construction and under-construction condo tower, with the view from any floor.',
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  };
  return (
    <div className="pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preconstructionmiami.net' }, { '@type': 'ListItem', position: 2, name: 'Miami 3D', item: 'https://preconstructionmiami.net/miami-3d' }] }) }} />
      <h1 className="sr-only">Miami 3D: pre-construction towers on a 3D map of Miami</h1>
      <div className="relative h-[calc(100dvh-var(--head-all))] min-h-[520px] w-full">
        <MapSwitch />
      </div>

      {/* Biscayne redesign: the guide under the map */}
      <div className="g">
        <div className="wrap py-14">
          <section className="block !mt-0">
            <div className="sectitle"><div><h2>Miami&apos;s new skyline, in 3D</h2></div></div>
            <div className="story max-w-[72ch]">
              <p>
                This map places every pre-construction and under-construction condo development we track into the photographed city, so you can see where each
                tower stands, what surrounds it and what the outlook is from any floor. Use it to compare locations in{' '}
                <Link prefetch={false} href="/new-condos-brickell">Brickell</Link>, <Link prefetch={false} href="/new-condos-downtown-miami">Downtown Miami</Link>,{' '}
                <Link prefetch={false} href="/new-condos-edgewater">Edgewater</Link> and <Link prefetch={false} href="/new-condos-miami-beach">Miami Beach</Link>, or browse the full list of{' '}
                <Link prefetch={false} href="/new-condos">new condos in Miami</Link>.
              </p>
            </div>
          </section>
          <section className="block !mt-12">
            <div className="sectitle"><div><h2>Questions about the map</h2></div></div>
            <div className="max-w-[72ch] border-t border-[#081B30]/15">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group border-b border-[#081B30]/15">
                  <summary className="cursor-pointer list-none py-4 pr-8 text-[17px] font-semibold text-[#081B30] relative">
                    {q}
                    <span aria-hidden="true" className="absolute right-1 top-4 text-[#506176] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-[#506176] leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </section>
          <div className="chips mt-10">
            <Link prefetch={false} href="/preconstruction-3d">Pre-construction 3D</Link>
            <Link prefetch={false} href="/tallest-buildings">Tallest buildings</Link>
            <Link prefetch={false} href="/construction">All construction</Link>
            <Link prefetch={false} href="/areas">Neighbourhoods</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
