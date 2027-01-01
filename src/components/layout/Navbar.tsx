'use client';

// The header: a dark green strip that scrolls away, then a white bar that stays. On the home page it lies over the picture.
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AccountLink from '@/components/account/AccountLink';
import Logo from './Logo';

const NEIGHBORHOODS = [
  { name: 'Brickell', slug: 'brickell' },
  { name: 'Downtown Miami', slug: 'downtown-miami' },
  { name: 'Edgewater', slug: 'edgewater' },
  { name: 'Miami Beach', slug: 'miami-beach' },
  { name: 'South Beach', slug: 'south-beach' },
  { name: 'Sunny Isles Beach', slug: 'sunny-isles-beach' },
  { name: 'Coconut Grove', slug: 'coconut-grove' },
  { name: 'Coral Gables', slug: 'coral-gables' },
  { name: 'Surfside', slug: 'surfside' },
  { name: 'Bal Harbour', slug: 'bal-harbour' },
  { name: 'Bay Harbor Islands', slug: 'bay-harbor-islands' },
  { name: 'Key Biscayne', slug: 'key-biscayne' },
  { name: 'Midtown/Wynwood', slug: 'midtown-wynwood' },
  { name: 'Design District', slug: 'design-district' },
  { name: 'Aventura', slug: 'aventura' },
  { name: 'Hollywood', slug: 'hollywood' },
  { name: 'Fort Lauderdale', slug: 'fort-lauderdale' },
  { name: 'Hallandale Beach', slug: 'hallandale-beach' },
  { name: 'Pompano Beach', slug: 'pompano-beach' },
  { name: 'North Bay Village', slug: 'north-bay-village' },
  { name: 'North Miami Beach', slug: 'north-miami-beach' },
  { name: 'Palm Beach', slug: 'palm-beach' },
  { name: 'Boca Raton', slug: 'boca-raton' },
  { name: 'West Palm Beach', slug: 'west-palm-beach' },
];

const MAIN: [string, string][] = [['/new-condos', 'Properties'], ['/miami-3d', '3D Map'], ['/tallest-buildings', 'Tallest'], ['/compare', 'Compare']];
const REST: [string, string][] = [['/developers', 'Developers'], ['/news', 'News'], ['/blog', 'Blog'], ['/about', 'About']];
const MORE: [string, string][] = [['/new-condos/move-in-ready', 'Move-in ready'], ['/new-condos/boutique', 'Boutique buildings'], ['/buildings', 'Existing buildings'], ['/miami-condos-that-allow-airbnb', 'Condos that allow Airbnb'], ['/miami-condo-pipeline', 'Condo pipeline'], ['/construction', 'All construction'], ['/architects', 'Architects'], ['/florida-condo-buyer-rights', 'Buyer rights & deposits'], ['/closing-cost-calculator', 'Closing cost calculator'], ['/monthly-cost-calculator', 'Monthly cost & property tax']];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoods, setHoods] = useState(false);
  const pathname = usePathname() || '';
  const isActive = (href: string) => href === '/new-condos-' ? pathname.startsWith('/new-condos-') || pathname.startsWith('/areas') : pathname === href || pathname.startsWith(href + '/') || (href === '/new-condos' && pathname.startsWith('/properties/')) || (href === '/miami-3d' && pathname === '/preconstruction-3d');
  // On the 3D map the city comes first: other pages are fetched ahead once the header is pointed at or focused
  const [used, setUsed] = useState(false);
  const ahead = !used && (pathname === '/miami-3d' || pathname === '/preconstruction-3d') ? false : undefined;
  const item = ([href, label]: [string, string]) => <Link key={href} href={href} prefetch={ahead} aria-current={isActive(href) ? 'page' : undefined}>{label}</Link>;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); setHoods(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open && !hoods) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setHoods(false); } };
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('.mh')) setHoods(false); };
    window.addEventListener('keydown', onKey); window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); document.body.classList.remove('menu-open'); };
  }, [open, hoods]);

  return (
    <header className={`mh${pathname === '/' ? ' mh-over' : ''}${scrolled ? ' scrolled' : ''}${open || hoods ? ' is-solid' : ''}`} onPointerEnter={() => setUsed(true)} onFocusCapture={() => setUsed(true)}>
      <div className="mh-strip">
        <Link prefetch={ahead} href="/areas">Miami, Fort Lauderdale and Palm Beach</Link>
        <span><Link prefetch={ahead} href="/news">Development news</Link><AccountLink className="mh-sign" /></span>
      </div>
      <div className="mh-bar">
        <button type="button" className="mh-burger" aria-expanded={open} aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => { setHoods(false); setOpen(!open); }}><span /><span /></button>
        <Link prefetch={ahead} href="/" className="mh-logo" aria-label="PreConstructionMiami home"><Logo /></Link>
        <nav className="mh-nav" aria-label="Main">
          {MAIN.map(item)}
          <button type="button" aria-expanded={hoods} aria-current={isActive('/new-condos-') ? 'page' : undefined} onClick={() => { setOpen(false); setHoods(!hoods); }}>
            Neighborhoods<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          {REST.map(item)}
        </nav>
        <Link prefetch={ahead} href="/contact-us" className="mh-contact">Contact Us</Link>
      </div>
      {hoods && (
        <div className="mh-panel">
          <Link href="/areas">All neighborhoods</Link>
          <div>{NEIGHBORHOODS.map((n) => <Link key={n.slug} href={`/new-condos-${n.slug}`}>{n.name}</Link>)}</div>
        </div>
      )}
      {open && (
        <nav className="mh-menu" aria-label="Full menu">
          <div><h2>Find a home</h2>{MAIN.map(item)}{MORE.slice(0, 4).map(item)}</div>
          <div><h2>Know more</h2>{REST.map(item)}{MORE.slice(4).map(item)}</div>
          <div className="wide"><h2>Neighborhoods</h2><div>{NEIGHBORHOODS.map((n) => <Link key={n.slug} href={`/new-condos-${n.slug}`}>{n.name}</Link>)}</div></div>
        </nav>
      )}
    </header>
  );
}
