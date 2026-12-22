// @ts-nocheck
// Fourth batch of hand-built towers: Bentley Residences, St. Regis Sunny Isles (both towers), E11EVEN Residences Beyond, JEM and
// Anantara. Worked out from the architects' and developers' published renderings; heights and storeys come from our listing data.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { nb, rrect, grow, ccw, wall, lid, sweep, beam, box, palm, quad, tri, assemble, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, sheet, skyward, once } from './heroFive';
import { flatEdge, bell, round, floors, cap, greens } from './heroBatch3';

type V = [number, number, number];
/** A ribbon through points in space, as short straight pieces. */
const ribbon = (b: Buf, P: V[], w: number, d: number, side: V = [1, 0, 0]) => { for (let i = 0; i + 1 < P.length; i++) beam(b, P[i], P[i + 1], w, d, side); };

/* Bentley Residences Sunny Isles (Sieger Suarez). A drum of dark glass and balconies held between two curved shields of glass
 * cut into triangles. The shields swell at the middle, draw in at the top and bottom, and each has two slots of balconies. */
export function createBentley({ night = false, lite = false } = {}) {
  const H = 218.2, N = 62, F = H / N, A = 29, C = 19.5, BASE = 13, D = Math.PI / 180, facet = (color, metalness, roughness) => std({ color, metalness, roughness, envMapIntensity: 1.6, emissive: night ? 0x33404a : 0x000000 }), M = {
    ...common(night), glass: glazing(night, { top: '#1d2832', bottom: '#5b7385', mullion: '#15191d', seed: 191 }), edge: std({ color: 0x7d6a58, metalness: 0.35, roughness: 0.45 }), under: std({ color: 0x57493d, roughness: 0.8 }),
    pale: facet(0xc9d8e2, 0.6, 0.16), blue: facet(0x7f9fb8, 0.7, 0.12), deep: facet(0x44637e, 0.75, 0.1), trim: std({ color: 0xe9eef0, metalness: 0.3, roughness: 0.3 }), line: std({ color: 0x2a3742, metalness: 0.4, roughness: 0.4 }), bronze: std({ color: 0x7a5a43, metalness: 0.4, roughness: 0.5 }),
  };
  const B = { glass: nb(), edge: nb(), under: nb(), pale: nb(), blue: nb(), deep: nb(), trim: nb(), line: nb(), bronze: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const swell = (y) => 1 - 0.36 * ((y - BASE) / (H - BASE) - 0.4) ** 2, core = round(A, C, 2.3, lite ? 30 : 56);
  floors(B, { plan: (y) => core.map(([x, z]) => [x * 0.93 * swell(y), z * 0.9 * swell(y)] as Pt), y0: BASE, y1: H - 5, F, lite, back: 2.2, tileW: 20 }); cap(B, core.map(([x, z]) => [x * 0.78, z * 0.76] as Pt), H - 5); wall(B.glass, ccw(core.map(([x, z]) => [x * 0.7, z * 0.66] as Pt)), H - 5, H - 1); lid(B.roof, core.map(([x, z]) => [x * 0.7, z * 0.66] as Pt), H - 1);
  const rows = lite ? 29 : N - 4, m = lite ? 18 : 34, RH = (H - BASE) / rows, half = (y) => { const t = (y - BASE) / (H - BASE), top = Math.max(0, (t - 0.93) / 0.07); return 64 * (0.72 + 0.28 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.8))) * Math.sqrt(1 - 0.55 * top * top); };
  for (const s of [1, -1]) {
    const at = (k, y): V => { const a = (k * 2 - 1) * half(y) * D, w = swell(y) * 1.03; return [A * w * Math.sin(a), y, s * C * w * Math.cos(a)]; };
    const slot = (k) => Math.abs(Math.abs(k - 0.5) - 0.2) < 0.037;
    for (let r = 0; r < rows; r++) { const y0 = BASE + r * RH, y1 = y0 + RH - (lite ? 0 : 0.32);
      for (let i = 0; i < m; i++) { const k0 = i / m, k1 = (i + 1) / m, km = (k0 + k1) / 2; if (slot(km) && r < rows - 3) continue;
        const a = at(k0, y0), b = at(k1, y0), c = at(k1, y1), d = at(k0, y1), top = at(km, y1), n = (k, up): V => { const p = at(k, y0), l = Math.hypot(p[0] / A ** 2, p[2] / C ** 2); return [p[0] / A ** 2 / l, up, p[2] / C ** 2 / l]; }, n1 = n(km, 0.24), n2 = n(k0, -0.12), n3 = n(k1, -0.12);
        tri(B.pale, [a, b, top], [n1, n1, n1]); tri((i + r) % 2 ? B.blue : B.deep, [a, top, d], [n2, n2, n2]); tri((i + r) % 2 ? B.deep : B.blue, [b, c, top], [n3, n3, n3]); }
      if (!lite) for (let i = 0; i < 12; i++) { const n: V = [0, 0, s]; quad(B.line, at(i / 12, y1), at((i + 1) / 12, y1), at((i + 1) / 12, y0 + RH), at(i / 12, y0 + RH), n, n, n, n); } }
    // the pale rim that runs up each side of a shield and over the top
    const q = lite ? 10 : 28; for (const k of [0, 1]) ribbon(B.trim, Array.from({ length: q + 1 }, (_, i) => at(k, BASE + ((H - BASE) * i) / q)), 1.2, 1.3, [0, 0, 1]); ribbon(B.trim, Array.from({ length: 11 }, (_, i) => at(i / 10, H)), 1.3, 1.2, [0, 1, 0]);
  }
  const pod = rrect(84, 58, 12, lite ? 3 : 7); wall(B.bronze, pod, 0, 8.6); sweep(B.edge, pod, 8.2, flatEdge(0.9)); lid(B.deck, pod, 9.1); wall(B.glow, ccw(core.map(([x, z]) => [x * 0.7, z * 0.7] as Pt)), 9, BASE); if (!lite) for (let i = 0; i < 40; i++) for (const z of [-29.2, 29.2]) box(B.edge, -30 + i * 1.54, 0.6, z, 0.4, 7.4, 0.5);
  greens(B, grow(pod, -4).concat(grow(pod, -8)), 9.1, 1.3, lite); box(B.pool, 33, 9.2, 0, 9, 0.3, 28); if (!lite) for (let i = 0; i < 10; i++) palm(B.leaf, B.trunk, -40 + i * 9, 0, 34 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* The St. Regis Residences, Sunny Isles Beach (Arquitectonica). Two towers shaped like upright leaves: narrow at the ground, full in
 * the middle, drawn in again at the top, where the two edges run on and meet in an open white hoop. The city side carries a tall
 * lens of smooth glass between dark balconies. */
export function createStRegisSunnyIsles({ night = false, lite = false } = {}) {
  const H = 228, R = 205, N = 60, BASE = 9, F = (R - BASE) / N, A = 21.5, C = 11.5, n = lite ? 30 : 48, M = {
    ...common(night), glass: glazing(night, { top: '#2e3c48', bottom: '#8d979b', mullion: '#3a3833', seed: 201 }), lens: sheet(night, { top: '#7fa0bb', bottom: '#cfdfe8', bays: 10, seed: 202 }), edge: std({ color: 0xeadcc8, metalness: 0.15, roughness: 0.42 }), under: std({ color: 0xb88f69, roughness: 0.7 }), hoop: std({ color: 0xf3f4f3, metalness: 0.15, roughness: 0.35 }), veil: std({ color: 0xe8eef0, metalness: 0.3, roughness: 0.25, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }),
  };
  const B = { glass: nb(), lens: nb(), edge: nb(), under: nb(), hoop: nb(), veil: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const wide = (y) => { const t = (y - BASE) / (R - BASE), u = t < 0.47 ? (0.47 - t) / 0.47 : (t - 0.47) / 0.53; return A * (1 - (t < 0.47 ? 0.36 : 0.27) * u ** 2.3); }, deep = (y) => C * (0.55 + 0.45 * (wide(y) / A)), base = round(1, 1, 5, n);
  for (const [cx, cz] of [[28, 5], [-28, -5]]) {
    const put = (P: Pt[]) => P.map(([x, z]) => [x + cx, z + cz] as Pt), plan = (y) => put(base.map(([x, z]) => [x * wide(y), z * deep(y)] as Pt));
    floors(B, { plan, y0: BASE, y1: R, F, lite, back: 1.9, tileW: 18, prof: [[-0.4, 0], [0, 0.15], [0, 0.95], [-0.35, 1.1]] }); cap(B, plan(R), R, 0.2); lid(B.under, plan(BASE), BASE - 0.35, false);
    // the glass lens on the city side
    const q = lite ? 12 : 30, lw = (t) => 0.66 * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.6; for (let i = 0; i < q; i++) { const y0 = BASE + ((R - BASE) * i) / q, y1 = BASE + ((R - BASE) * (i + 1)) / q, P = (y, s): V => [cx + s * wide(y) * lw((y - BASE) / (R - BASE)), y, cz - deep(y) - 0.25], m: V = [0, 0, -1], v = (y) => (y - BASE) / (F * 8); quad(B.lens, P(y0, -1), P(y0, 1), P(y1, 1), P(y1, -1), m, m, m, m, [0, v(y0)], [2.2, v(y0)], [2.2, v(y1)], [0, v(y1)]); }
    // edges, running on into the hoop
    const up = lite ? 8 : 22, arc = lite ? 10 : 24, w0 = wide(R), hoop = (z) => Array.from({ length: arc + 1 }, (_, i) => { const a = Math.PI * (i / arc); return [cx - Math.cos(a) * w0, R + Math.sin(a) ** 0.86 * (H - R), cz + z * (1 - 0.35 * Math.sin(a))] as V; });
    for (const z of [-0.72, 0.72]) { for (const s of [-1, 1]) ribbon(B.hoop, Array.from({ length: up + 1 }, (_, i) => { const y = BASE - 4 + ((R - BASE + 4) * i) / up; return [cx + s * (wide(y) + 0.35), y, cz + z * deep(y)] as V; }), 0.9, 1, [0, 0, 1]); ribbon(B.hoop, hoop(z * deep(R)), 1, 1.3, [0, 0, 1]); }
    const f = hoop(0.72 * deep(R)), g = hoop(-0.72 * deep(R)); for (let i = 0; i < arc; i++) { const a = Math.PI * ((i + 0.5) / arc), m: V = [-Math.cos(a), Math.sin(a), 0]; quad(B.veil, f[i], f[i + 1], g[i + 1], g[i], m, m, m, m); if (i % (lite ? 3 : 1) === 0) beam(B.hoop, f[i], g[i], 0.3, 0.3); }
    wall(B.glow, grow(ccw(plan(BASE)), -1), 1.2, BASE); if (!lite) for (const x of [-9, -3, 3, 9]) for (const z of [-5, 5]) box(B.hoop, cx + x, 1, cz + z, 1.1, BASE - 1, 1.1);
  }
  // gardens and pools between the road and the beach, with a round glass pavilion between the towers
  const pod = rrect(94, 118, 5, 3, 0, -10); wall(B.edge, pod, 0, 1.2); lid(B.deck, pod, 1.3); const pav = ccw(round(10, 9, 2.4, lite ? 16 : 28).map(([x, z]) => [x, z + 4] as Pt)); wall(B.glow, pav, 1.3, 11); sweep(B.edge, grow(pav, 1), 10.6, flatEdge(0.9)); lid(B.deck, grow(pav, 0.8), 11.4);
  for (const [x, z, a, b] of [[-26, 30, 12, 6], [26, 32, 13, 5], [-20, -38, 20, 6], [22, -36, 22, 5]]) { const P = ccw(round(a, b, 2.2, 24).map(([p, q]) => [p + x, q + z + 1.6 * Math.sin(p / 3)] as Pt)); lid(B.pool, P, 1.5); }
  greens(B, grow(pod, -3).concat(Array.from({ length: lite ? 12 : 30 }, (_, i) => [-42 + ((i * 17) % 84), i % 2 ? 40 + (i % 5) : -48 + (i % 7)] as Pt)), 1.3, 1.4, lite);
  return assemble(B, M, skyward(H));
}

/* E11EVEN Residences Beyond (Sieger Suarez). A plain slab with character in its corners: a grey concrete fin the full height of the
 * building, cool curtain wall beside it, a ladder of balconies down the broad side that widens into a dark block at the top, and
 * balconies right across the narrow ends. Ten storeys of glazed base below. */
export function createE11evenBeyond({ night = false, lite = false } = {}) {
  const H = 213.4, N = 65, F = H / N, BASE = 34, W = 46, D = 27, M = {
    ...common(night), glass: sheet(night, { top: '#5d7f9f', bottom: '#a9c2d6', bays: 14, seed: 211 }, { metalness: 0.6 }), dark: glazing(night, { top: '#1b2834', bottom: '#4d6579', mullion: '#1a2129', seed: 212 }), conc: std({ color: 0x8f959b, roughness: 0.85 }), edge: std({ color: 0xb9bfc4, metalness: 0.1, roughness: 0.5 }), black: std({ color: 0x262b31, metalness: 0.4, roughness: 0.4 }),
  };
  const B = { glass: nb(), dark: nb(), conc: nb(), edge: nb(), black: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const body = rrect(W, D, 0.3, 1); wall(B.glass, body, BASE, H - 3, { tileH: F * 8, tileW: 22, pick: (nx) => Math.abs(nx) < 0.5 }); wall(B.dark, body, BASE, H - 3, { tileH: F * 8, tileW: 22, pick: (nx) => Math.abs(nx) >= 0.5 }); lid(B.roof, body, H - 3);
  const st = lite ? 3 : 1, crown = H * 0.875;
  for (const s of [1, -1]) {
    // balcony ladder on the broad side; the dark block above it
    const X0 = s > 0 ? 0 : -13, X1 = s > 0 ? 13 : 0, z = s * D / 2; wall(B.dark, ccw([[X0, z - 0.4], [X1, z - 0.4], [X1, z + s * 0.12], [X0, z + s * 0.12]]), BASE + 10, crown, { tileH: F * 8, tileW: 22 });
    for (let y = BASE + 12; y < crown; y += F * st) { box(B.edge, (X0 + X1) / 2, y, z + s * 0.95, X1 - X0, 0.42 * (lite ? 1.6 : 1), 1.9); if (!lite) box(B.rail, (X0 + X1) / 2, y + 0.4, z + s * 1.85, X1 - X0, 1, 0.06); }
    wall(B.black, ccw([[-14 * s, z - 0.4], [17 * s, z - 0.4], [17 * s, z + s * 0.3], [-14 * s, z + s * 0.3]]), crown, H); for (let y = crown + 1; y < H; y += F * st) box(B.edge, 1.5 * s, y, z + s * 0.8, 31, 0.3, 1.2);
    // concrete fins at opposite corners
    box(B.conc, -s * (W / 2 - 2.6), BASE - 4, s * (D / 2 - 2.4), 5.6, H - BASE + 5, 6.4);
    // balconies across the ends
    for (let y = BASE + 1.5; y < H - 5; y += F * st) { box(B.edge, s * (W / 2 + 0.95), y, s * 2.4, 1.9, 0.42 * (lite ? 1.6 : 1), D - 6.4); if (!lite) box(B.rail, s * (W / 2 + 1.85), y + 0.4, s * 2.4, 0.06, 1, D - 6.4); }
  }
  wall(B.black, rrect(W - 12, D - 8, 0.3, 1), H - 3, H); lid(B.roof, rrect(W - 12, D - 8, 0.3, 1), H); box(B.glow, 1.5, H - 2.4, D / 2 + 0.6, 17, 1.5, 0.3);
  const pod = rrect(80, 54, 1.5, 2, 3, 0); wall(B.glow, grow(pod, -1.5), 0, 6); wall(B.glass, pod, 6, BASE - 2, { tileH: 27, tileW: 22 }); for (let i = 1; i < 9; i++) if (!lite || i % 2) sweep(B.edge, grow(pod, 0.25), 6 + i * 2.9 - 2.9, flatEdge(0.45)); sweep(B.conc, grow(pod, 0.3), BASE - 2.4, flatEdge(2)); lid(B.deck, pod, BASE - 1); box(B.conc, -30, 4, 27.4, 14, BASE - 6, 1.2);
  box(B.pool, 33, BASE - 0.9, 0, 6, 0.3, 30); greens(B, grow(pod, -2.5).concat(Array.from({ length: 14 }, (_, i) => [-32 + i * 5, i % 2 ? 22 : -22] as Pt)), BASE - 1, 1.2, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -33 + i * 8.5, 0, 32 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* JEM Private Residences (Arquitectonica). White floor lines bend inward to a deep fold down the middle of the lower two thirds;
 * after a planted break, a narrower upper block takes one long shallow curve. The base is a ribbed, sand-coloured screen that
 * waves gently and is cut open for planting. */
export function createJem({ night = false, lite = false } = {}) {
  const H = 213.3, N = 67, F = H / N, BASE = 31, MID = H * 0.665, n = lite ? 40 : 76, M = {
    ...common(night), glass: glazing(night, { top: '#667d92', bottom: '#c6d4df', mullion: '#c9d0d5', seed: 221 }), edge: std({ color: 0xf2f4f5, metalness: 0.05, roughness: 0.4 }), under: std({ color: 0xa8b2ba, roughness: 0.8 }), sand: std({ color: 0xb8a892, roughness: 0.8 }), warm: std({ color: 0xc08d5c, roughness: 0.55 }), dim: std({ color: 0x6d6355, roughness: 0.9 }),
  };
  const B = { glass: nb(), edge: nb(), under: nb(), sand: nb(), warm: nb(), dim: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const low = round(29, 14.5, 6, n).map(([x, z]) => [x, z > 0 ? z - 11 * bell(x + 1, 9.5) * (z / 14.5) : z + 3.5 * bell(x, 14) * (-z / 14.5)] as Pt), high = round(24.5, 13.5, 6, n).map(([x, z]) => [x + 4.5, z > 0 ? z - (4.6 * (1 - (x / 24.5) ** 2) - 0.8 * (x / 24.5)) * (z / 13.5) : z] as Pt);
  floors(B, { plan: () => low, y0: BASE + 5, y1: MID, F, lite, back: 1.7, tileW: 24 }); cap(B, low, MID, 0.5); floors(B, { plan: () => high, y0: MID + F * 2.2, y1: H - 4, F, lite, back: 1.7, tileW: 24 }); cap(B, high, H - 4, 0.6);
  wall(B.warm, grow(ccw(high), -6), MID, MID + F * 2.2); lid(B.warm, high, MID + F * 2.2 - 0.36, false); for (const x of [-14, -4, 8, 20]) for (const z of [-8, 5]) box(B.edge, x, MID, z, 1.1, F * 2.2, 1.1); greens(B, grow(ccw(low), -2).filter((_, i) => i % (lite ? 5 : 3) === 0), MID + 0.3, 1.3, lite);
  { const T = round(13, 7, 3, lite ? 20 : 36).map(([x, z]) => [x + 6, z] as Pt); wall(B.edge, ccw(T), H - 4, H); lid(B.roof, T, H - 0.5); }
  // base
  const pod = ccw(round(35, 21, 9, lite ? 60 : 130).map(([x, z]) => [x, z + Math.sign(z) * 1.1 * Math.cos(x / 5.6) * (Math.abs(z) > 14 ? 1 : 0)] as Pt)); wall(B.glow, grow(pod, -2.5), 0, 7); lid(B.dim, grow(pod, -0.3), 7, false); wall(B.dim, grow(pod, -0.35), 7, BASE - 2); lid(B.deck, pod, BASE - 2); sweep(B.sand, pod, BASE - 2.4, flatEdge(0.9));
  { const P = pod, No = grow(pod, 0.35); for (let i = 0; i < P.length; i++) { const cut = lite ? 0 : 5.5 * bell(P[i][0] + 27, 9) * (P[i][1] > 0 ? 1 : 0); beam(B.sand, [No[i][0], 6.6, No[i][1]], [No[i][0], BASE - 2 - cut, No[i][1]], lite ? 1.7 : 0.8, 0.8); } }
  for (const [x, z] of [[-20, 8], [-20, -8], [0, -8], [20, 8], [20, -8]]) box(B.sand, x, BASE - 2, z, 1.6, 7.2, 1.6); wall(B.warm, grow(ccw(low), -7), BASE - 2, BASE + 5); lid(B.warm, low, BASE + 4.6, false);
  box(B.pool, 6, BASE - 1.9, 17, 32, 0.3, 4); greens(B, grow(pod, -2.5).filter((_, i) => i % (lite ? 6 : 7) === 0), BASE - 2, 1.3, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -34 + i * 8.5, 0, 28 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/** Overlapping pale scales with a dark line under each, for Anantara's base. */
const scales = () => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#8d857a'; g.fillRect(0, 0, 512, 512); for (let r = 8; r >= -1; r--) for (let i = -1; i < 9; i++) { const x = i * 64 + (r & 1 ? 32 : 0), y = r * 64, k = g.createLinearGradient(0, y, 0, y + 76); k.addColorStop(0, '#a79e92'); k.addColorStop(0.45, '#e4dfd5'); k.addColorStop(1, '#fbf8f1'); g.fillStyle = k; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 64, y); g.quadraticCurveTo(x + 58, y + 52, x + 32, y + 72); g.quadraticCurveTo(x + 6, y + 52, x, y); g.fill(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

/* Anantara Miami Resort & Residences (Kohn Pedersen Fox with ODP). A rounded tower, a little fuller toward the bottom, wrapped by one
 * white ribbon: down from the crown to the left edge at mid height, and up from the base in a tall loop on the right. It stands on
 * columns above a base clad in pale scales. */
export function createAnantara({ night = false, lite = false } = {}) {
  const H = 198.1, N = 44, BASE = 37, TOP = H - 9, F = (TOP - BASE) / N, A = 20, C = 17, n = lite ? 36 : 64, M = {
    ...common(night), glass: glazing(night, { top: '#2f4c63', bottom: '#8fb0c5', mullion: '#1f2c36', seed: 231 }), edge: std({ color: 0xeceff0, metalness: 0.1, roughness: 0.38 }), under: std({ color: 0xa79a88, roughness: 0.75 }), white: std({ color: 0xf7f8f7, metalness: 0.1, roughness: 0.35 }), dark: std({ color: 0x4a4138, metalness: 0.55, roughness: 0.35 }), shell: std({ map: once('anantara', scales), roughness: 0.6 }), stone: std({ color: 0xd9d2c6, roughness: 0.7 }),
  };
  const B = { glass: nb(), edge: nb(), under: nb(), white: nb(), dark: nb(), shell: nb(), stone: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const base = round(A, C, 4.4, n), k = (y) => 1 + 0.07 * Math.max(0, 1 - (y - BASE) / (TOP - BASE)) ** 1.6, plan = (y) => base.map(([x, z]) => [x * k(y), z * k(y)] as Pt);
  floors(B, { plan, y0: BASE, y1: TOP, F, lite, back: 2, tileW: 22 }); cap(B, plan(TOP), TOP); lid(B.under, plan(BASE), BASE - 0.35, false);
  // a point on the facade: s from -1 to 1 runs across the front, beyond that round the sides
  const on = (s, y, turn): V => { const q = k(y) * 1.022, a = s * 0.25 * Math.PI, c = Math.sin(a), d = Math.cos(a), e = 4.4, r = (Math.abs(c / (A / C)) ** e + Math.abs(d) ** e) ** (-1 / e) * C * q; return [turn * c * r, y, turn * d * r]; };
  const m = lite ? 10 : 26, line = (P: [number, number][], turn) => { const o: V[] = []; for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < m; j++) { const t = j / m; o.push(on(P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t, turn)); } o.push(on(P[P.length - 1][0], P[P.length - 1][1], turn)); ribbon(B.white, o, 1.15, 1.15, [turn, 0, 0]); };
  const y = (t) => BASE + (H - BASE) * t;
  for (const turn of [1, -1]) {
    line([[1.05, y(0.985)], [0.75, y(0.995)], [-0.25, y(0.995)], [-0.4, y(0.96)], [-1.04, y(0.36)], [-1.12, y(0.32)], [-1.18, y(0.36)]], turn);
    line([[-1.1, y(0.03)], [-1, y(0.002)], [-0.28, y(0.002)], [-0.12, y(0.03)], [0.52, y(0.44)], [0.62, y(0.465)], [0.74, y(0.44)], [1.1, y(0.2)], [1.2, y(0.05)]], turn);
  }
  { const P = ccw(plan(TOP)), q = grow(P, -1.6); wall(B.glass, q, TOP, H - 1.6, { tileH: F * 8, tileW: 22 }); sweep(B.white, grow(P, -0.6), H - 1.8, flatEdge(1.2)); lid(B.roof, q, H - 0.8); const pad = round(8, 8, 2, 24); wall(B.dark, pad, H - 1, H + 1.8); lid(B.dark, grow(pad, 1.2), H + 1.9); sweep(B.dark, grow(pad, 1.2), H + 1.4, flatEdge(0.5)); }
  // base: columns, a planted deck with pools, the scaled wall and a lit glass corner below it
  for (const [x, z] of [[-15, 12], [-5, 14], [5, 14], [15, 12], [-15, -12], [-5, -14], [5, -14], [15, -12], [17, 0], [-17, 0]]) box(B.stone, x, 27, z, 2, 10, 2); wall(B.glow, rrect(24, 20, 3, 3), 27, BASE - 0.4);
  const pod = ccw(rrect(54, 68, 9, lite ? 3 : 7, 0, 5));
  wall(B.glow, grow(pod, -1.4), 0, 7.5); wall(B.shell, pod, 7.5, 27.5, { tileW: 13, tileH: 13 }); lid(B.under, grow(pod, -0.1), 7.5, false); sweep(B.white, pod, 27.1, flatEdge(0.9)); lid(B.deck, pod, 27.6);
  const ter = ccw(rrect(30, 16, 5, 4, -6, 29)); wall(B.glow, grow(ter, -1), 27.6, 31.5); sweep(B.white, ter, 31.3, flatEdge(0.8)); lid(B.deck, ter, 32); box(B.pool, -8, 32, 30, 16, 0.3, 5); box(B.pool, 17, 27.7, 24, 9, 0.3, 14);
  greens(B, grow(pod, -2.5).filter((_, i) => i % 2 === 0).concat([[-20, 20], [-14, 19], [-4, 19], [6, 21], [12, 34], [20, 34], [-22, -18], [-10, -24], [4, -25], [16, -24]]), 27.6, 1.4, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -30 + i * 7.4, 0, 43 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}
