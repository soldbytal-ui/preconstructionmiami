import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist. Browse our pre-construction condo listings in Miami.',
  // Replaces the layout's index/follow so the page carries one consistent robots rule
  robots: { index: false, follow: true },
};

const PLACES: [string, string][] = [
  ['/new-condos', 'All new condos'],
  ['/miami-3d', 'Miami 3D map'],
  ['/areas', 'Neighborhoods'],
  ['/buildings', 'Existing condo buildings'],
  ['/developers', 'Developers'],
  ['/tallest-buildings', 'Tallest buildings'],
  ['/blog', 'Buyer guides'],
  ['/contact-us', 'Contact us'],
];

// Biscayne layout: crumb / intro / one block of links to the main sections
export default function NotFound() {
  return (
    <div className="g page pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Page not found</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Error 404</div>
            <h1>This page isn&apos;t here</h1>
            <p>The link may be old, or the listing may have been renamed. Every current project is on the list and on the map.</p>
          </div>
        </header>
        <section className="gblock" id="start">
          <div className="sectitle"><div><h2>Where to go next</h2></div></div>
          <div className="chips">
            {PLACES.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </div>
        </section>
      </div>
    </div>
  );
}
