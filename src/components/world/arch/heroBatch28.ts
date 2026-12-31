// @ts-nocheck
// Twenty-eighth batch of hand-built towers: Vita at Grove Isle, 2200 Brickell and Seven Park.
// Worked out from published views of each building and an aerial photo of its lot. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { grow, wall, lid, sweep, box, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { floors, flatEdge } from './heroBatch3';
import { buffers, strip } from './heroBatch5';
import { rect, posts, tree, pave, PAVE } from './heroBatch21';
import { palms, bushes, side } from './heroFaces';

/** A soft curve through points, `k` steps between each two. */
const curve = (P: Pt[], k: number): Pt[] => { const o: Pt[] = []; for (let i = 0; i + 1 < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k, f = (n: number) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3); o.push([f(0), f(1)]); } } o.push(P[P.length - 1]); return o; };

/* Vita at Grove Isle, Coconut Grove (CallisonRTKL). A low half-ring that follows the round north-east end of the island, outside the three older towers. Broad white
 * bands and dark glass alternate up five floors; above them the homes on top step back behind terraces with pools, under one long curved roof of planting.
 * Outline traced from an aerial photo of the finished building. Front (+z) looks out over the bay, to the north-east; the marina end is at +x. */
export function createVita({ night = false, lite = false } = {}) {
  const G0 = 4.4, F = 3.7, N = 5, TOP = G0 + N * F, M = {
    ...common(night), glass: glazing(night, { top: '#39434a', bottom: '#7d8a8e', mullion: '#b9b4aa', seed: 2801 }), edge: std({ color: 0xf4f1ea, roughness: 0.55 }), under: std({ color: 0xdcd6ca, roughness: 0.8 }), white: std({ color: 0xf1eee7, roughness: 0.75 }), pave: PAVE(), lawn: std({ color: 0x6f9150, roughness: 0.95 }), wood: std({ color: 0x9c7450, roughness: 0.8 }), sand: std({ color: 0xc3b69e, roughness: 0.9 }),
  };
  const B = buffers('white', 'pave', 'lawn', 'wood', 'sand'), k = lite ? 2 : 6, r = Math.SQRT1_2;
  // metres east and north of the middle of the half-ring, turned so that the bay side is in front
  const t = (P: Pt[]) => curve(P.map(([e, n]) => [(n - 90 - (e - 62)) * r, (n - 90 + e - 62) * r] as Pt), k);
  const out = t([[-17, 137], [0, 153], [27, 167], [53, 171], [80, 169], [107, 157], [131, 136], [147, 109], [154, 85], [152, 59], [144, 32], [132, 13]]), inn = t([[2, 113], [20, 130], [47, 141], [74, 141], [99, 131], [115, 115], [124, 95], [124, 75], [121, 55], [115, 36], [113, 25], [113, 20]]);
  const mix = (a: number): Pt[] => out.map((p, i) => [p[0] + (inn[i][0] - p[0]) * a, p[1] + (inn[i][1] - p[1]) * a] as Pt), band = (a: number, b: number, c = 0): Pt[] => { const x = mix(a), y = mix(b); return ccw([...x.slice(c, x.length - c), ...y.slice(c, y.length - c).reverse()]); };
  const P = band(0, 1), thick: Pt[] = [[0, 0], [0.1, 0.25], [0.1, 1.05], [0, 1.25]];
  wall(B.glass, band(0.14, 0.9), 0, G0, { tileW: 14, tileH: F * 8 }); posts(B.white, band(0.05, 0.95), 0, G0, 8, 0.9, 0.9);
  for (let i = 0; i <= N; i++) { const y = G0 + i * F; sweep(B.edge, P, y - 0.45, thick); lid(B.under, grow(P, -0.1), y - 0.42, false); lid(i === N ? B.deck : B.edge, grow(P, -0.1), y + 0.35); if (i < N) { wall(B.glass, grow(P, -2.7), y + 0.35, y + F - 0.4, { tileW: 14, tileH: F * 8, v0: G0 }); if (!lite) posts(B.white, grow(P, -1.6), y + 0.35, y + F - 0.4, 9.2, 0.3, 1.2); } }
  // homes on the roof, with terraces and pools on the bay side
  const top = band(0.36, 0.93, 1), roof = band(0.3, 0.98, 1); wall(B.glass, top, TOP + 0.35, TOP + 4, { tileW: 14, tileH: F * 8 }); if (!lite) posts(B.white, grow(top, 0.15), TOP + 0.35, TOP + 4, 7, 1.7, 0.4); sweep(B.edge, roof, TOP + 3.9, flatEdge(0.9)); lid(B.under, roof, TOP + 3.95, false); lid(B.lawn, grow(roof, -0.6), TOP + 4.9);
  const e = mix(0.16), n = e.length, step = lite ? 3 : 4; for (let i = step; i < n - 2; i += step) { const [x, z] = e[i], q = out[i], w = mix(0.24)[Math.min(n - 1, i + (lite ? 1 : 2))]; box(B.pool, x, TOP + 0.35, z, 3.4, 0.25, 3.4); box(B.white, w[0], TOP + 0.35, w[1], 0.4, 2.2, 0.4); }
  const inside = mix(0.62); bushes(B, lite ? 14 : 80, (i) => { const [x, z] = inside[Math.floor((i * 7.3) % n)]; return [x + ((i * 3.7) % 9) - 4.5, z + ((i * 5.3) % 7) - 3.5]; }, TOP + 4.8, 0.8); bushes(B, lite ? 8 : 34, (i) => mix(0.06)[Math.floor((i * n) / (lite ? 8 : 34))], TOP + 0.5, 0.8);
  // shore walk, planting and pool between the building and the sea wall
  const shore = grow(P, 0), far = out.map((p, i) => { const a = inn[i], l = Math.hypot(p[0] - a[0], p[1] - a[1]); return [p[0] + ((p[0] - a[0]) / l) * 13, p[1] + ((p[1] - a[1]) / l) * 13] as Pt; }), belt = (a: number, b: number): Pt[] => { const f = (u: number) => out.map((p, i) => [p[0] + (far[i][0] - p[0]) * u, p[1] + (far[i][1] - p[1]) * u] as Pt); return ccw([...f(b), ...f(a).reverse()]); };
  lid(B.lawn, belt(-0.6, 0.72), 0.25); lid(B.pave, belt(0.72, 0.94), 0.3); wall(B.sand, belt(0.94, 1), -1.5, 0.6); lid(B.sand, belt(0.94, 1), 0.6);
  bushes(B, lite ? 18 : 110, (i) => { const j = Math.floor((i * 5.7) % n), u = 0.12 + ((i * 0.37) % 0.5); return [out[j][0] + (far[j][0] - out[j][0]) * u, out[j][1] + (far[j][1] - out[j][1]) * u]; }, 0.25, 1.6); palms(B, lite ? 10 : 30, (i) => { const j = Math.min(n - 1, Math.floor(((i + 0.5) * n) / (lite ? 10 : 30))); return [out[j][0] + (far[j][0] - out[j][0]) * 0.62, out[j][1] + (far[j][1] - out[j][1]) * 0.62]; }, 0.25, 7.5);
  return assemble(B, M, skyward(TOP + 5));
}

/* 2200 Brickell. A long five-floor building behind the trees of Brickell Avenue. Thin bronze-edged balconies with glass railings run its whole length, broken into bays by
 * white piers, round columns and dark upright panels. A plain white frame rises through the middle and stands open above the roof, which is one long planted garden.
 * Outline from an aerial photo of the building going up. Front (+z) is Brickell Avenue, to the south-east; north-east is at +x. */
export function create2200Brickell({ night = false, lite = false } = {}) {
  const G0 = 5.2, F = 3.45, N = 4, TOP = G0 + N * F, X = 55, Z = 21, W = 13.6, M = {
    ...common(night), glass: glazing(night, { top: '#4d5a62', bottom: '#a39d90', mullion: '#d8d2c6', seed: 2802 }), edge: std({ color: 0xb59c7c, roughness: 0.5, metalness: 0.25 }), under: std({ color: 0xd9d0c0, roughness: 0.8 }), white: std({ color: 0xf2f0ea, roughness: 0.75 }), dark: std({ color: 0x4b3b32, roughness: 0.75 }), wood: std({ color: 0x8f6b4a, roughness: 0.8 }), pave: PAVE(), lawn: std({ color: 0x67894b, roughness: 0.95 }), cloth: std({ color: 0xf1ede4, roughness: 0.9 }),
  };
  const B = buffers('white', 'dark', 'wood', 'pave', 'lawn', 'cloth'), S = { f: side(0, Z, 0), b: side(0, -Z, 180), r: side(X, 0, 90), l: side(-X, 0, -90) }, P = rect(-X, X, -Z, Z), thin: Pt[] = [[0, 0], [0.04, 0.12], [0.04, 0.36], [0, 0.46]];
  wall(B.glass, grow(P, -3), 0, G0, { tileW: 12, tileH: F * 8 }); wall(B.glow, grow(P, -3.4), 0.3, G0 - 0.5); posts(B.white, grow(P, -1.6), 0, G0, 9, 0.8, 0.8);
  floors(B, { plan: () => P, y0: G0, y1: TOP, F, lite, back: 2.6, tileW: 13, prof: thin });
  // piers, columns and dark panels between the homes; the balconies stop at the dark ones
  for (const [s, L] of [[S.f, X], [S.b, X], [S.r, Z], [S.l, Z]]) { const n = Math.round((2 * L) / 5.4); for (let i = 1; i < n; i++) { const u = -L + (i * 2 * L) / n; if (s === S.f && Math.abs(Math.abs(u) - W) < 2) continue; if (i % 4 === 2) s.bx(B.dark, u, G0, -1.2, 1.1, TOP - G0, 2.6); else s.bx(B.white, u, G0, -2.1, i % 2 ? 0.75 : 1.3, TOP - G0, i % 2 ? 0.75 : 0.9); } }
  // white frame, standing clear of the roof
  for (const t of [1, -1]) S.f.bx(B.white, t * W, 0, -0.4, 1.7, TOP + 5.2, 3.6); S.f.bx(B.white, 0, TOP + 3.8, -0.4, W * 2 + 1.7, 1.5, 3.6);
  // roof garden: hedge and railing round the edge, planted beds, pools, pergolas
  sweep(B.white, P, TOP - 0.35, flatEdge(0.75)); lid(B.deck, grow(P, -0.1), TOP + 0.4); wall(B.rail, grow(P, -1), TOP + 0.4, TOP + 1.7); for (const [x, z, w, d] of [[0, Z - 0.6, 2 * X - 1, 0.9], [0, -Z + 0.6, 2 * X - 1, 0.9], [X - 0.6, 0, 0.9, 2 * Z - 1], [-X + 0.6, 0, 0.9, 2 * Z - 1]]) box(B.leaf, x, TOP + 0.4, z, w, 0.6, d);
  for (const [x, z, w, d] of [[-30, 2, 34, 9], [31, -3, 32, 9], [0, -13, 40, 6]]) box(B.lawn, x, TOP + 0.4, z, w, 0.3, d); box(B.pool, 0, TOP + 0.4, 6, 19, 0.35, 6.5); box(B.pool, 36, TOP + 0.4, 9, 12, 0.35, 4); for (const [x, z, w, d] of [[-14, -4, 12, 8], [22, -12, 14, 6], [-42, -10, 10, 7]]) { box(B.white, x, TOP + 0.4, z, w, 3.1, d); box(B.roof, x, TOP + 3.5, z, w + 0.8, 0.3, d + 0.8); }
  for (const [x, z] of [[-45, 13], [-24, 13], [20, 13], [46, 13], [46, -14]]) { box(B.wood, x, TOP + 3.1, z, 8, 0.25, 5); for (const s of [1, -1]) for (const t of [1, -1]) box(B.wood, x + s * 3.7, TOP + 0.4, z + t * 2.2, 0.25, 2.7, 0.25); }
  if (!lite) for (let i = 0; i < 10; i++) box(B.cloth, -9 + i * 2, TOP + 0.4, 11.4, 0.9, 0.5, 2);
  palms(B, lite ? 10 : 34, (i) => [-51 + i * (lite ? 11 : 3.1), i % 3 ? (i % 2 ? 4 : -7) : 15], TOP + 0.4, 5); bushes(B, lite ? 12 : 90, (i) => [-51 + ((i * 41.7) % 102), -16 + ((i * 11.3) % 31)], TOP + 0.5, 1.2);
  // street trees and gardens
  pave(B, -X - 5, X + 5, -Z - 4, Z + 14); box(B.lawn, 0, 0, Z + 5.5, 2 * X, 0.25, 6.5); box(B.pave, 0, 0.1, Z + 5, 9, 0.25, 9); if (!lite) for (let i = 0; i < 15; i++) tree(B, -51 + i * 7.3 + (i === 7 ? 4 : 0), Z + 6 + (i % 3), 7 + (i % 2) * 2, i); palms(B, lite ? 6 : 12, (i) => [-48 + i * (lite ? 19 : 8.7), Z + 10.5], 0.2, 7.5); bushes(B, lite ? 14 : 80, (i) => [-54 + ((i * 47.3) % 108), Z + 3 + ((i * 2.9) % 5)], 0.2, 1.4);
  return assemble(B, M, skyward(TOP + 5));
}

/* Seven Park, Hallandale Beach. Two wings that meet at a bend and follow the two streets of a cut-off corner lot: a bar along SE 7th Street with a tall ribbed brown wall at its end, and a
 * shorter wing along the slanting road. Dark rounded frames gather the end balconies in twos and threes, solar panels cover the roof, and a low block with the pool deck and lawns
 * fills the corner behind. From the project's own rendering, which looks west. Front (+z) is the garden side, to the south; east is at +x. */
export function createSevenPark({ night = false, lite = false } = {}) {
  const G0 = 4.6, F = 3.15, N = 7, TOP = G0 + N * F, M = {
    ...common(night), glass: glazing(night, { top: '#4e565b', bottom: '#a49d92', mullion: '#cfc8bb', seed: 2803 }), edge: std({ color: 0xd8d3c9, roughness: 0.7 }), under: std({ color: 0xcfc8bb, roughness: 0.8 }), white: std({ color: 0xe3dfd6, roughness: 0.8 }), brown: std({ color: 0x9a7b62, roughness: 0.85 }), rib: std({ color: 0x86684f, roughness: 0.85 }), frame: std({ color: 0x453a36, roughness: 0.6 }), panel: std({ color: 0x20262e, roughness: 0.35, metalness: 0.3 }), top: std({ color: 0xc9c8c4, roughness: 0.9 }), pave: PAVE(), lawn: std({ color: 0x6d9a48, roughness: 0.95 }), cloth: std({ color: 0xf1ede4, roughness: 0.9 }), wood: std({ color: 0x9c7450, roughness: 0.8 }),
  };
  const B = buffers('white', 'brown', 'rib', 'frame', 'panel', 'top', 'pave', 'lawn', 'cloth', 'wood'), P = ccw([[-49, -40], [9, -40], [9, -23], [-41.5, -23], [-65, 9.4], [-78, 0]] as Pt[]);
  const T = (Math.atan2(40, 29) * 180) / Math.PI, S = { s: side(-16, -23, 0), n: side(-20, -40, 180), e: side(9, -31.5, 90), g: side(-53.25, -6.8, T), o: side(-63.5, -20, 180 + T), w: side(-71.5, 4.7, T - 90) };
  // shops and lobby at street level, then seven floors of balconies
  wall(B.glass, grow(P, -1.6), 0, G0, { tileW: 12, tileH: F * 8 }); posts(B.brown, grow(P, -0.8), 0, G0, 7.5, 1, 1); floors(B, { plan: () => P, y0: G0, y1: TOP, F, lite, back: 1.7, tileW: 11, prof: flatEdge(0.5) }); if (!lite) posts(B.white, grow(P, -1.4), G0, TOP, 4.9, 1.7, 0.5);
  sweep(B.white, P, TOP - 0.35, flatEdge(1.7)); lid(B.top, grow(P, -0.1), TOP + 0.6); lid(B.under, P, TOP - 0.34, false);
  // ribbed end walls
  const ribs = (s, u: number, w: number, y0 = 0, y1 = TOP + 1.5) => { s.bx(B.brown, u, y0, 0.1, w, y1 - y0, 1.6); if (!lite) for (let y = y0 + 0.5; y < y1 - 0.2; y += 0.9) s.bx(B.rib, u, y, 0.95, w, 0.16, 0.14); }; ribs(S.e, 0, 11.4); ribs(S.w, 0, 9); ribs(S.s, -23.5, 4); ribs(S.n, 27, 5);
  // dark frames round pairs of balconies
  const loop = (s, u0: number, u1: number, a: number, b: number) => { const y0 = G0 + a * F - 0.2, y1 = G0 + b * F - 0.1, r = 1.5, q = lite ? 1 : 4, L = []; for (const [x, y, z] of [[u1 - r, y1 - r, 0], [u0 + r, y1 - r, 90], [u0 + r, y0 + r, 180], [u1 - r, y0 + r, 270]]) for (let i = 0; i <= q; i++) { const v = ((z + (90 * i) / q) * Math.PI) / 180; L.push(s.p(x + r * Math.cos(v), y + r * Math.sin(v), 0.35)); } L.push(L[0]); strip(B.frame, L, 1.5, 0.75, s.n); };
  for (const [a, b, w] of [[5, 7, 13], [3, 5, 9], [1, 3, 13]]) { loop(S.s, 25 - w, 24.6, a, b); loop(S.n, -28.6, -29 + w, a, b); } loop(S.g, -17, -2, 4, 7); loop(S.g, -17, -5, 2, 4); loop(S.o, 3, 21, 4, 7); loop(S.o, 8, 21, 1, 4);
  // roof: rows of solar panels and stair rooms
  const rows = (x: number, z: number, dx: number, dz: number, n: number) => { for (let i = 0; i < n; i++) for (const j of lite ? [0] : [-1, 0, 1]) box(B.panel, x + dx * i - dz * j * 1.5, TOP + 0.7, z + dz * i + dx * j * 1.5, lite ? 1.4 : 1.1, 0.5, lite ? 4.5 : 1.1); }; rows(-34, -32, 1.6, 0, 22); rows(-52, -24, -0.94, 1.3, 14);
  box(B.brown, -42, TOP + 0.5, -33, 8, 3.6, 6); box(B.brown, -70, TOP + 0.5, 0, 6, 3.2, 5); box(B.white, 4, TOP + 0.5, -31, 5, 1.7, 8);
  // low block with the pool deck, a lawn along its east end and a dark frame on its wall
  const x0 = -46, x1 = 4, z0 = -13, z1 = 9, H = 7.6, C = rect(x0, x1, z0, z1), E = side(x1, -2, 90), d = side(-20, z1, 0); wall(B.white, C, 0, H); lid(B.pave, C, H); wall(B.rail, grow(C, -0.3), H, H + 1.2); loop({ ...E, p: (u, y, k) => E.p(u, y - 2.6, k) }, -9.4, 9.4, 0.45, 1.75); d.bx(B.brown, 20.5, 0, 0.1, 7, H + 2.6, 1.6); box(B.brown, 0.8, 0, 6.2, 6, H + 2.6, 5.4);
  box(B.lawn, -2, H, -4.5, 9, 0.25, 15); box(B.panel, -1.5, H + 0.2, -8, 3, 0.1, 3); box(B.pool, -17, H, -1.5, 15, 0.3, 7); box(B.pool, -28, H, -1.5, 3.4, 0.35, 3.4); box(B.lawn, -38, H, -2, 12, 0.3, 17); for (let i = 0; i < (lite ? 2 : 5); i++) box(B.wood, -34 - i * (lite ? 6 : 2.3), H + 0.3, -2, 0.7, 0.8, 12);
  if (!lite) for (let i = 0; i < 9; i++) { box(B.cloth, -24 + i * 1.9, H, 4, 0.9, 0.5, 2); if (i < 3) { box(B.cloth, -31 + i * 0.1, H + 2.4, -8 + i * 5, 3, 0.2, 3); box(B.wood, -31, H, -8 + i * 5, 0.2, 2.4, 0.2); } }
  // garden between the block and the bar, street trees
  lid(B.pave, ccw([[-52, -45], [13, -45], [13, 11], [-82, 11], [-82, 0]] as Pt[]), 0.08); box(B.lawn, -18, 0, -18, 46, 0.3, 7); bushes(B, lite ? 10 : 60, (i) => [-40 + ((i * 17.3) % 44), -20.6 + ((i * 2.3) % 5)], 0.2, 1.7); palms(B, lite ? 5 : 14, (i) => [-38 + i * (lite ? 9 : 3), -18 + (i % 2) * 2], 0.2, 9); palms(B, lite ? 4 : 10, (i) => [-30 + i * (lite ? 7 : 2.7), i % 2 ? 7 : -9.5], H, 4.6); bushes(B, lite ? 8 : 40, (i) => [-44 + ((i * 11.9) % 46), i % 2 ? 7.8 : -11.8], H, 1); if (!lite) for (let i = 0; i < 9; i++) tree(B, -44 + i * 6.6, -43, 6.5, i); palms(B, lite ? 3 : 7, (i) => [10.8, -38 + i * (lite ? 16 : 7)], 0, 8);
  return assemble(B, M, skyward(TOP + 4));
}
