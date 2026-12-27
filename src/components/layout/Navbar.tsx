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
  const isActive = (href: string) => href === '/new-condos-' ? !!pathname?.startsWith('/new-condos-') || !!pathname?.startsWith('/areas') : pathname === href || !!pathname?.startsWith(href + '/') || (href === '/new-condos' && !!pathname?.startsWith('/properties/'));
  // GPT redesign: ink links, the current section in sea with an underline
  const navCls = (href: string) => `relative py-2 text-[15px] font-[590] tracking-[-0.02em] transition-colors ${isActive(href) ? 'text-accent-green after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-accent-green' : 'text-text-primary hover:text-accent-green'}`;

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
      className={`fixed top-0 left-0 right-0 z-50 h-14 min-[1140px]:h-[70px] transition-all duration-300 ${
        'bg-white border-b border-[#12373418]'
      }`}
    >
      <div className="container-main h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="PreConstructionMiami home">
          {/* Biscayne mark: sun over three towers on the water */}
          <svg viewBox="0 0 48 46" fill="none" className="w-[37px] h-[37px] min-[1140px]:w-[44px] min-[1140px]:h-[44px] text-ink" aria-hidden="true">
            <path fill="#ff7955" d="M5 27a19 19 0 0 1 38 0Z" />
            <path fill="#ffb77f" d="M7 18h34l1.45 3H5.55zM5 24h38v3H5z" />
            <path fill="currentColor" stroke="#fff" strokeWidth="1.75" d="M4 34V22l9-4v14h2V12l6-3v22h2V4l8-3v30h2V15l7 3v14l4 1v3H4Z" />
            <path d="M2 34q9-4 21 0t23 0M5 39q7-3 18 0t20 0" stroke="#007f82" fill="none" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <span className="font-display font-extrabold text-[15px] min-[1140px]:text-[17px] leading-[0.99] tracking-[-0.055em] text-text-primary whitespace-nowrap"><span className="font-[680]">preconstruction</span><br />miami<span className="text-flame">.</span></span>
        </Link>

        <div className="hidden min-[1140px]:flex flex-1 items-center gap-3 min-[1280px]:gap-5 whitespace-nowrap pl-5 justify-end">
          <Link href="/new-condos" className={navCls("/new-condos")} aria-current={isActive("/new-condos") ? 'page' : undefined}>Properties</Link>
          <Link href="/miami-3d" className={navCls(isActive("/preconstruction-3d") ? "/preconstruction-3d" : "/miami-3d")} aria-current={isActive("/miami-3d") ? 'page' : undefined}>3D Map</Link>
          <Link href="/tallest-buildings" className={navCls("/tallest-buildings")} aria-current={isActive("/tallest-buildings") ? 'page' : undefined}>Tallest</Link>
          <Link href="/compare" className={navCls("/compare")} aria-current={isActive("/compare") ? 'page' : undefined}>Compare</Link>
          <div
            className="relative flex items-center"
            onMouseEnter={() => { if (hoodTimeoutRef.current) clearTimeout(hoodTimeoutRef.current); setHoodOpen(true); }}
            onMouseLeave={() => { hoodTimeoutRef.current = setTimeout(() => setHoodOpen(false), 150); }}
          >
            <button className={`${navCls('/new-condos-')} inline-flex items-center gap-1`} aria-expanded={hoodOpen} aria-haspopup="true">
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
          <Link href="/developers" className={navCls("/developers")} aria-current={isActive("/developers") ? 'page' : undefined}>Developers</Link>
          <Link href="/news" className={navCls("/news")} aria-current={isActive("/news") ? 'page' : undefined}>News</Link>
          <Link href="/blog" className={navCls("/blog")} aria-current={isActive("/blog") ? 'page' : undefined}>Blog</Link>
          <Link href="/about" className={navCls("/about")} aria-current={isActive("/about") ? 'page' : undefined}>About</Link>
          <span className="ml-auto" /><AccountLink className="text-[15px] font-medium text-text-primary hover:text-accent-green px-1 ml-1" />
          <Link href="/contact-us" className="inline-flex items-center justify-center rounded-full bg-flame hover:bg-[#a52c1b] text-white hover:text-white font-semibold text-[15px] min-h-[44px] px-4 ml-0 transition-colors">Contact Us</Link>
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
            <Link href="/miami-3d" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">3D Map</Link>
            <Link href="/tallest-buildings" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Tallest buildings</Link>
            <Link href="/compare" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Compare condos</Link>
            <Link href="/miami-condos-that-allow-airbnb" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Condos that allow Airbnb</Link>
            <Link href="/developers" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors">Developers</Link>
            <Link href="/news" className="block py-2.5 text-text-primary hover:text-accent-green transition-colors" aria-current={isActive("/news") ? 'page' : undefined}>News</Link>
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
            <Link href="/contact-us" className="flex items-center justify-center w-full rounded-full bg-flame hover:bg-[#a52c1b] text-white font-semibold text-sm min-h-[44px] mt-4">Contact Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
