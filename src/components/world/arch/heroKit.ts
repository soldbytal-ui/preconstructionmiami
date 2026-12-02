// @ts-nocheck
/**
 * Building blocks for hand-built "hero" tower models: the parts that make a model read as a real building
 * instead of a striped box. Everything is in metres with y up, and every wall carries metric UVs so one
 * facade texture tiles as real floors and window bays.
 *
 *   plan helpers   roundCorners, mirrorX, clipX, splitAtX, offsetPlan
 *   geometry       walls (with a per-point top height, for sloped roofs), cap, slab, merge
 *   surfaces       facadeTexture (glazing with mullions, floor shadow, varied and lit panes)
 */
import * as THREE from 'three';

export type Pt = [number, number];                    // [x, z] on the plan

const centroid = (pts: Pt[]): Pt => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];

export const mirrorX = (pts: Pt[]): Pt[] => pts.map(([x, z]) => [-x, z] as Pt).reverse();

/** Replace each sharp corner with a short arc of radius r. */
export function roundCorners(pts: Pt[], r: number, seg = 3): Pt[] {
  const out: Pt[] = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    const da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const k = Math.min(r, da * 0.45, db * 0.45);
    const s: Pt = [p[0] + ((a[0] - p[0]) / da) * k, p[1] + ((a[1] - p[1]) / da) * k];
    const e: Pt = [p[0] + ((b[0] - p[0]) / db) * k, p[1] + ((b[1] - p[1]) / db) * k];
    for (let j = 0; j <= seg; j++) { const t = j / seg, u = 1 - t; out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]); }
  }
  return out;
}

/** Move every edge of a convex plan inward by d metres (outward when negative). */
export function offsetPlan(pts: Pt[], d: number): Pt[] {
  const c = centroid(pts), n = pts.length, lines = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    if ((c[0] - a[0]) * nx + (c[1] - a[1]) * nz < 0) { nx = -nx; nz = -nz; }       // normal pointing inward
    lines.push({ px: a[0] + nx * d, pz: a[1] + nz * d, dx: b[0] - a[0], dz: b[1] - a[1] });
  }
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const l1 = lines[(i + n - 1) % n], l2 = lines[i];
    const den = l1.dx * l2.dz - l1.dz * l2.dx;
    if (Math.abs(den) < 1e-6) { out.push([l2.px, l2.pz]); continue; }
    const t = ((l2.px - l1.px) * l2.dz - (l2.pz - l1.pz) * l2.dx) / den;
    out.push([l1.px + l1.dx * t, l1.pz + l1.dz * t]);
  }
  return out;
}

/** Keep the part of a plan with xmin <= x <= xmax. */
export function clipX(pts: Pt[], xmin: number, xmax: number): Pt[] {
  const cut = (poly: Pt[], keep: (p: Pt) => boolean, x: number) => {
    const out: Pt[] = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], ka = keep(a), kb = keep(b);
      if (ka) out.push(a);
      if (ka !== kb) { const t = (x - a[0]) / (b[0] - a[0]); out.push([x, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  };
  let p = cut(pts, (q) => q[0] >= xmin - 1e-9, xmin);
  p = cut(p, (q) => q[0] <= xmax + 1e-9, xmax);
  return p;
}

/** Add a point wherever an edge crosses one of the given x values, so a height that changes with x is followed exactly. */
export function splitAtX(pts: Pt[], xs: number[]): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    out.push(a);
    const hits = xs.filter((x) => (a[0] - x) * (b[0] - x) < 0).map((x) => (x - a[0]) / (b[0] - a[0])).sort((m, n) => m - n);
    for (const t of hits) out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}

type Buf = { p: number[]; n: number[]; uv: number[] };
const buf = (): Buf => ({ p: [], n: [], uv: [] });
function tri(b: Buf, a: number[], c: number[], d: number[], nrm: number[], ua: number[], uc: number[], ud: number[]) {
  // wind the triangle so its face normal agrees with nrm
  const e1 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
  const g = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  const flip = g[0] * nrm[0] + g[1] * nrm[1] + g[2] * nrm[2] < 0;
  const order = flip ? [a, d, c] : [a, c, d], uo = flip ? [ua, ud, uc] : [ua, uc, ud];
  for (let i = 0; i < 3; i++) { b.p.push(...order[i]); b.n.push(...nrm); b.uv.push(...uo[i]); }
}

/**
 * Vertical walls around a plan from y0 up to y1 (a number, or a function of the plan point for sloped tops).
 * UVs are metric: u runs along the perimeter, v up the building, divided by the tile size.
 * `pick` chooses which edges to build from their outward normal, so two materials can share one plan.
 */
export function walls(b: Buf, pts: Pt[], y0: number, y1: number | ((p: Pt) => number), o: { ox?: number; tileW?: number; tileH?: number; v0?: number; pick?: (nx: number, nz: number) => boolean } = {}) {
  const { ox = 0, tileW = 24, tileH = 27.6, v0 = 0, pick } = o;
  const c = centroid(pts), top = typeof y1 === 'function' ? y1 : () => y1 as number;
  let dist = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], q = pts[(i + 1) % pts.length], len = Math.hypot(q[0] - a[0], q[1] - a[1]);
    if (len < 1e-6) continue;
    let nx = q[1] - a[1], nz = -(q[0] - a[0]); const l = Math.hypot(nx, nz); nx /= l; nz /= l;
    if ((a[0] - c[0]) * nx + (a[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; }
    const u0 = dist / tileW, u1 = (dist + len) / tileW; dist += len;
    if (pick && !pick(nx, nz)) continue;
    const ta = top(a), tq = top(q);
    if (ta <= y0 + 1e-6 && tq <= y0 + 1e-6) continue;
    const A = [a[0] + ox, y0, a[1]], Q = [q[0] + ox, y0, q[1]], QT = [q[0] + ox, Math.max(y0, tq), q[1]], AT = [a[0] + ox, Math.max(y0, ta), a[1]];
    const nr = [nx, 0, nz], v = (y: number) => (y - v0) / tileH;
    tri(b, A, Q, QT, nr, [u0, v(y0)], [u1, v(y0)], [u1, v(QT[1])]);
    tri(b, A, QT, AT, nr, [u0, v(y0)], [u1, v(QT[1])], [u0, v(AT[1])]);
  }
}

/** A flat or sloped lid over a (near-)convex plan. */
export function cap(b: Buf, pts: Pt[], y: number | ((p: Pt) => number), up = true, ox = 0) {
  const h = typeof y === 'function' ? y : () => y as number, c = centroid(pts), C = [c[0] + ox, h(c), c[1]];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], q = pts[(i + 1) % pts.length];
    const A = [a[0] + ox, h(a), a[1]], Q = [q[0] + ox, h(q), q[1]];
    const e1 = [A[0] - C[0], A[1] - C[1], A[2] - C[2]], e2 = [Q[0] - C[0], Q[1] - C[1], Q[2] - C[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    if ((n[1] > 0) !== up) n = n.map((v) => -v);
    tri(b, C, A, Q, n, [0, 0], [0, 0], [0, 0]);
  }
}

/** A floor slab: edge band plus top and underside. Pass `under` to put the underside in its own buffer (a darker, shaded material). */
export function slab(b: Buf, pts: Pt[], y: number, t: number, ox = 0, under?: Buf) {
  if (pts.length < 3) return;
  walls(b, pts, y, y + t, { ox }); cap(b, pts, y + t, true, ox); cap(under || b, pts, y, false, ox);
}

/** Pack a buffer into a geometry. `shade(y)` darkens or lightens by height (vertex colours), e.g. glass that picks up more sky higher up. */
export function toGeometry(b: Buf, shade?: (y: number) => number): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
  if (shade) { const c: number[] = []; for (let i = 1; i < b.p.length; i += 3) { const s = shade(b.p[i]); c.push(s, s, s); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); }
  return g;
}
export const newBuf = buf;

/**
 * Glazing as a tiling picture: `floors` storeys by `bays` window bays. Each storey gets a shadow under the slab
 * above, glass that lightens toward the floor, mullions (a heavier one between apartments), panes that differ a
 * little, some with blinds and some lit. Returns the colour picture and a matching one that glows at night.
 */
export function facadeTexture(o: { floors?: number; bays?: number; top: string; bottom: string; mullion?: string; lit?: number; warm?: string; seed?: number; even?: boolean }) {
  const { floors = 8, bays = 16, top, bottom, mullion = '#141b26', lit = 0.12, warm = '#ffc98a', seed = 7, even = false } = o;
  const W = 1024, H = 1024, fh = H / floors, bw = W / bays;
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const c = mk(), e = mk(), g = c.getContext('2d'), ge = e.getContext('2d');
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);
  for (let f = 0; f < floors; f++) {
    const y = f * fh;
    const grad = g.createLinearGradient(0, y, 0, y + fh); grad.addColorStop(0, top); grad.addColorStop(1, bottom);
    g.fillStyle = grad; g.fillRect(0, y, W, fh);
    for (let k = 0; k < bays; k++) {
      const x = k * bw, r = rnd();
      if (r < lit) {                               // someone is home
        const a = even ? 0.55 + rnd() * 0.3 : 0.35 + rnd() * 0.45;
        g.fillStyle = warm; g.globalAlpha = a * 0.55; g.fillRect(x, y + fh * 0.16, bw, fh * 0.84); g.globalAlpha = 1;
        ge.fillStyle = warm; ge.globalAlpha = a; ge.fillRect(x, y + fh * 0.16, bw, fh * 0.84); ge.globalAlpha = 1;
      } else if (even) {                           // a calm, evenly lit face: every bay a little warm, no dark gaps
        const a = 0.14 + rnd() * 0.16;
        g.fillStyle = warm; g.globalAlpha = a; g.fillRect(x, y + fh * 0.16, bw, fh * 0.84); g.globalAlpha = 1;
        ge.fillStyle = warm; ge.globalAlpha = a * 0.6; ge.fillRect(x, y + fh * 0.16, bw, fh * 0.84); ge.globalAlpha = 1;
      } else if (r < lit + 0.14) {                 // blinds drawn
        g.fillStyle = '#c9d3df'; g.globalAlpha = 0.16 + rnd() * 0.14; g.fillRect(x, y + fh * 0.14, bw, fh * (0.4 + rnd() * 0.46)); g.globalAlpha = 1;
      } else {                                     // plain glass, a touch lighter or darker than its neighbour
        const d = rnd(); g.fillStyle = d < 0.5 ? '#000' : '#fff'; g.globalAlpha = Math.abs(d - 0.5) * 0.16; g.fillRect(x, y, bw, fh); g.globalAlpha = 1;
      }
    }
    // shadow thrown by the slab above, and the floor edge at the bottom
    const sh = g.createLinearGradient(0, y, 0, y + fh * 0.3); sh.addColorStop(0, 'rgba(4,8,16,0.78)'); sh.addColorStop(1, 'rgba(4,8,16,0)');
    g.fillStyle = sh; g.fillRect(0, y, W, fh * 0.3);
    g.fillStyle = 'rgba(210,222,236,0.20)'; g.fillRect(0, y + fh * 0.9, W, fh * 0.1);
    for (let k = 0; k < bays; k++) { g.fillStyle = mullion; const wide = k % 4 === 0; g.fillRect(k * bw - (wide ? 3 : 1.5), y, wide ? 6 : 3, fh); ge.fillStyle = '#000'; ge.fillRect(k * bw - 2, y, 4, fh); }
  }
  const tex = (cv) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  return { map: tex(c), emissiveMap: tex(e) };
}
