'use client';
/** Tula Residences: every home on the published plans, by corner and floor. Pattern for other projects once their plans are in hand. */
import { useEffect, useRef, useState } from 'react';
type Home = { n: string; c: string; q: number; at: number; lo: [string, number, number, number, number]; hi: [string, number, number, number, number] };
// [type, inside, terrace, total, plan] for floors 7 to 16, then 17 to 19
const H: Home[] = [
  { n: '01', c: 'South-west', q: 2, at: 1, lo: ['Two bedrooms and a den', 1801, 460, 2350, 2], hi: ['Two bedrooms and a den', 1850, 505, 2355, 3] },
  { n: '02', c: 'North-west', q: 1, at: 28, lo: ['Three bedrooms', 2345, 575, 2920, 4], hi: ['Three bedrooms', 2340, 595, 2935, 5] },
  { n: '03', c: 'North-east', q: 0, at: 19, lo: ['Two bedrooms', 1770, 485, 2255, 6], hi: ['Two bedrooms', 1720, 540, 2260, 7] },
  { n: '04', c: 'South-east', q: 3, at: 10, lo: ['Two bedrooms', 1590, 530, 2120, 8], hi: ['Two bedrooms', 1670, 620, 2290, 9] },
];
const FL = [7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19], N = 36, mod = (x: number) => ((x % N) + N) % N;
export default function TulaPicker() {
  const [home, setHome] = useState(0), [fl, setFl] = useState(6);
  const turn = useRef<HTMLDivElement>(null), img = useRef<HTMLImageElement>(null), poly = useRef<SVGPolygonElement>(null);
  const S = useRef({ at: 1, id: 0, map: null as any, pics: [] as HTMLImageElement[], home: 0, fl: 6 });
  S.current.home = home; S.current.fl = fl;
  const draw = () => {
    const s = S.current, i = mod(Math.round(s.at)), h = H[s.home], p = s.pics[i]; if (p?.complete && p.naturalWidth && img.current) img.current.src = p.src;
    let d = Math.abs(i - h.at); d = Math.min(d, N - d);
    if (!poly.current) return;
    if (s.map && d <= 3) { const f = FL[s.fl], r = (f > 13 ? f - 1 : f) - 7, A = s.map[i].f[r], B = s.map[i].f[r + 1], q: number[] = []; for (let k = h.q * 20 - 4; k <= h.q * 20 + 16; k++) q.push((k + 80) % 80); poly.current.setAttribute('points', [...q.map((k) => A[k]), ...[...q].reverse().map((k) => B[k])].map((v) => v.join()).join(' ')); poly.current.style.opacity = '1'; }
    else poly.current.style.opacity = '0';
  };
  useEffect(() => { draw(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [home, fl]);
  useEffect(() => {
    const s = S.current; let dead = false;
    const io = new IntersectionObserver((l) => { if (!l.some((e) => e.isIntersecting)) return; io.disconnect(); fetch('/next/tula-turn.json').then((r) => r.json()).then((d) => { if (dead) return; s.map = d.map; d.pics.forEach((b: string, i: number) => { const p = new Image(); p.onload = () => { if (i === mod(Math.round(s.at))) draw(); }; p.src = 'data:image/webp;base64,' + b; s.pics[i] = p; }); draw(); }).catch(() => {}); }, { rootMargin: '900px 0px' });
    io.observe(turn.current!); return () => { dead = true; io.disconnect(); }; /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, []);
  const choose = (i: number) => {
    setHome(i); const s = S.current; s.home = i; const id = ++s.id; let d = H[i].at - mod(s.at); if (d > N / 2) d -= N; if (d < -N / 2) d += N; const to = Math.round(s.at) + d;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { s.at = to; draw(); return; }
    const go = () => { if (id !== s.id) return; const e = to - s.at; if (Math.abs(e) < 0.4) { s.at = to; draw(); return; } s.at += Math.sign(e) * Math.min(Math.max(0.16, Math.abs(e) * 0.09), 0.62); draw(); requestAnimationFrame(go); }; go();
  };
  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = turn.current!, x = e.clientX, s = S.current, a = s.at; s.id++; el.setPointerCapture(e.pointerId);
    el.onpointermove = (m) => { s.at = a - (m.clientX - x) / 16; draw(); };
    el.onpointerup = el.onpointercancel = () => { el.onpointermove = null; s.at = Math.round(s.at); const k = mod(s.at), n = H.map((h, i) => { const d = Math.abs(h.at - k); return [Math.min(d, N - d), i]; }).sort((p, q) => p[0] - q[0])[0]; if (n[0] <= 3) setHome(n[1]); draw(); };
  };
  const h = H[home], f = FL[fl], s = f < 17 ? h.lo : h.hi;
  return (
    <section className="pick" id="plans">
      <div className="turn" ref={turn} onPointerDown={down}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={img} src="/next/tula-turn.webp" alt="Our 3D illustration of Tula Residences from the chosen corner" draggable={false} /><svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon ref={poly} /></svg><small>Drag to turn. Our 3D illustration, from published plans.</small></div>
      <div className="side"><h2>Pick your corner.</h2><p className="lead">Four homes on each floor, and every one is a corner.</p>
        <div className="corners" role="group" aria-label="Corner">{H.map((x, i) => <button key={x.n} type="button" aria-pressed={i === home} onClick={() => choose(i)}>{x.c}</button>)}</div>
        <label className="flo"><span>Floor</span><b>{f}</b><input type="range" min={0} max={FL.length - 1} value={fl} aria-valuetext={`Floor ${f}`} onChange={(e) => setFl(+e.target.value)} /></label>
        <div className="plan" aria-live="polite"><h3>Residence {f}{h.n}. {s[0]}</h3><p className="specs">{s[1].toLocaleString('en-US')} sq ft inside, {s[2]} sq ft of terrace, {s[3].toLocaleString('en-US')} in total as published. Faces {h.c.toLowerCase().replace('-', ' and ')}.</p></div></div>
      <figure className="sheet">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/next/tula-plan-${s[4]}.webp`} alt={`Published floor plan of residence line ${h.n}`} loading="lazy" /><figcaption className="fine">Developer’s plan, dimensions approximate. We skip floor 13 because 54 homes only add up without it. Checked December 26, 2026.</figcaption></figure>
    </section>
  );
}
