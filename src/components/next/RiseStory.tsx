'use client';
/** An invented tower goes from empty lot to balcony view as the page scrolls, with the four steps of buying beside it. */
import Link from 'next/link';
import { useEffect, useRef } from 'react';

const calmly = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const span = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
const ease = (x: number) => x * x * (3 - 2 * x);

export default function RiseStory() {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = box.current!; const st = root.querySelector<HTMLElement>('.stage')!, c = st.querySelector('canvas')!, g = c.getContext('2d')!;
    const calm = calmly(), arts = [...st.querySelectorAll<HTMLElement>('article')], bar = st.querySelector<HTMLElement>('.paid u')!, num = st.querySelector<HTMLElement>('.paid b')!, paid = st.querySelector<HTMLElement>('.paid')!;
    // Frames 0-99 cover the film; the b-frames fill in the last move so it never jumps
    const T: [number, string][] = [...Array(100)].map((_, i) => [i / 99, String(i).padStart(3, '0')] as [number, string]).concat([...Array(18)].map((_, i) => [(161 + 2 * i) / 198, 'b' + (161 + 2 * i)] as [number, string])).sort((a, b) => a[0] - b[0]);
    const N = T.length, im: (HTMLImageElement | undefined)[] = [];
    let at: number | null = null, drawn = -1, W = 0, H = 0, raf = 0, dead = false, on = false;
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); drawn = -1; };
    const take = async (n: number) => {
      const d = await (await fetch(`/next/rise-${n}.json`)).json();
      await Promise.all(T.map(async ([, k], i) => { if (!d[k] || dead) return; const p = new Image(); p.src = 'data:image/webp;base64,' + d[k]; try { await p.decode(); } catch { return; } im[i] = p; drawn = -1; }));
    };
    const load = async () => {
      try {
        await take(1);
        const net = (navigator as any).connection;                       // phones and slow links get fewer frames, blended
        if (dead || net?.saveData || /2g|3g/.test(net?.effectiveType || '')) return;
        await take(2); if (!dead && innerWidth > 860) await take(3);
      } catch { /* the still picture stays */ }
    };
    const put = (p: HTMLImageElement, a: number, t: number) => { const s = Math.max(W / p.width, H / p.height), w = p.width * s, h = p.height * s, f = W < 860 ? 0.665 - 0.165 * ease(span(t, 0.76, 0.92)) : 0.5; g.globalAlpha = a; g.drawImage(p, clamp(W / 2 - f * w, W - w, 0), (H - h) * 0.5, w, h); };
    const step = () => {
      if (!on || dead) return; raf = requestAnimationFrame(step);
      const b = root.getBoundingClientRect(), top = parseFloat(getComputedStyle(st).top) || 0, to = clamp((top - b.top) / (b.height - H));
      at = at === null || calm ? to : Math.abs(to - at) < 0.0002 ? to : at + (to - at) * 0.14; if (at === drawn) return;
      let a = 0; while (a < N - 2 && T[a + 1][0] <= at) a++; let z = a + 1; while (a > 0 && !im[a]) a--; while (z < N - 1 && !im[z]) z++;
      const A = im[a], Z = im[z];
      if (A) { put(A, 1, at); const mix = clamp((at - T[a][0]) / (T[z][0] - T[a][0])); if (Z && mix) put(Z, at === to ? +(mix > 0.5) : ease(span(mix, 0.25, 0.75)), at); c.style.opacity = '1'; }
      drawn = at; const t = at;
      for (const e of arts) { const p = +e.dataset.a!, q = +e.dataset.b!, v = Math.min(p ? span(t, p - 0.01, p + 0.017) : 1, 1 - span(t, q, q + 0.018)); e.style.opacity = String(v); e.style.visibility = v > 0.01 ? 'visible' : 'hidden'; }
      const p = 20 * span(t, 0.17, 0.22) + 10 * span(t, 0.44, 0.5) + 70 * span(t, 0.7, 0.79);
      num.textContent = Math.round(p) + '%'; bar.style.height = p + '%'; paid.style.opacity = String(span(t, 0.13, 0.17) * (1 - span(t, 0.82, 0.86))); st.style.setProperty('--v', String(1 - span(t, 0.82, 0.88)));
    };
    root.classList.add('live'); fit();
    const near = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { near.disconnect(); load(); } }, { rootMargin: '900px 0px' }); near.observe(root);
    const vis = new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) step(); }); vis.observe(root);
    addEventListener('resize', fit);
    return () => { dead = true; cancelAnimationFrame(raf); near.disconnect(); vis.disconnect(); removeEventListener('resize', fit); };
  }, []);
  return (
    <div className="n">
      <section className="rise" id="buying" ref={box} aria-labelledby="buying-h"><div className="stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="still" src="/next/rise-start.webp" alt="" loading="lazy" /><canvas aria-hidden="true" /><div className="veil" />
        <h2 className="sr" id="buying-h">How buying before completion works</h2>
        <div className="paid" aria-hidden="true"><b>0%</b><span>of the price paid</span><i><u /></i></div>
        <article data-a="0" data-b=".13"><h3>Every tower starts as an empty lot.</h3><p><b>Reserve.</b> A deposit holds a residence while the developer prepares contracts. In Florida an escrow agent keeps it, and you get it back if you ask in writing.</p></article>
        <article data-a=".17" data-b=".30"><h3>Sign, and the first deposit is due.</h3><p><b>Sign the contract.</b> You have 15 days to cancel after you sign and receive the developer’s documents. Deposits up to 10% of the price stay in escrow while the building goes up.</p></article>
        <article data-a=".34" data-b=".62"><h3>Pay as it rises.</h3><p>Further deposits often fall due at construction milestones. Each contract sets its own. At <Link href="/properties/tula-residences">Tula Residences</Link> the published plan is 20% at contract, 10% six months later, then nothing until closing.</p></article>
        <article data-a=".66" data-b=".83"><h3>Finished. Now you close.</h3><p><b>Close.</b> The balance, often through a mortgage, is paid at closing, once the building receives its certificate of occupancy.</p></article>
        <article className="end" data-a=".945" data-b="2"><h3>Then it’s your view.</h3><div className="row"><Link className="btn mint" href="/properties/tula-residences">See a real project</Link><Link className="btn clear" href="/florida-condo-buyer-rights">Your rights in Florida</Link></div></article>
        <small className="ill">Illustration. This tower is invented, not a real project.</small>
      </div></section>
      <p className="fine under">This is a general outline, not legal or financial advice. Deposit amounts, refund terms and timing differ between projects; read the contract with a Florida real estate attorney. Law: Florida Statutes 718.202 and 718.503 (2026), checked December 15, 2026. Tula’s plan as listed by duPont Registry Realty and Miami Residential, checked December 26, 2026.</p>
    </div>
  );
}
