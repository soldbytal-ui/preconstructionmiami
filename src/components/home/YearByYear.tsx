'use client';
/**
 * "Miami, year by year": scroll through the years and each tower rises in the year it is due. Towers stand north to
 * south in their real order and to one scale; heights and dates are the ones on their own pages.
 */
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

export type YearTower = { slug: string; name: string; year: number; h: number; w: number; imgH: number; x: number };

export default function YearByYear({ towers, now }: { towers: YearTower[]; /** this year, from the server: a page kept over New Year must match */ now: number }) {
  const years = useMemo(() => [...new Set(towers.map((t) => t.year))].sort(), [towers]);
  const track = useRef<HTMLElement>(null);
  const [i, setI] = useState(0), [near, setNear] = useState(false);
  useEffect(() => {
    const el = track.current!; let raf = 0;
    const read = () => { raf = 0; const r = el.getBoundingClientRect(), k = -r.top / (r.height - window.innerHeight); setI(Math.max(0, Math.min(years.length - 1, Math.floor(k * years.length)))); };
    const on = () => { raf ||= requestAnimationFrame(read); };
    const io = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '900px' });
    io.observe(el); on(); window.addEventListener('scroll', on, { passive: true });
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', on); };
  }, [years]);
  const year = years[i], fresh = towers.filter((t) => t.year === year).sort((a, b) => b.h - a.h), up = towers.filter((t) => t.year <= year).length;
  const go = (k: number) => { const r = track.current!.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top + ((k + 0.5) / years.length) * (r.height - window.innerHeight), behavior: 'smooth' }); };
  const max = Math.max(...towers.map((t) => t.h));
  return (
    <section className="yy" ref={track} style={{ height: `${100 + years.length * 55}vh` }} aria-labelledby="yy-h">
      <div className="yy-stage">
        <div className="yy-text">
          <h2 id="yy-h">The skyline, year by year</h2>
          <p className="yy-year" aria-live="polite">{year}</p>
          <p>{fresh.length} of these towers {year < now ? `${fresh.length === 1 ? 'was' : 'were'} due in ${year} and not finished yet` : `${fresh.length === 1 ? 'is' : 'are'} due in ${year}`}. The tallest: <Link href={`/properties/${fresh[0].slug}`}>{fresh[0].name}</Link>.</p>
        </div>
        <div className="yy-row" aria-hidden="true">
          {near && [...towers].sort((a, b) => b.h - a.h).map((t) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={t.slug} src={`/skyline/${t.slug}.webp`} alt="" className={t.year === year ? 'new' : t.year < year ? 'up' : ''} style={{ left: `${t.x * 100}%`, height: `${(t.imgH / max) * 100}%`, aspectRatio: `${t.w}/${t.imgH}` }} />
          ))}
        </div>
        <div className="yy-water" aria-hidden="true" />
        <div className="yy-years" role="group" aria-label="Year">{years.map((y, k) => <button key={y} type="button" aria-pressed={k === i} onClick={() => go(k)}>{y}</button>)}</div>
        <small>{up} of the {towers.length} tallest due by then. North on the left, south on the right, drawn to one scale. Our 3D illustrations; dates often move.</small>
      </div>
    </section>
  );
}
