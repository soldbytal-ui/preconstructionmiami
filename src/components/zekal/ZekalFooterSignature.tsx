'use client';
/**
 * ZekalFooterSignature: a small "signed by the studio" mark for client footers.
 * A rotating point-cloud brain (geometry from the approved zekal.ai signature, /site/assets/v14/signature.js)
 * whose particles regroup into the Zekal Z every cycle, then dissolve back. Canvas 2D, no dependencies.
 * Starts only when near the viewport; pauses offscreen, in hidden tabs and on request; static logo for reduced motion.
 */
import { useEffect, useRef, useState } from 'react';
import s from './ZekalFooterSignature.module.css';

const Z_PATHS = [
  'M2 10.3 7.5 3Q8.3 2 9.8 2H35q1.9 0 .7 1.6L29 12H2.9q-2 0-.9-1.7Z',
  'M24 2h11q1.9 0 .7 1.6L13.9 31.4 2.3 34.5 23.1 8Q26.2 4 24 2Z',
  'M9 26h26.1q2 0 .9 1.7L30.5 35q-.8 1-2.3 1H3q-1.9 0-.7-1.5Z',
];
const Z_FILLS = ['#357fff', '#1047dc', '#1d5dff'];

export function ZekalMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 38 38" aria-hidden="true">
      {Z_PATHS.map((d, i) => <path key={i} fill={Z_FILLS[i]} d={d} />)}
    </svg>
  );
}

type Props = {
  /** 'built' | 'powered' | 'both': say only what is true for this client. */
  role?: 'built' | 'powered' | 'both';
  /** Client domain, used as utm_source. */
  clientDomain: string;
  theme?: 'dark' | 'light';
  className?: string;
};

const LABEL = { built: 'Built by', powered: 'Powered by', both: 'Built & powered by' };

export default function ZekalFooterSignature({ role = 'built', clientDomain, theme = 'dark', className }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const ctl = useRef<{ update: () => void; hover: (on: boolean) => void } | null>(null);

  const href = `https://zekal.ai/?utm_source=${encodeURIComponent(clientDomain)}&utm_medium=referral&utm_campaign=client_footer&utm_content=signature`;

  useEffect(() => {
    const el = root.current, canvas = canvasRef.current;
    if (!el || !canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return; // static logo only
    let near = false, visible = false, started = false;
    let engine: ReturnType<typeof createEngine> | null = null;
    const update = () => {
      const run = visible && !document.hidden && !pausedRef.current && !reduced.matches;
      if (near && !started) { engine = createEngine(canvas, theme); started = true; setDrawn(true); }
      engine?.run(run);
    };
    const hover = (on: boolean) => engine?.hover(on);
    ctl.current = { update, hover };
    const ioNear = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near = true; update(); ioNear.disconnect(); } }, { rootMargin: '400px 0px' });
    const ioVis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); });
    ioNear.observe(el); ioVis.observe(el);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    return () => { ioNear.disconnect(); ioVis.disconnect(); document.removeEventListener('visibilitychange', update); reduced.removeEventListener('change', update); engine?.destroy(); };
  }, [theme]);

  const toggle = () => { pausedRef.current = !pausedRef.current; setPaused(pausedRef.current); ctl.current?.update(); };

  return (
    <div
      ref={root}
      className={[s.sig, theme === 'light' ? s.light : '', drawn ? s.drawn : '', className || ''].join(' ')}
      onPointerEnter={(e) => e.pointerType === 'mouse' && ctl.current?.hover(true)}
      onPointerLeave={() => ctl.current?.hover(false)}
    >
      <a className={s.link} href={href} target="_blank" rel="noopener nofollow" aria-label={`${LABEL[role]} Zekal. Discover what Zekal can build for you. Opens zekal.ai in a new tab.`}
        onFocus={() => ctl.current?.hover(true)} onBlur={() => ctl.current?.hover(false)}>
        <span className={s.art} aria-hidden="true">
          <ZekalMark className={s.static} />
          <canvas ref={canvasRef} />
        </span>
        <span className={s.text}>
          <span className={s.label}>{LABEL[role]}</span>
          <span className={s.word}><ZekalMark />Zekal</span>
          <span className={s.msg}>Discover what Zekal can build for you.</span>
        </span>
      </a>
      <button type="button" className={s.pause} onClick={toggle} aria-pressed={paused} aria-label={paused ? 'Play Zekal animation' : 'Pause Zekal animation'} />
    </div>
  );
}

/* ---------------- engine ---------------- */

type P = { x: number; y: number; z: number; px: number; py: number; tone: number; r: number; power: number; tx: number; ty: number; tz: number; ph: number };

function createEngine(canvas: HTMLCanvasElement, theme: 'dark' | 'light') {
  const ctx = canvas.getContext('2d')!;
  const { sin, cos, sqrt, abs, min, max, PI } = Math, tau = PI * 2;
  let seed = 73519;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const clamp = (v: number) => min(1, max(0, v));
  const ease = (v: number) => (v < .5 ? 4 * v * v * v : 1 - (-2 * v + 2) ** 3 / 2);
  const dark = theme === 'dark';
  const C = dark
    ? { tones: ['', '#7fb2ffb0', '#3f86ffe6', '#eaf4ff'], line: '#4a8dff', edge: '#6ea4ff', glow: '70,140,255', spark: '#ffffff', core: '#2f7bff' }
    : { tones: ['', '#6aa6ffcc', '#2571fff2', '#0b3fe0'], line: '#2d72ff', edge: '#125bf4', glow: '29,122,255', spark: '#f0fcff', core: '#145bfa' };

  // --- brain geometry: same cortical outline and folds as the zekal.ai signature, thinned for a 60-75px mark
  const shellPath = 'M5 -117 C4 -137 20 -156 44 -150 C64 -157 87 -146 97 -132 Q126 -132 135 -110 Q160 -103 162 -85 C182 -77 191 -53 187 -42 Q205 -26 199 -2 Q211 24 195 40 Q195 65 176 76 C172 99 155 110 138 110 Q120 130 98 124 Q74 140 53 124 C24 126 6 104 6 82 Q8 60 5 43 Q9 17 5 -8 Q8 -35 5 -59 Q7 -91 5 -117Z';
  const curvePath = 'M44 -150 Q56 -144 57 -132 M97 -132 Q78 -132 75 -112 C72 -95 46 -98 48 -114 Q49 -125 37 -123 Q23 -122 26 -104 M6 -94 C37 -88 25 -67 52 -73 Q70 -77 76 -63 C84 -41 116 -62 102 -79 Q92 -91 101 -104 Q117 -118 135 -110 M6 -50 Q16 -55 24 -48 Q45 -27 54 -48 M31 -44 C48 -11 65 -34 80 -30 Q92 -26 92 -15 M187 -42 Q165 -55 155 -40 C142 -17 129 -42 118 -25 C111 -14 107 -1 88 1 Q60 3 65 21 M6 -8 C17 -9 25 -26 39 -12 C47 -1 41 15 25 24 Q15 31 16 46 M195 40 C176 52 157 24 135 43 Q123 54 136 68 Q145 76 155 67 M40 103 Q21 87 34 68 Q54 42 44 33';
  const off = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const pen = off(240, 320).getContext('2d', { willReadFrequently: true })!;
  pen.translate(5, 165);
  const outline = new Path2D(shellPath), folds = new Path2D(curvePath);
  pen.fillStyle = 'white'; pen.fill(outline);
  const inside = pen.getImageData(0, 0, 240, 320).data;
  pen.strokeStyle = 'black'; pen.lineWidth = 2; pen.stroke(outline); pen.stroke(folds);
  const mask = pen.getImageData(0, 0, 240, 320).data, dist = new Float32Array(240 * 320);
  for (let i = 0; i < dist.length; i++) dist[i] = mask[i * 4] > 112 ? 55 : 0;
  for (let i = 241; i < dist.length - 241; i++) dist[i] = min(dist[i], dist[i - 1] + 1, dist[i - 240] + 1, dist[i - 239] + 1.414, dist[i - 241] + 1.414);
  for (let i = dist.length - 242; i > 240; i--) dist[i] = min(dist[i], dist[i + 1] + 1, dist[i + 240] + 1, dist[i + 239] + 1.414, dist[i + 241] + 1.414);

  const particles: P[] = [], paths: { track: P[]; edge: boolean }[] = [], joins: [P, P][] = [], lights: P[] = [];
  const mk = (x: number, y: number, z: number): P => ({ x, y, z, px: 0, py: 0, tone: 0, r: 0, power: 0, tx: 0, ty: 0, tz: 0, ph: rand() * tau });
  for (const dir of [-1, 1]) {
    const project = (u: number, v: number, d = 0) => {
      const h = sqrt(clamp(1 - ((u - 56) / 155) ** 2 - ((v + 6) / 158) ** 2));
      const z = 111 * h * (1 - .38 * Math.exp(-u / 20)) + 20 * sin(min(1, d / 15) * 1.57) - 47;
      return mk((u + sin(v * .09 + .05 * u) * 1.8) * dir, v + cos(u * .089 + v * .033) * 1.6, z);
    };
    const sample = (curve: string, edge: boolean) => {
      const seq = curve.match(/[MQCL]|-?\d+(?:\.\d+)?/g)!; let i = 0, last: number[] = [0, 0], track: P[] = [];
      while (i < seq.length) {
        const cmd = seq[i++], p: number[][] = cmd === 'M' ? [] : [last];
        const count = cmd === 'C' ? 3 : cmd === 'Q' ? 2 : 1;
        if (cmd === 'M') { track = []; paths.push({ track, edge }); }
        for (let j = 0; j < count; j++) p.push([+seq[i++], +seq[i++]]);
        last = p[p.length - 1];
        const n = cmd === 'M' ? 1 : count * 2;
        for (let j = 1; j <= n; j++) {
          const r = j / n; let a = p.slice();
          while (a.length > 1) a = a.slice(1).map(([x, y], l) => [a[l][0] * (1 - r) + x * r, a[l][1] * (1 - r) + y * r]);
          track.push(project(a[0][0], a[0][1]));
        }
      }
    };
    sample(shellPath, true); sample(curvePath, false);
    const web: P[] = [];
    for (let i = 0; i < 1500; i++) {
      const x = rand() * 207, y = rand() * 294 - 155, k = (Math.floor(y) + 165) * 240 + Math.floor(x) + 5;
      if (inside[4 * k + 3] < 160) continue;
      const d = dist[k], p = project(x, y, d);
      p.tone = d < 2 ? 3 : d < 7 ? 3 : rand() > .55 ? 2 : 1;
      p.r = rand() * 2.2 + 2.6;
      if (rand() < .13) { p.z = -p.z - 27; p.tone = 1; }
      if (rand() < .09) {
        for (const q of web) if ((p.x - q.x) ** 2 + (p.y - q.y) ** 2 + .37 * (p.z - q.z) ** 2 < 1500) joins.push([p, q]);
        web.push(p); if (rand() < .12) lights.push(p);
      }
      particles.push(p);
    }
  }

  // --- Z targets: points inside the official Z mark, centred, in brain units (the mark is 38 units, drawn ~300 wide)
  const zc = off(76, 76).getContext('2d', { willReadFrequently: true })!;
  zc.scale(2, 2); Z_PATHS.forEach((d) => zc.fill(new Path2D(d)));
  const zd = zc.getImageData(0, 0, 76, 76).data, zpts: number[][] = [];
  for (let y = 0; y < 76; y++) for (let x = 0; x < 76; x++) if (zd[(y * 76 + x) * 4 + 3] > 140) zpts.push([x, y]);
  const piece = (x: number, y: number) => { // which of the three strokes a target belongs to, for colour
    for (let i = 0; i < 3; i++) if (zc.isPointInPath(new Path2D(Z_PATHS[i]), x, y)) return i; return 2;
  };
  const zcol = dark ? ['#8fc0ff', '#2f74ff', '#dcecff'] : Z_FILLS;
  particles.forEach((p) => {
    const [x, y] = zpts[Math.floor(rand() * zpts.length)];
    p.tx = (x + rand() - .5 - 38) * 3.9; p.ty = (y + rand() - .5 - 38) * 3.9; p.tz = (rand() - .5) * 26;
    (p as any).zi = piece(x + .5, y + .5);
  });

  // --- render loop
  let w = 0, h = 0, ratio = 1, clock = 0, last = 0, raf = 0, running = false, heat = 0, aim = 0;
  const resize = () => { w = canvas.clientWidth; h = canvas.clientHeight; ratio = min(2.5, max(1.5, window.devicePixelRatio || 1)); canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); };
  const glow = (x: number, y: number, r: number, rgb: string, a: number) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dot = (x: number, y: number, r: number, ink: string) => { ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(x, y, r, 0, tau); ctx.fill(); };
  const CYCLE = 13;
  const morphAt = (t: number) => { // 0 = brain, 1 = Z
    const c = t % CYCLE;
    if (c < 6.6) return 0; if (c < 8.4) return ease((c - 6.6) / 1.8);
    if (c < 9.9) return 1; if (c < 11.9) return 1 - ease((c - 9.9) / 2); return 0;
  };
  function frame(t: number) {
    if (!w || !h) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    const sc = min(w, h) / 470;
    ctx.setTransform(ratio * sc, 0, 0, ratio * sc, ratio * w / 2, ratio * h / 2);
    const m = morphAt(t), brain = 1 - m;
    const spin = t * .32 + heat * .25;
    const yaw = sin(spin) * .5 + .04, pitch = .1 * cos(t * .7) + .05;
    const zyaw = sin(t * .9) * .28 * m; // the Z turns gently so it still reads as 3D
    const a = cos(yaw), b = sin(yaw), c = cos(pitch), d = sin(pitch), za = cos(zyaw), zb = sin(zyaw);
    const scan = sin(t * 1.25) * 233;
    const all = particles.concat(...paths.map((l) => l.track));
    for (const p of all) {
      const z0 = p.z * a - p.x * b, f0 = 990 / (1003 - z0 * c - p.y * d);
      const bx = (p.x * a + p.z * b) * f0, by = (p.y * c - z0 * d) * f0;
      p.power = max(0, 1 - abs(scan - p.x + .23 * p.y) / 45);
      if (m > 0 && p.tx !== undefined) {
        const tz = p.tz * za - p.tx * zb, f1 = 990 / (1003 - tz);
        const zx = (p.tx * za + p.tz * zb) * f1, zy = p.ty * f1;
        // particles leave on slightly curved paths, staggered by their phase
        const k = clamp(m * 1.25 - (p.ph / tau) * .25), e = ease(k), sw = sin(k * PI) * 26;
        p.px = bx + (zx - bx) * e + cos(p.ph) * sw; p.py = by + (zy - by) * e + sin(p.ph) * sw;
      } else { p.px = bx; p.py = by; }
    }
    if (dark) ctx.globalCompositeOperation = 'lighter';
    glow(0, 0, 210, C.glow, (.13 + .1 * heat + .12 * m) * (dark ? 1 : .8));
    // folds and outline fade while the Z forms
    if (brain > .02) {
      ctx.lineCap = ctx.lineJoin = 'round';
      for (const { track, edge } of paths) {
        ctx.beginPath(); ctx.moveTo(track[0].px, track[0].py); for (let i = 1; i < track.length; i++) ctx.lineTo(track[i].px, track[i].py);
        ctx.strokeStyle = edge ? C.edge : C.line; ctx.globalAlpha = (edge ? .8 : .55) * brain; ctx.lineWidth = edge ? 4 : 3.2; ctx.stroke();
      }
      ctx.strokeStyle = C.line; ctx.lineWidth = 1.8; ctx.globalAlpha = (.3 + .15 * heat) * brain; ctx.beginPath();
      for (const [p, q] of joins) { ctx.moveTo(p.px, p.py); ctx.lineTo(q.px, q.py); } ctx.stroke();
      ctx.strokeStyle = C.core; ctx.lineWidth = 3; ctx.globalAlpha = .75 * brain; ctx.beginPath();
      for (const [p, q] of joins) if (p.power > .4) { ctx.moveTo(p.px, p.py); ctx.lineTo(q.px, q.py); } ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (const p of particles) {
      const r = p.r + 1.4 * p.power * brain + heat * .6;
      ctx.fillStyle = m > .5 ? zcol[(p as any).zi] : C.tones[p.tone];
      ctx.fillRect(p.px - r / 2, p.py - r / 2, r, r);
    }
    // travelling pulses: bright sparks on the lit web nodes
    for (let i = 0; i < lights.length; i++) {
      const p = lights[i], on = p.power > .25 || (i + Math.floor(t * 2)) % 7 === 0;
      const r = 2.6 + 1.2 * sin(t * 2.7 + i * 1.5) + 4 * p.power + heat * 1.2;
      if (on) { glow(p.px, p.py, r * 5, C.glow, .4 * (1 - m * .6)); dot(p.px, p.py, r * .9, C.spark); }
    }
    if (m > .9) { ctx.globalAlpha = (m - .9) * 10 * .45; glow(0, 0, 170, C.glow, .35); }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  function loop(stamp: number) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (last && stamp - last < 33) return;
    const dt = last ? min(80, stamp - last) / 1000 : 0; last = stamp;
    heat += (aim - heat) * .08;
    clock += dt * (1 + .45 * heat);
    frame(clock);
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { resize(); frame(clock); }) : null;
  ro?.observe(canvas); resize(); frame(clock);
  return {
    run(on: boolean) { if (on === running) return; running = on; last = 0; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop); },
    hover(on: boolean) { aim = on ? 1 : 0; },
    destroy() { running = false; cancelAnimationFrame(raf); ro?.disconnect(); },
  };
}
