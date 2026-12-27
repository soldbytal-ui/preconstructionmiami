import Link from 'next/link';
import type { YardTower } from './HeightsYard';
/** A firm's or an area's towers standing in one row at one scale, tallest first. Server component; needs a .n ancestor. */
export default function TowerRow({ towers }: { towers: YardTower[] }) {
  if (!towers.length) return null;
  const top = towers[0].h;
  return (
    <div className="lineup" tabIndex={0} role="region" aria-label="Towers drawn to one scale"><div>
      {towers.map((t) => { const s = t.h / t.imgH; return (
        <Link key={t.slug} href={`/properties/${t.slug}`} style={{ '--w': (t.w * s) / top } as React.CSSProperties}>
          <span><b>{t.about ? 'About ' : ''}{Math.round(t.h * 3.28084).toLocaleString('en-US')} ft</b>{t.name}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/skyline/${t.slug}.webp`} alt={`${t.name}, our 3D illustration`} loading="lazy" />
        </Link>); })}
    </div></div>
  );
}
