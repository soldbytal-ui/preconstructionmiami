import Link from 'next/link';
import Logo from './Logo';
import LateImg from './LateImg';
import ZekalFooterSignature from '@/components/zekal/ZekalFooterSignature';

export const MIAMI_DADE = [
  { name: 'Brickell', slug: 'brickell' },
  { name: 'Downtown Miami', slug: 'downtown-miami' },
  { name: 'Edgewater', slug: 'edgewater' },
  { name: 'Miami Beach', slug: 'miami-beach' },
  { name: 'South Beach', slug: 'south-beach' },
  { name: 'Coconut Grove', slug: 'coconut-grove' },
  { name: 'Coral Gables', slug: 'coral-gables' },
  { name: 'Sunny Isles Beach', slug: 'sunny-isles-beach' },
  { name: 'Surfside', slug: 'surfside' },
  { name: 'Bal Harbour', slug: 'bal-harbour' },
  { name: 'Bay Harbor Islands', slug: 'bay-harbor-islands' },
  { name: 'Key Biscayne', slug: 'key-biscayne' },
  { name: 'Midtown/Wynwood', slug: 'midtown-wynwood' },
  { name: 'Design District', slug: 'design-district' },
  { name: 'Aventura', slug: 'aventura' },
  { name: 'North Bay Village', slug: 'north-bay-village' },
  { name: 'North Miami Beach', slug: 'north-miami-beach' },
];

export const BROWARD_PALM = [
  { name: 'Fort Lauderdale', slug: 'fort-lauderdale' },
  { name: 'Hollywood', slug: 'hollywood' },
  { name: 'Hallandale Beach', slug: 'hallandale-beach' },
  { name: 'Pompano Beach', slug: 'pompano-beach' },
  { name: 'Palm Beach', slug: 'palm-beach' },
  { name: 'Boca Raton', slug: 'boca-raton' },
  { name: 'West Palm Beach', slug: 'west-palm-beach' },
];

/** The footer: three colored blocks, then every link on cream. */
export default function Footer() {
  return (
    <footer className="mf">
      <div className="mf-blocks">
        <section className="mf-door">
          <LateImg src="/home/brickell.webp" srcSet="/home/brickell-800.webp 800w, /home/brickell.webp 1600w" sizes="(max-width: 900px) 100vw, 58vw" width={1600} height={900} alt="" />
          <div>
            <p className="mf-title">See it before it’s built</p>
            <p>New condos and the buildings around them across South Florida.</p>
            <div><Link className="btn light" href="/miami-3d">Open Miami 3D</Link><Link className="btn ghost" href="/new-condos">New condos</Link></div>
          </div>
        </section>
        <section className="mf-call">
          <Link href="/" className="mh-logo"><Logo /></Link>
          <div><p className="mf-title">Ask for a price list</p><p>Tell us which towers you like. A licensed local agent replies.</p><Link href="/contact-us" className="btn">Contact</Link></div>
        </section>
        <section className="mf-visit">
          <p className="mf-title">3250 NE 1st Ave</p>
          <p>Unit 305<br />Miami, FL 33137, United States</p>
        </section>
      </div>
      <div className="mf-lists">
        <div>
          <b>Miami-Dade</b>
          {MIAMI_DADE.map((n) => <Link key={n.slug} href={`/new-condos-${n.slug}`}>{n.name}</Link>)}
        </div>
        <div>
          <b>Broward &amp; Palm Beach</b>
          {BROWARD_PALM.map((n) => <Link key={n.slug} href={`/new-condos-${n.slug}`}>{n.name}</Link>)}
          <b>Quick filters</b>
          <Link href="/new-condos?category=ULTRA_LUXURY">Ultra luxury</Link>
          <Link href="/new-condos?stage=planned">Planned</Link>
          <Link href="/new-condos?stage=building">Being built</Link>
          <Link href="/new-condos?sort=price_asc">Lowest price</Link>
        </div>
        <div>
          <b>Explore</b>
          <Link href="/new-condos">New condos</Link>
          <Link href="/compare">Compare condos</Link>
          <Link href="/miami-3d">Miami 3D</Link>
          <Link href="/preconstruction-3d">Precon 3D</Link>
          <Link href="/tallest-buildings">Tallest</Link>
          <Link href="/areas">Neighborhoods</Link>
          <Link href="/buildings">Existing buildings</Link>
          <Link href="/buildings/search">Building search</Link>
          <Link href="/miami-condos-that-allow-airbnb">Condos that allow Airbnb</Link>
          <Link href="/miami-condo-pipeline">Condo pipeline</Link>
          <Link href="/construction">All construction</Link>
          <Link href="/architects">Architects</Link>
          <Link href="/developers">Developers</Link>
          <Link href="/florida-condo-safety-law">Condo safety law</Link>
          <Link href="/condo-reserve-studies">Condo reserve studies</Link>
          <Link href="/florida-condo-buyer-rights">Buyer rights &amp; deposits</Link>
          <Link href="/miami-condo-deposit-schedules">Deposit schedules</Link>
          <Link href="/closing-cost-calculator">Closing cost calculator</Link>
          <Link href="/monthly-cost-calculator">Monthly cost &amp; property tax</Link>
        </div>
        <div>
          <b>Resources</b>
          <Link href="/news">Development news</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact-us">Contact</Link>
          <Link href="/account">Sign in</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <a href="https://www.youtube.com/@PreconstructionMiami" target="_blank" rel="noopener">YouTube channel</a>
        </div>
      </div>
      <div className="mf-end">
        <p>
          © {new Date().getFullYear()} PreConstructionMiami.net · All rights reserved. <br />
          PreConstructionMiami.net is an informational platform, not a brokerage. Inquiries go to licensed local agents. Prices and project details are approximate and subject to change.
        </p>
        <p>Photo: <a href="https://commons.wikimedia.org/wiki/User:Rhododendrites" rel="noopener nofollow">Rhododendrites</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener nofollow">CC BY-SA 4.0</a>, cropped</p>
        <ZekalFooterSignature role="built" clientDomain="preconstructionmiami.net" theme="light" />
      </div>
    </footer>
  );
}
