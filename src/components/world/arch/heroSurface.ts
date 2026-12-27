// @ts-nocheck
/**
 * Second set of parts for hand-built towers, for shapes heroKit.ts cannot do: curved and concave floor plates, slab
 * edges with a real rounded profile, and curved facades that change with height. Metres, y up, front toward +z.
 * Smooth normals throughout, so curved metal and glass catch the light as one surface instead of flat facets.
 */
import * as THREE from 'three';

export type Pt = [number, number];
export type Buf = { p: number[]; n: number[]; uv: number[]; c?: number[] };
export const nb = (): Buf => ({ p: [], n: [], uv: [] });

/** Counter-clockwise seen from above with z toward the viewer, so outward normals are always known. */
export function ccw(pts: Pt[]): Pt[] {
  let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
  return a < 0 ? pts : [...pts].reverse();
}
const edgeN = (a: Pt, b: Pt): Pt => { const x = -(b[1] - a[1]), z = b[0] - a[0], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
/** Outward normal at each point: averaged across gentle bends. */
export function normals(pts: Pt[]): Pt[] {
  return pts.map((p, i) => {
    const e = edgeN(pts[(i + pts.length - 1) % pts.length], p), f = edgeN(p, pts[(i + 1) % pts.length]);
    const x = e[0] + f[0], z = e[1] + f[1], l = Math.hypot(x, z) || 1; return [x / l, z / l];
  });
}
export const grow = (pts: Pt[], d: number): Pt[] => { const n = normals(pts); return pts.map((p, i) => { const e = edgeN(p, pts[(i + 1) % pts.length]); const m = d / Math.max(0.5, n[i][0] * e[0] + n[i][1] * e[1]); return [p[0] + n[i][0] * m, p[1] + n[i][1] * m]; }); };

export function rrect(w: number, d: number, r: number, seg = 5, cx = 0, cz = 0): Pt[] {
  const o: Pt[] = [], X = w / 2 - r, Z = d / 2 - r;
  for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]]) for (let i = 0; i <= seg; i++) { const a = ((a0 + (90 * i) / seg) * Math.PI) / 180; o.push([cx + sx * X + r * Math.cos(a), cz + sz * Z + r * Math.sin(a)]); }
  return ccw(o);
}

type V = [number, number, number];
/** One triangle, wound to agree with its normals. */
export function tri(b: Buf, P: V[], N: V[], U: Pt[] = [[0, 0], [0, 0], [0, 0]]) {
  const [a, c, d] = P, e = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
  const g = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
  const s = N.reduce((t, n) => t + g[0] * n[0] + g[1] * n[1] + g[2] * n[2], 0);
  for (const i of s < 0 ? [0, 2, 1] : [0, 1, 2]) { b.p.push(...P[i]); b.n.push(...N[i]); b.uv.push(...U[i]); }
}
export function quad(b: Buf, A: V, B: V, C: V, D: V, nA: V, nB: V, nC: V, nD: V, uA: Pt = [0, 0], uB: Pt = [0, 0], uC: Pt = [0, 0], uD: Pt = [0, 0]) { tri(b, [A, B, C], [nA, nB, nC], [uA, uB, uC]); tri(b, [A, C, D], [nA, nC, nD], [uA, uC, uD]); }

/** Upright wall round a plan, with metric UVs. Sharp corners stay sharp, curves are smooth. */
export function wall(b: Buf, pts: Pt[], y0: number, y1: number, o: { tileW?: number; tileH?: number; v0?: number; pick?: (nx: number, nz: number, i: number) => boolean } = {}) {
  const { tileW = 24, tileH = 27, v0 = 0, pick } = o, N = normals(pts); let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length, p = pts[i], q = pts[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 1e-5) continue;
    const e = edgeN(p, q), at = (n: Pt): V => (n[0] * e[0] + n[1] * e[1] > 0.86 ? [n[0], 0, n[1]] : [e[0], 0, e[1]]);
    const u0 = s / tileW, u1 = (s + L) / tileW, a = (y0 - v0) / tileH, c = (y1 - v0) / tileH; s += L;
    if (pick && !pick(e[0], e[1], i)) continue;
    quad(b, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], at(N[i]), at(N[j]), at(N[j]), at(N[i]), [u0, a], [u1, a], [u1, c], [u0, c]);
  }
}
/** Flat lid over any plan, concave included. */
export function lid(b: Buf, pts: Pt[], y: number, up = true) {
  const v = pts.map((p) => new THREE.Vector2(p[0], p[1])), n: V = [0, up ? 1 : -1, 0];
  for (const f of THREE.ShapeUtils.triangulateShape(v, [])) tri(b, f.map((i) => [pts[i][0], y, pts[i][1]] as V), [n, n, n]);
}
/** Flat ring between two plans with matching points. */
export function ring(b: Buf, inner: Pt[], outer: Pt[], y: number, up: boolean) {
  const n: V = [0, up ? 1 : -1, 0];
  for (let i = 0; i < inner.length; i++) { const j = (i + 1) % inner.length; quad(b, [inner[i][0], y, inner[i][1]], [inner[j][0], y, inner[j][1]], [outer[j][0], y, outer[j][1]], [outer[i][0], y, outer[i][1]], n, n, n, n); }
}
/** Sweep a small profile [outward, up][] round a plan: slab edges, bullnoses, copings. */
export function sweep(b: Buf, pts: Pt[], y: number, prof: Pt[]) {
  const N = normals(pts);
  // normal of the profile at each of its points (outward, up)
  const pn = prof.map((_, k) => { const a = prof[Math.max(0, k - 1)], c = prof[Math.min(prof.length - 1, k + 1)]; const dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; });
  const P = (i, k): V => [pts[i][0] + N[i][0] * prof[k][0], y + prof[k][1], pts[i][1] + N[i][1] * prof[k][0]];
  const Q = (i, k): V => [N[i][0] * pn[k][0], pn[k][1], N[i][1] * pn[k][0]];
  for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length; for (let k = 0; k + 1 < prof.length; k++) quad(b, P(i, k), P(j, k), P(j, k + 1), P(i, k + 1), Q(i, k), Q(j, k), Q(j, k + 1), Q(i, k + 1)); }
}
/** A rounded slab edge, bottom to top. */
export const bullnose = (h: number, r: number): Pt[] => [[-r * 0.9, 0], [-r * 0.25, h * 0.1], [0, h * 0.42], [-r * 0.12, h * 0.75], [-r * 0.6, h]];

/** A box between two points with a rectangular section: beams, columns, frames. `up` sets the section's second axis. */
export function beam(b: Buf, a: V, c: V, w: number, d: number, side: V = [1, 0, 0]) {
  const A = new THREE.Vector3(...a), C = new THREE.Vector3(...c), dir = C.clone().sub(A).normalize();
  const s = new THREE.Vector3(...side); s.addScaledVector(dir, -s.dot(dir)).normalize(); const t = new THREE.Vector3().crossVectors(dir, s);
  const K = (o: THREE.Vector3, i: number, j: number): V => { const v = o.clone().addScaledVector(s, (i * w) / 2).addScaledVector(t, (j * d) / 2); return [v.x, v.y, v.z]; };
  const f = (i0, j0, i1, j1, n: THREE.Vector3) => { const m: V = [n.x, n.y, n.z]; quad(b, K(A, i0, j0), K(A, i1, j1), K(C, i1, j1), K(C, i0, j0), m, m, m, m); };
  f(1, -1, 1, 1, s); f(-1, -1, -1, 1, s.clone().negate()); f(-1, 1, 1, 1, t); f(-1, -1, 1, -1, t.clone().negate());
  for (const [o, n] of [[A, dir.clone().negate()], [C, dir]] as const) { const m: V = [n.x, n.y, n.z]; quad(b, K(o, -1, -1), K(o, 1, -1), K(o, 1, 1), K(o, -1, 1), m, m, m, m); }
}
export function box(b: Buf, x: number, y0: number, z: number, w: number, h: number, d: number) { beam(b, [x, y0, z], [x, y0 + h, z], w, d); }

export { shrub, palm } from './plants';

export function geo(b: Buf, shade?: (y: number) => number): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
  if (shade) { const c = new Float32Array(b.p.length); for (let i = 0; i < b.p.length; i += 3) c[i] = c[i + 1] = c[i + 2] = shade(b.p[i + 1]); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  return g;
}
/** Buffers + materials by the same key → one group, one mesh per material. */
export function assemble(B: Record<string, Buf>, M: Record<string, THREE.Material>, shade?: (y: number) => number) {
  const g = new THREE.Group();
  for (const k of Object.keys(B)) { if (!B[k].p.length) continue; const m = new THREE.Mesh(geo(B[k], (M[k] as any).vertexColors ? shade : undefined), M[k]); m.name = k; m.castShadow = m.receiveShadow = true; g.add(m); }
  return g;
}

/** Smooth curtain wall: quiet floor lines and joints, panes that differ very slightly. For glass that should read as one sheet. */
export function sheetGlass(o: { top: string; bottom: string; line?: string; joint?: string; floors?: number; bays?: number; lit?: number; seed?: number; lineH?: number }) {
  const { top, bottom, line = 'rgba(20,34,46,.55)', joint = 'rgba(18,30,42,.38)', floors = 8, bays = 12, lit = 0.03, seed = 3, lineH = 0.09 } = o, S = 1024;
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c; };
  const c = mk(), e = mk(), g = c.getContext('2d'), h = e.getContext('2d'), fh = S / floors, bw = S / bays; h.fillStyle = '#000'; h.fillRect(0, 0, S, S);
  for (let f = 0; f < floors; f++) {
    const y = f * fh, gr = g.createLinearGradient(0, y, 0, y + fh); gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, y, S, fh + 1);
    for (let b = 0; b < bays; b++) { const d = rnd() - 0.5; g.fillStyle = d < 0 ? '#000' : '#fff'; g.globalAlpha = Math.abs(d) * 0.13; g.fillRect(b * bw, y, bw, fh); g.globalAlpha = 1; if (rnd() < lit) { g.fillStyle = h.fillStyle = '#ffd19a'; g.globalAlpha = 0.4; h.globalAlpha = 0.7; g.fillRect(b * bw + 3, y + fh * 0.14, bw - 6, fh * 0.8); h.fillRect(b * bw + 3, y + fh * 0.14, bw - 6, fh * 0.8); g.globalAlpha = h.globalAlpha = 1; } }
    g.fillStyle = line; g.fillRect(0, y, S, fh * lineH);
  }
  g.fillStyle = joint; for (let b = 0; b < bays; b++) g.fillRect(b * bw - 1.5, 0, 3, S);
  const t = (cv) => { const x = new THREE.CanvasTexture(cv); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; return x; };
  return { map: t(c), emissiveMap: t(e) };
}

/** A sky with something in it to reflect: a bright horizon, cloud banks, two rows of sunlit and shaded towers with windows,
 * palms and dark water. Metal and glass look like metal and glass only when what they mirror has contrast. */
export function cityEnvironment(): THREE.DataTexture {
  const W = 1024, H = 512, px = new Uint8Array(W * H * 4), mix = (a, b, t) => a + (b - a) * t;
  const h = (n) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }, h2 = (x, y) => h(x * 1.7 + y * 57.3);
  const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), n = (a, b) => h2(((a % 32) + 32) % 32, b); return mix(mix(n(i, j), n(i + 1, j), u), mix(n(i, j + 1), n(i + 1, j + 1), u), v); };
  // two rows of buildings, the far one lower and paler; each has its own height, tone and lit side
  const row = (seed, lo, hi, w0, w1) => { const out = new Array(W); let x = 0, k = 0; while (x < W) { const w = Math.round(w0 + h(seed + k) * (w1 - w0)), top = lo + Math.pow(h(seed + k + 0.5), 2.2) * (hi - lo), tone = h(seed + k + 0.25), gap = h(seed + k + 0.75) < 0.22; for (let i = 0; i < w && x < W; i++, x++) out[x] = { top: gap ? 1 : top, tone, side: i > w * 0.62, i }; k++; } return out; };
  const near = row(3, 5, 34, 16, 46), far = row(71, 4, 17, 9, 24);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const el = (y / (H - 1) - 0.5) * 180, a = (x / W) * Math.PI * 2; let c;      // row 0 is straight down
    const n = near[x], f = far[x];
    if (el < 0) { const t = Math.min(1, -el / 40); const g = (noise((x / W) * 32 * 2, el * 0.5) - 0.5) * 34; c = [mix(202, 104, t) + g, mix(217, 124, t) + g, mix(226, 134, t) + g]; if (el > -1.2) { const q = h(Math.floor(x / 5)); c = [104 + 30 * q, 122 + 30 * q, 108 + 26 * q]; } }
    else if (el < n.top) { const win = (Math.floor(y * 0.9) % 3 === 0 ? 0.72 : 1) * (n.i % 5 === 0 ? 0.86 : 1), l = (n.side ? 0.66 : 1) * win, b = [mix(150, 226, n.tone), mix(168, 224, n.tone), mix(188, 218, n.tone)]; c = b.map((v) => v * l); }
    else if (el < f.top) { const l = f.side ? 0.8 : 1; c = [168 * l, 184 * l, 200 * l]; }
    else {
      const t = Math.pow(Math.min(1, el / 72), 0.6); c = [mix(236, 48, t), mix(240, 104, t), mix(243, 172, t)];
      const u = (x / W) * 32, cl = noise(u * 0.5, el * 0.09) * 0.55 + noise(u, el * 0.2 + 9) * 0.3 + noise(u * 2, el * 0.42 + 21) * 0.15, k = Math.max(0, Math.min(1, (cl - 0.5) * 4.2)) * Math.max(0, 1 - Math.abs(el - 30) / 36), lit = noise(u, el * 0.2 + 10.2) ;
      c = [mix(c[0], mix(196, 255, lit), k), mix(c[1], mix(206, 253, lit), k), mix(c[2], mix(220, 250, lit), k)];
      const sun = Math.exp(-(((a - 4.1) * 57) ** 2 + (el - 34) ** 2) / 420); c = [c[0] + 110 * sun, c[1] + 88 * sun, c[2] + 40 * sun];
    }
    const i = (y * W + x) * 4; for (let k = 0; k < 3; k++) px[i + k] = Math.max(0, Math.min(255, c[k])); px[i + 3] = 255;
  }
  const t = new THREE.DataTexture(px, W, H, THREE.RGBAFormat); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
