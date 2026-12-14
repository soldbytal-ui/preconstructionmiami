import Link from 'next/link';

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

const Arrow = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;

// GPT redesign footer (styles in gpt.css, scoped by the .g wrapper)
export default function Footer() {
  return (
    <div className="g">
      <footer>
        <div className="wrap">
          <div className="footgrid">
            <div>
              <Link href="/" className="logo">
                <svg className="mark" viewBox="0 0 42 42" aria-hidden="true"><path d="m2 36 0-19 9-5v24zm13 0V7l10-5v34zm14 0V12l9 5v19Z" /></svg>
                <span>preconstruction<br />miami<span>.</span></span>
              </Link>
              <p>New condos and the buildings around them across South Florida.</p>
              <p>3250 NE 1st Ave Unit 305<br />Miami, FL 33137, United States</p>
              <Link href="/contact-us" className="textlink">Contact<Arrow /></Link>
            </div>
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
            </div>
            <div>
              <b>Resources</b>
              <Link href="/blog">Blog</Link>
              <Link href="/about">About</Link>
              <Link href="/contact-us">Contact</Link>
              <Link href="/account">Sign in</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <a href="https://www.youtube.com/@PreconstructionMiami" target="_blank" rel="noopener">YouTube channel</a>
            </div>
          </div>
          <div className="fine">
            © {new Date().getFullYear()} PreConstructionMiami.net · All rights reserved. <br />
            PreConstructionMiami.net is an informational platform, not a brokerage. Inquiries go to licensed local agents. Prices and project details are approximate and subject to change.
          </div>
        </div>
      </footer>
    </div>
  );
}
