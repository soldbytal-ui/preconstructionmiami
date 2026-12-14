'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AccountLink from '@/components/account/AccountLink';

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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoodOpen, setHoodOpen] = useState(false);
  const hoodTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setHoodOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-300 ${
        'glass-panel !border-x-0 !border-t-0'
      }`}
    >
      <div className="container-main h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1.5">
          {/* Three-slab mark: towers of different heights, as on the skyline comparison */}
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-sea" aria-hidden="true"><path fill="currentColor" d="M3 9h5v12H3zM9.5 4h5v17h-5zM16 12h5v9h-5z"/></svg>
          <span className="font-display font-bold text-[15px] leading-[1.05] tracking-[-0.03em] text-text-primary whitespace-nowrap">preconstruction<br />miami<span className="text-sea">.</span></span>
        </Link>

        <div className="hidden min-[1140px]:flex items-center gap-0.5 whitespace-nowrap">
          <Link href="/new-condos" className="btn-ghost text-sm">Properties</Link>
          <Link href="/miami-3d" className="btn-ghost text-sm">Miami 3D</Link>
          <Link href="/preconstruction-3d" className="btn-ghost text-sm">Precon 3D</Link>
          <Link href="/tallest-buildings" className="btn-ghost text-sm">Tallest</Link>
          <div
            className="relative flex items-center"
            onMouseEnter={() => { if (hoodTimeoutRef.current) clearTimeout(hoodTimeoutRef.current); setHoodOpen(true); }}
            onMouseLeave={() => { hoodTimeoutRef.current = setTimeout(() => setHoodOpen(false), 150); }}
          >
            <button className="btn-ghost text-sm inline-flex items-center gap-1" aria-expanded={hoodOpen} aria-haspopup="true">
              Neighborhoods
              <svg className={`w-3.5 h-3.5 transition-transform ${hoodOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {hoodOpen && (
              <div className="absolute top-full left-0 pt-0 -mt-1">
                {/* Invisible bridge to prevent gap */}
                <div className="h-3" />
                <div className="glass-panel rounded-xl py-3 min-w-[420px] grid grid-cols-2 gap-0">
                  {NEIGHBORHOODS.map((n) => (
                    <Link key={n.slug} href={`/new-condos-${n.slug}`} className="block px-4 py-2 text-sm text-text-muted hover:text-accent-green hover:bg-surface2 transition-colors">
                      {n.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/developers" className="btn-ghost text-sm">Developers</Link>
          <Link href="/blog" className="btn-ghost text-sm">Blog</Link>
          <Link href="/about" className="btn-ghost text-sm">About</Link>
          <AccountLink className="btn-ghost text-sm" />
          <Link href="/contact-us" className="btn-primary text-sm !py-2 !px-4 !min-h-[38px] ml-2">Contact Us <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></Link>
        </div>

        <button className="min-[1140px]:hidden text-text-primary" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="min-[1140px]:hidden bg-bg border-y border-border max-h-[calc(100vh-56px)] overflow-y-auto">
          <div className="container-main py-4 space-y-1">
            <Link href="/new-condos" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Properties</Link>
            <Link href="/miami-3d" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Miami 3D</Link>
            <Link href="/preconstruction-3d" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Pre-construction 3D</Link>
            <Link href="/tallest-buildings" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Tallest buildings</Link>
            <Link href="/miami-condos-that-allow-airbnb" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Condos that allow Airbnb</Link>
            <Link href="/developers" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Developers</Link>
            <Link href="/blog" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Blog</Link>
            <Link href="/about" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">About</Link>
            <AccountLink className="block w-full text-left py-2.5 text-text-muted hover:text-accent-green transition-colors" />
            <div className="pt-2 border-t border-border mt-2">
              <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Neighborhoods</p>
              <div className="grid grid-cols-2 gap-1">
                {NEIGHBORHOODS.slice(0, 12).map((n) => (
                  <Link key={n.slug} href={`/new-condos-${n.slug}`} className="text-sm text-text-muted hover:text-accent-green py-1.5 transition-colors">{n.name}</Link>
                ))}
              </div>
            </div>
            <Link href="/contact-us" className="btn-primary w-full text-sm mt-4">Contact Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
