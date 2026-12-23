// @ts-nocheck
// Seventh batch of hand-built towers: Ombelle (both towers), Natiivo Fort Lauderdale, HUB Miami, One Twenty Brickell Signature and
// Palm Tree Residences. Worked out from the architects' and developers' published renderings; heights and storeys come from our
// listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { nb, rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, quad, normals, assemble, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, cap, greens } from './heroBatch3';
import { buffers, strip, slats } from './heroBatch5';

type V = [number, number, number];
const smooth = (t: number) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };
const dice = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
const slim: Pt[] = [[-0.5, 0], [0, 0.1], [0, 0.55], [-0.35, 0.65]];

/* Ombelle, Fort Lauderdale (ODA). Two towers that start straight and lean outward as they climb, wrapped in a white lattice of thin
 * uprights and balconies of uneven depth; each ends in an open lattice that slopes up to one corner. One big rounded base below. */
export function createOmbelle({ night = false, lite = false } = {}) {
  const H = 148.6, POD = 29, N = 34, M = {
    ...common(night), glass: glazing(night, { top: '#a6c4dc', bottom: '#f0f1ea', mullion: '#fbf7ee', seed: 401 }), edge: std({ color: 0xfff6e4, roughness: 0.45 }), under: std({ color: 0xe2d3b8, roughness: 0.75 }), white: std({ color: 0xffffff, roughness: 0.4 }), hedge: std({ color: 0x5f8c48, roughness: 0.95 }), clear: sheet(night, { top: '#a9c7d4', bottom: '#e3eef0', bays: 16, seed: 402 }),
  };
  const B = buffers('white', 'hedge', 'clear');
  for (const [cx, cz, top, dir, id] of [[-24, -8, H - 9, -1, 0], [22, 8, H, 1, 1]] as const) {
    const roof = top - 9, F = (roof - POD) / N, lean = (y) => smooth((y - POD - 14) / (roof - POD - 40)), plan = (y): Pt[] => { const k = lean(y), a = -15 - (dir < 0 ? 5.5 * k : 0.5 * k), b = 15 + (dir > 0 ? 5.5 * k : 0.5 * k), f = 12.5 + 3 * k; return ccw([[cx + a, cz - 12.5], [cx + b, cz - 12.5 - 2 * k], [cx + b, cz + f - (dir > 0 ? 3 * k : 0)], [cx + a, cz + f - (dir < 0 ? 3 * k : 0)]] as Pt[]); };
    floors(B, { plan, y0: POD, y1: roof, F, lite, back: 0.6, tileW: 18, rail: false, prof: flatEdge(lite ? 0.8 : 0.4) }); cap(B, plan(roof), roof, 0);
    // balconies of uneven depth, and the uprights that tie them together
    const P0 = plan(POD), step = lite ? 2 : 1, side = (y, i, t, out): Pt => { const P = plan(y), n = normals(P), a = P[i], b = P[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t + ((b[1] - a[1]) / l) * out, a[1] + (b[1] - a[1]) * t - ((b[0] - a[0]) / l) * out]; };
    const s0 = (() => { const p = side(POD, 0, 0.5, 1), q = side(POD, 0, 0.5, 0), c = Math.hypot(p[0] - cx, p[1] - cz) - Math.hypot(q[0] - cx, q[1] - cz); return c > 0 ? 1 : -1; })();
    for (let i = 0; i < 4; i++) { const cols = lite ? 5 : 9; for (let f = 0; f < N; f += step) { const y = POD + f * F; for (let c = 0; c < cols; c++) { const r = dice(f * 3 + i + id * 7, c); if (r < 0.32) continue; const d = 0.7 + r * 2.6, a = side(y, i, (c + 0.06) / cols, d / 2 * s0), b = side(y, i, (c + 0.94) / cols, d / 2 * s0); beam(B.edge, [a[0], y + 0.1, a[1]], [b[0], y + 0.1, b[1]], d, 0.4, [b[1] - a[1], 0, a[0] - b[0]]); if (!lite && r > 0.62) { const e = side(y, i, (c + 0.06) / cols, d * s0), g = side(y, i, (c + 0.94) / cols, d * s0); beam(B.white, [e[0], y + 1.2, e[1]], [g[0], y + 1.2, g[1]], 0.1, 0.18); } } }
      const ups = lite ? 5 : 9, hs = lite ? 5 : 11; for (let c = 0; c <= ups; c++) { const pts: V[] = Array.from({ length: hs + 1 }, (_, k) => { const y = POD + ((top - POD) * k) / hs, p = side(Math.min(y, roof), i, c / ups, 2.9 * s0); return [p[0], y, p[1]]; }); const last = pts[hs]; last[1] = top - 5.5 * (dir > 0 ? (cx + 20 - last[0]) / 40 : (last[0] - cx + 20) / 40); strip(B.white, pts, 0.28, 0.28, [1, 0, 0.3]); }
      for (const y of [roof + 2.6, roof + 5.2]) if (y < top - 1.5) { const a = side(roof, i, 0, 2.9 * s0), b = side(roof, i, 1, 2.9 * s0); beam(B.white, [a[0], y - 0.8, a[1]], [b[0], y - 0.8, b[1]], 0.2, 0.25); } const a = side(roof, i, 0, 2.9 * s0), b = side(roof, i, 1, 2.9 * s0), h = (x) => top - 5.5 * (dir > 0 ? (cx + 20 - x) / 40 : (x - cx + 20) / 40); beam(B.white, [a[0], h(a[0]), a[1]], [b[0], h(b[0]), b[1]], 0.4, 0.4); }
    wall(B.clear, grow(plan(roof), -4), roof, top - 5); lid(B.roof, grow(plan(roof), -4), top - 5); lid(B.under, P0, POD + 0.05, false);
  }
  const pod = rrect(95.8, 67.5, 15, lite ? 4 : 10); wall(B.clear, grow(pod, -1.4), 5.5, POD, { tileH: 28, tileW: 20 }); wall(B.glow, grow(pod, -4), 0, 5.5); for (let j = 0; j < 7; j++) { const y = 5.2 + j * 3.9; sweep(B.white, pod, y, lite ? flatEdge(0.6) : slim); lid(B.white, pod, y + 0.55); lid(B.under, pod, y + 0.02, false); if (!lite && j) wall(B.rail, grow(pod, -0.2), y + 0.6, y + 1.6); }
  slats(B, grow(pod, 0.1), 5.2, () => POD + 0.6, lite ? 14 : 6.5, 0.3, () => 'white'); lid(B.deck, pod, POD); if (!lite) for (let i = 0; i < 26; i++) { const p = pod[Math.floor(dice(i, 3) * pod.length)]; box(B.hedge, p[0] * 0.985, 9.9 + Math.floor(dice(i, 9) * 4) * 3.9, p[1] * 0.985, 2.6, 0.9, 2.6); }
  greens(B, grow(pod, -3), POD, 1.7, lite); for (let i = 0; i < (lite ? 0 : 10); i++) palm(B.leaf, B.trunk, -40 + i * 9, POD, i % 2 ? 27 : -26, 6 + (i % 3), i); greens(B, grow(pod, 5), 0, 1.6, lite); return assemble(B, M, skyward(H));
}

/* Natiivo Fort Lauderdale. A slab with rounded corners and sand-coloured balcony ribbons, split by one dark slot from the terrace to a
 * broad frame round the top; the base is a row of tall arched windows over dark shopfronts, with two dark planted floors on it. */
export function createNatiivoFortLauderdale({ night = false, lite = false } = {}) {
  const H = 140.4, POD = 20, MID = 27.5, BASE = 31, TOP = 134.5, F = 3.28, SL = 6.5, n = lite ? 3 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#7f9cb0', bottom: '#cbd6d8', mullion: '#e4d7c6', seed: 411 }), edge: std({ color: 0xe9dccb, roughness: 0.5 }), under: std({ color: 0xc2a88b, roughness: 0.75 }), sand: std({ color: 0xc6ab92, metalness: 0.12, roughness: 0.5 }), slot: sheet(night, { top: '#24333d', bottom: '#4c626d', bays: 3, seed: 412 }), dark: std({ color: 0x4d5558, metalness: 0.2, roughness: 0.5 }), smoke: glazing(night, { top: '#39454d', bottom: '#7d8a8e', mullion: '#454c4f', seed: 413, lit: night ? 0.5 : 0.1 }), pale: std({ color: 0xece4da, roughness: 0.55 }),
  };
  const B = buffers('sand', 'slot', 'dark', 'smoke', 'pale'), prof: Pt[] = lite ? [[0, 0], [0, 1.3]] : [[-0.6, 0], [0, 0.2], [0, 1.05], [-0.4, 1.25]];
  for (const [x0, x1] of [[-24.5, SL - 1.4], [SL + 1.4, 24.5]]) { const P = rrect(x1 - x0, 27, 4.4, n, (x0 + x1) / 2, 0); floors(B, { plan: () => P, y0: BASE, y1: TOP, F, lite, back: 1.8, tileW: 18, prof }); lid(B.under, P, BASE - 0.36, false); wall(B.dark, grow(P, -2), MID, BASE); lid(B.roof, P, TOP + 0.2); }
  wall(B.slot, rrect(6, 21, 0.2, 1, SL, 0), MID, TOP, { tileW: 6 }); box(B.sand, SL - 1.6, MID, 12, 0.5, TOP - MID, 2.4); box(B.sand, SL + 1.6, MID, 12, 0.5, TOP - MID, 2.4);
  // bronze piers up one end, and the frame round the top
  for (const z of [-10.6, 10.6]) box(B.sand, -24.4, MID, z, 1.4, TOP - MID, 2.2); const all = rrect(49.6, 27.6, 4.6, n); wall(B.sand, all, TOP - 0.6, TOP + 4.6); sweep(B.edge, grow(all, 0.3), TOP + 4.4, flatEdge(1.5)); lid(B.under, all, TOP - 0.6, false); lid(B.roof, all, TOP + 3.4); ring(B.edge, grow(all, -1), grow(all, 0.3), H, true); wall(B.dark, rrect(24, 12, 1, 2), TOP + 3.4, H - 0.6); lid(B.roof, rrect(24, 12, 1, 2), H - 0.6);
  // base
  const pod = rrect(66, 44, 1.2, 2), t2 = rrect(62, 40, 1, 2), W = grow(pod, -0.5); wall(B.smoke, W, 5.6, POD, { tileH: 30, tileW: 20 }); wall(B.glow, grow(pod, -1.6), 0, 5.6); lid(B.dark, pod, 5.4, false); sweep(B.dark, pod, 5, flatEdge(0.9)); lid(B.deck, pod, POD + 0.6); wall(B.smoke, grow(t2, -2), POD, MID, { tileH: 28, tileW: 20 }); for (const y of [POD + 3.4, MID - 0.6]) { sweep(B.dark, t2, y, flatEdge(0.9)); lid(B.dark, t2, y + 0.9); lid(B.dark, t2, y, false); }
  const sides: [Pt, Pt][] = [[[-33, 22], [33, 22]], [[33, 22], [33, -22]], [[33, -22], [-33, -22]], [[-33, -22], [-33, 22]]], q = lite ? 3 : 7; for (const [a, b] of sides) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.round(L / 7.3), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, w = L / k, at = (u, y): V => [a[0] + ux * u, y, a[1] + uz * u], sd: V = [ux, 0, uz], nx: V = [-uz, 0, ux]; for (let i = 0; i <= k; i++) beam(B.pale, at(i * w, 5.6), at(i * w, POD + 0.6), 1.3, 0.9, sd); beam(B.pale, at(0, POD), at(L, POD), 0.9, 1.4, nx); beam(B.pale, at(0, 12.4), at(L, 12.4), 0.5, 0.5, nx);
    for (let i = 0; i < k; i++) for (const s of [1, -1]) { const c = (i + 0.5) * w, r = w / 2 - 0.65, m: V = [-nx[0], 0, -nx[2]], pt = (j) => { const g = (j / q) * Math.PI / 2; return [c + s * r * Math.cos(g), POD - 0.6 - r * 0.62 + r * 0.62 * Math.sin(g)] as Pt; }; for (let j = 0; j < q; j++) { const [u0, y0] = pt(j), [u1, y1] = pt(j + 1), o: V = [uz * -1, 0, ux]; for (const N of [m, o]) quad(B.pale, at(u0, y0), at(u1, y1), at(u1, POD - 0.4), at(u0, POD - 0.4), N, N, N, N); } } }
  greens(B, grow(pod, -1.6), POD + 0.6, 1, lite); greens(B, grow(t2, -1.8), MID + 0.3, 1.1, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -26 + i * 7, i > 4 ? MID : 0, i > 4 ? 17 : 29, i > 4 ? 6 : 9, i); greens(B, grow(pod, 6), 0, 1.8, lite); return assemble(B, M, skyward(H));
}

/* HUB Miami (ODP). A dark blue glass slab in a white outline, ruled with thin white lines, with one great white brace folded round
 * each street corner like a diamond; a rounded garage of dark mesh and white bands slides out from under one end. */
export function createHub({ night = false, lite = false } = {}) {
  const H = 137.4, X = 27, Z = 12.5, F = 3.2, N = Math.floor((H - 10) / F), M = {
    ...common(night), glass: sheet(night, { top: '#38587e', bottom: '#7f9cb9', bays: 12, seed: 421 }), edge: std({ color: 0xdfe4e8, metalness: 0.1, roughness: 0.42 }), white: std({ color: 0xffffff, roughness: 0.36 }), mesh: std({ color: 0x5a6066, metalness: 0.35, roughness: 0.5 }), dark: std({ color: 0x33383d, roughness: 0.6 }), smoke: glazing(night, { top: '#3a4650', bottom: '#8b979d', mullion: '#6a7278', seed: 422, lit: night ? 0.5 : 0.1 }),
  };
  const B = buffers('white', 'mesh', 'dark', 'smoke'), P = rrect(2 * X, 2 * Z, 0.2, 1); wall(B.glass, P, 6, H - 3, { tileW: 20, tileH: F * 8 }); wall(B.glow, grow(P, -1.5), 0, 6); lid(B.dark, P, 6, false); lid(B.roof, P, H - 5);
  for (let f = 0; f < N; f += lite ? 2 : 1) sweep(B.edge, grow(P, 0.16), 8.6 + f * F, flatEdge(lite ? 0.7 : 0.42)); for (const x of [-X, X]) for (const z of [-Z, Z]) box(B.white, x, 0, z, 1.7, H, 1.7);
  for (const s of [1, -1]) { beam(B.white, [-X, H - 0.9, s * Z], [X, H - 0.9, s * Z], 1.7, 1.8, [0, 0, 1]); beam(B.white, [s * X, H - 0.9, -Z], [s * X, H - 0.9, Z], 1.7, 1.8, [1, 0, 0]); box(B.dark, s * (X + 0.05), H - 10, 0, 0.5, 8.2, 2 * Z - 1.6); box(B.dark, 0, H - 6.4, s * (Z + 0.05), 2 * X - 1.6, 4.6, 0.5);
    // the brace: the broad side, the corner, the narrow side; turned half way round for the opposite corner
    const g = 0.75, p = (x, y, z): V => [s * x, y, s * z]; strip(B.white, [p(X, H * 0.57, Z + g), p(-X, H * 0.235, Z + g)], 1.5, 1.5, [0, 0, 1]); strip(B.white, [p(-X, H * 0.235, Z + g), p(X - 6, 0, Z + g)], 1.5, 1.5, [0, 0, 1]); strip(B.white, [p(X + g, H * 0.57, Z), p(X + g, H * 0.29, -Z), p(X + g, 0, Z * 0.35)], 1.5, 1.5, [1, 0, 0]); }
  // garage and pool deck
  const pod = ccw([...rrect(62, 39, 9, lite ? 3 : 8, -13, -7.5)]), y1 = 27; wall(B.mesh, grow(pod, -0.5), 6, y1); wall(B.glow, grow(pod, -3), 0, 6); lid(B.dark, pod, 6, false); lid(B.deck, pod, y1 + 0.4); for (const y of [5.6, 11, 16.4, 21.8, y1 - 0.6]) sweep(B.white, pod, y, lite ? flatEdge(1.1) : [[-0.5, 0], [0, 0.15], [0, 1], [-0.4, 1.2]]); if (!lite) slats(B, grow(pod, -0.35), 6.4, () => y1 - 0.6, 1.5, 0.35, () => 'dark');
  const am = rrect(40, 26, 4, 4, -19, -10); wall(B.smoke, am, y1, y1 + 5.4, { tileH: 28, tileW: 20 }); sweep(B.white, grow(am, 0.8), y1 + 5.2, flatEdge(0.8)); lid(B.deck, grow(am, 0.7), y1 + 6); const wing = rrect(17, 11, 0.4, 1, 17, -17); wall(B.smoke, wing, y1, 62, { tileH: F * 8, tileW: 18 }); lid(B.deck, wing, 62); sweep(B.white, grow(wing, 0.2), 61.4, flatEdge(0.9)); greens(B, grow(wing, -1.4), 62, 1, lite);
  box(B.pool, -34, y1 + 6, -14, 8, 0.3, 14); greens(B, grow(am, -1), y1 + 6, 1.1, lite); greens(B, grow(pod, -2), y1 + 0.4, 1.2, lite); greens(B, grow(pod, 6), 0, 1.5, lite); return assemble(B, M, skyward(H));
}

/* One Twenty Brickell Signature Residences (Sieger Suarez). A dark tower: one broad face curves away at the corner behind blue glass
 * balconies, the end walls are charcoal ruled with fine white lines and paired windows, and a deep pale hood glows over the top. */
export function createOneTwentySignature({ night = false, lite = false } = {}) {
  const H = 137.3, TOP = 130, BASE = 37, F = 3.2, n = lite ? 5 : 14, M = {
    ...common(night), rail: std({ color: 0x7fb2de, metalness: 0.3, roughness: 0.08, transparent: true, opacity: 0.55, depthWrite: false, side: 2 }), glass: glazing(night, { top: '#2f3d4b', bottom: '#7a8b9a', mullion: '#565d65', seed: 431 }), low: sheet(night, { top: '#2a353f', bottom: '#5c6b76', bays: 12, seed: 432 }), edge: std({ color: 0xd9dde0, roughness: 0.45 }), under: std({ color: 0x8f8a83, roughness: 0.8 }), char: std({ color: 0x565b63, roughness: 0.75 }), white: std({ color: 0xf2f3f3, roughness: 0.45 }), hood: std({ color: 0xc9bfb2, metalness: 0.1, roughness: 0.5 }), lit: std({ color: 0xfff0d6, roughness: 0.5, emissive: 0xffdfae, emissiveIntensity: night ? 1.5 : 0.45 }), win: std({ color: 0xa9bccb, metalness: 0.4, roughness: 0.15, emissive: night ? 0xffd9a0 : 0, emissiveIntensity: night ? 0.7 : 0 }),
  };
  const B = buffers('low', 'char', 'white', 'hood', 'lit', 'win'), shape = (g): Pt[] => { const r = 17, out: Pt[] = [[21.5 + g, 14.5 + g]]; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; out.push([-21.5 + r - (r + g) * Math.sin(a), 14.5 - r + (r + g) * Math.cos(a)]); } out.push([-21.5 - g, -14.5 - g], [21.5 + g, -14.5 - g]); return ccw(out); }, P = shape(0);
  // glassy lower floors, a clear amenity floor, then the homes
  const low = shape(1.2); wall(B.low, low, 7, BASE - 5, { tileW: 20, tileH: F * 8 }); for (let y = 7; y < BASE - 5; y += lite ? 6.4 : 3.2) sweep(B.white, grow(low, 0.12), y, flatEdge(0.28)); wall(B.glow, grow(low, -1.4), 0, 6.6); lid(B.under, low, 6.8, false); sweep(B.white, grow(low, 0.4), 6.2, flatEdge(0.8)); lid(B.deck, low, BASE - 5); wall(B.glass, shape(-0.8), BASE - 5, BASE, { tileH: 28, tileW: 18 }); wall(B.glow, shape(-1.6), BASE - 5, BASE); sweep(B.white, low, BASE - 5.4, flatEdge(0.7));
  floors(B, { plan: () => P, y0: BASE, y1: TOP, F, lite, back: 1.9, tileW: 18, prof: slim }); lid(B.under, P, BASE - 0.36, false);
  // charcoal ends and their windows
  for (const [x, w] of [[21.7, 28.6]]) { box(B.char, x, 0, 0, 1.6, TOP + 0.4, w + 0.6); for (let y = 6; y < TOP; y += lite ? 6.4 : 3.2) box(B.white, x + 0.12, y, 0, 1.6, 0.22, w + 0.6); for (let y = 9; y < TOP - 2; y += lite ? 6.4 : 3.2) for (const z of [-9, -6.4, 4.6, 7.2]) box(B.win, x + 0.16, y, z, 1.6, 1.6, 1.3); } box(B.char, -15, 0, -14.9, 11, TOP + 0.4, 1.4); box(B.char, 17, 0, -14.9, 9, TOP + 0.4, 1.4); box(B.char, 17.6, BASE, 14.6, 1.4, TOP - BASE, 1.6);
  // the hood
  const hd = shape(1); wall(B.hood, hd, TOP + 0.6, H); ring(B.hood, shape(-1.2), hd, H, true); const inn = shape(-1.2); wall(B.lit, grow(P, -0.6), TOP, TOP + 1.4); lid(B.lit, hd, TOP + 0.55, false); lid(B.roof, inn, H - 2.4); for (let i = 0; i < inn.length; i++) { const a = inn[i], b = inn[(i + 1) % inn.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k: V = [-(a[1] - b[1]) / l, 0, (a[0] - b[0]) / l], m: V = a[0] * k[0] + a[1] * k[2] > 0 ? [-k[0], 0, -k[2]] : k; quad(B.hood, [a[0], H - 2.4, a[1]], [b[0], H - 2.4, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], m, m, m, m); }
  // the lower block behind, with a glazed link
  const bk = rrect(38, 14, 0.4, 1, 2, -22); wall(B.char, bk, 0, 29); for (let y = 6; y < 29; y += 3.2) sweep(B.white, grow(bk, 0.1), y, flatEdge(0.22)); lid(B.deck, bk, 29); wall(B.glow, grow(bk, -1), 29, 33.4); sweep(B.white, bk, 33.2, flatEdge(0.6)); lid(B.deck, bk, 33.8); box(B.pool, 2, 33.8, -22, 20, 0.3, 5); greens(B, grow(bk, -1.6), 33.8, 1, lite); greens(B, grow(shape(1), 6), 0, 1.7, lite); return assemble(B, M, skyward(H));
}

/* Palm Tree Residences Miami. White balconies swell and draw back in columns across the broad face, a planted slot runs up the end, and
 * stronger white bands gather the floors in groups; on the roof a glass-edged deck and a curling white canopy. The base is a box of
 * grey mesh panels with one lit, rounded glass corner. */
export function createPalmTree({ night = false, lite = false } = {}) {
  const H = 126.2, POD = 29, BASE = 36, TOP = 116, N = 25, F = (TOP - BASE) / N, m = lite ? 14 : 40, M = {
    ...common(night), glass: glazing(night, { top: '#4f7394', bottom: '#b4c8d6', mullion: '#e6e4df', seed: 441 }), edge: std({ color: 0xf7f4ef, roughness: 0.42 }), under: std({ color: 0xcdbba4, roughness: 0.75 }), white: std({ color: 0xffffff, roughness: 0.38 }), mesh: std({ color: 0x8d8880, metalness: 0.3, roughness: 0.55 }), slot: std({ color: 0x6d655b, roughness: 0.8 }), lit: glazing(night, { top: '#c8b48f', bottom: '#f6e6c6', mullion: '#fffaf0', seed: 442, lit: night ? 0.8 : 0.3 }),
  };
  const B = buffers('white', 'mesh', 'slot', 'lit'), W = 24.2, Z = 13.2, wave = (x, f) => { const g = Math.floor(f / 5), u = (x + (g % 2 ? 3 : 0)) / 12.2; return 1.5 * Math.max(0, Math.sin(u * Math.PI * 2)) ** 0.7; };
  const plan = (f): Pt[] => { const out: Pt[] = []; for (let i = 0; i <= m; i++) { const x = W - (2 * W * i) / m; out.push([x, Z + wave(x, f)]); } out.push([-W - 1.2, Z - 1.6], [-W - 1.2, -Z + 1.6]); for (let i = 0; i <= m; i++) { const x = -W + (2 * W * i) / m; out.push([x, -Z - wave(x, f)]); } out.push([W + 1.2, -Z + 1.6], [W + 1.2, -4], [W - 1.6, -4], [W - 1.6, 2], [W + 1.2, 2], [W + 1.2, Z - 1.6]); return ccw(out); };
  const step = lite ? 2 : 1, core = rrect(2 * W - 1.2, 2 * Z - 3.6, 0.6, 1); wall(B.glass, core, BASE, TOP, { tileW: 20, tileH: F * 8, v0: BASE }); for (let f = 0; f <= N; f += step) { const y = BASE + f * F, P = plan(f), big = f % 5 === 0, Q = big ? grow(P, 0.35) : P; sweep(B.edge, Q, y - 0.3, lite ? flatEdge(big ? 1.2 : 0.7) : big ? [[-0.6, 0], [0, 0.15], [0, 1.1], [-0.4, 1.25]] : slim); lid(B.edge, grow(Q, -0.3), y + 0.3); lid(B.under, Q, y - 0.28, false); if (!lite && f < N) wall(B.rail, grow(P, -0.15), y + 0.35, y + 1.4); }
  box(B.slot, W - 1.4, BASE, -1, 0.6, TOP - BASE, 6); for (let f = 0; f < N; f += lite ? 3 : 2) greens(B, [[W - 0.1, -1 + (f % 4 ? 1.2 : -1.2)]], BASE + f * F + 0.2, 1, true); if (!lite) for (const x of [-18.2, -6, 6.2, 18.4]) for (const s of [1, -1]) box(B.white, x, BASE, s * (Z - 0.4), 0.4, TOP - BASE, 1.6);
  // roof deck
  const R = rrect(2 * W + 4.6, 2 * Z + 4.4, 3, lite ? 2 : 6); sweep(B.white, R, TOP + 2.6, [[-1.4, 0], [0, 0.6], [0, 1.6], [-0.4, 2]]); lid(B.white, R, TOP + 2.7, false); lid(B.deck, R, TOP + 4.3); wall(B.glass, grow(R, -4), TOP, TOP + 2.8); wall(B.rail, grow(R, -0.4), TOP + 4.3, TOP + 6); wall(B.lit, rrect(30, 13, 2, 3, -4, -2), TOP + 4.3, H - 2.6); sweep(B.white, rrect(33, 16, 4, lite ? 2 : 6, -4, -2), H - 2.8, flatEdge(0.9)); lid(B.roof, rrect(33, 16, 4, lite ? 2 : 6, -4, -2), H - 1.9);
  const q = lite ? 5 : 14, curl: V[] = Array.from({ length: q + 1 }, (_, i) => { const a = Math.PI * (1.05 - (i / q) * 1.1); return [12 + 6.5 * Math.cos(a), TOP + 4.4 + (H - TOP - 5) * Math.max(0, Math.sin(a)), -1]; }); strip(B.white, curl, 13, 0.7, [0, 0, 1]); greens(B, grow(R, -2), TOP + 4.3, 0.9, true);
  // amenity floor among palms, then the mesh box
  wall(B.lit, rrect(45, 23, 2, 3), POD, BASE - 0.3); const pod = rrect(62, 42, 6, lite ? 3 : 8); wall(B.mesh, grow(pod, -0.3), 7, POD); wall(B.glow, grow(pod, -2), 0, 7); lid(B.under, pod, 7, false); sweep(B.white, pod, 6.6, flatEdge(0.7)); sweep(B.white, grow(pod, 0.2), POD - 0.4, flatEdge(1.1)); lid(B.deck, pod, POD + 0.4); slats(B, pod, 7, () => POD, lite ? 12 : 5.6, 0.35, () => 'white');
  const c = grow(pod, 0.35).filter(([x, z]) => x > 24 && z > 13).sort((a, b) => a[0] - b[0]); for (let i = 0; i + 1 < c.length; i++) { const a = c[i], b = c[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k: V = [-(b[1] - a[1]) / l, 0, (b[0] - a[0]) / l]; quad(B.glow, [a[0], 7.4, a[1]], [b[0], 7.4, b[1]], [b[0], POD - 0.6, b[1]], [a[0], POD - 0.6, a[1]], k, k, k, k, [i * 0.1, 0], [i * 0.1 + 0.1, 0], [i * 0.1 + 0.1, 0.8], [i * 0.1, 0.8]); }
  greens(B, grow(pod, -2), POD + 0.4, 1.3, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, -27 + i * 5, POD + 0.4, i % 2 ? 17.6 : -17.6, 5 + (i % 3), i); greens(B, grow(pod, 6), 0, 1.9, lite); return assemble(B, M, skyward(H));
}
