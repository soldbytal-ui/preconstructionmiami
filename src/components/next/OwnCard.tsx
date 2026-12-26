'use client';
/** Our own card, always second in a page of results. The film plays only while it is on screen. */
import Link from 'next/link';
import { useEffect, useRef } from 'react';
export default function OwnCard() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = box.current!; if (matchMedia('(prefers-reduced-motion:reduce)').matches || (navigator as any).connection?.saveData) return;
    const io = new IntersectionObserver((l) => {
      const e = l[l.length - 1]; let v = o.querySelector('video');
      if (e.isIntersecting && !v) { v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.src = '/next/card.mp4'; o.querySelector('img')!.after(v); }
      if (v) { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }
    }, { threshold: 0.4 });
    io.observe(o); return () => io.disconnect();
  }, []);
  return (
    <div className="n own"><div className="ours" ref={box}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/next/card.webp" alt="" loading="lazy" />
      <h3>Buying before it’s built?</h3><p>See what you pay, when, and what Florida law protects.</p>
      <Link className="btn mint" href="/#buying">Watch it rise</Link><small>PreConstructionMiami. Illustration, not a real project.</small>
    </div></div>
  );
}
