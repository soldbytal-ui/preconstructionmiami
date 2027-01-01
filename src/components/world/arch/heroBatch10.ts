// @ts-nocheck
// Tenth batch of hand-built towers: 600 Miami Worldcenter, 14ROC, Banyan Tree Residences, Shorecrest and The Berkeley. Worked out
// from the developers' published renderings; heights and storeys come from our listing data. Metres, y up, front toward +z.
// Illustrations, not surveyed geometry.
import { quad, tri, rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, cap, greens } from './heroBatch3';
import { buffers, strip, slats } from './heroBatch5';

type V = [number, number, number];
const slim: Pt[] = [[-0.5, 0], [0, 0.1], [0, 0.55], [-0.35, 0.65]];
const fillet = (P: [number, number, number][], n: number): Pt[] => ccw(P.flatMap(([x, z, r], i) => {
  const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], la = Math.hypot(a[0] - x, a[1] - z), lb = Math.hypot(b[0] - x, b[1] - z), ka = Math.min(r, la * 0.48) / la, kb = Math.min(r, lb * 0.48) / lb, p = [x + (a[0] - x) * ka, z + (a[1] - z) * ka], q = [x + (b[0] - x) * kb, z + (b[1] - z) * kb];
  return Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = 1 - t; return [p[0] * s * s + 2 * x * s * t + q[0] * t * t, p[1] * s * s + 2 * z * s * t + q[1] * t * t] as Pt; });
}));
const flat = (b, a: V, c: V, d: V, e: V) => { const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(...n) || 1, m = n.map((v) => v / L) as V; quad(b, a, c, d, e, m, m, m, m); };

/* 600 Miami Worldcenter (Revuelta). A charcoal slab whose street corner is rounded off and wrapped in broad white balconies, with
 * smaller white balconies scattered along both sides, a lower twin set behind it, and a tall glass lobby under a curved white canopy. */
export function createSixHundredWorldcenter({ night = false, lite = false } = {}) {
  const H = 100, POD = 10.4, TOP = 97.2, N = 28, F = (TOP - POD) / N, n = lite ? 3 : 9, M = {
    ...common(night), glass: glazing(night, { top: '#5a7182', bottom: '#a9b4ba', mullion: '#42494f', seed: 541 }), edge: std({ color: 0xf4f5f6, roughness: 0.42 }), under: std({ color: 0xc3c7ca, roughness: 0.65 }), dark: std({ color: 0x4a5056, roughness: 0.75 }), clip: glazing(night, { top: '#b9d0dc', bottom: '#dfe9ed', mullion: '#e4ebee', seed: 542 }), lobby: glazing(night, { top: '#e2c79a', bottom: '#f6e3bd', mullion: '#8b8f92', seed: 543, lit: night ? 0.9 : 0.4 }),
  };
  const B = buffers('dark', 'clip', 'lobby');
  const mass = (x0, x1, hz, top, r, seed) => {
    const P = fillet([[x0, hz, 0.6], [x1, hz, r], [x1, -hz, r * 0.6], [x0, -hz, 0.6]], n), w = x1 - x0; wall(B.glass, P, POD, top, { tileW: 15, tileH: F * 8, v0: POD }); lid(B.deck, P, top);
    // charcoal piers between the windows
    if (!lite) for (const s of [1, -1]) for (let i = 0; i <= Math.floor((w - r) / 3.9); i++) box(B.dark, x0 + 0.8 + i * 3.9, POD, s * hz, i % 3 ? 0.9 : 1.7, top - POD, 0.5);
    const corner = fillet([[x1 - r - 7, hz + 1.7, 0.5], [x1 + 1.7, hz + 1.7, r + 1.5], [x1 + 1.7, -2, 0.5], [x1 - r - 7, -2, 0.5]], n);
    for (let y = POD, f = 0; y < top - 1; y += F * (lite ? 2 : 1), f++) {
      sweep(B.edge, corner, y - 0.35, lite ? [[0, 0], [0, 1.7]] : [[-0.6, 0], [0, 0.15], [0, 1], [-0.3, 1.1]]); lid(B.edge, corner, y + 0.25); lid(B.under, corner, y - 0.33, false); if (!lite) wall(B.clip, grow(corner, -0.12), y + 0.7, y + 1.5);
      // scattered balconies: two rhythms that slide past each other
      for (const s of [1, -1]) for (let i = 0; i < Math.floor((w - r - 8) / 7.8); i++) { const k = (f * 3 + i * 2 + seed) % 5, L = [7.2, 4.4, 7.2, 3.4, 5.4][k], x = x0 + 4.4 + i * 7.8 + [0, 1.3, 0, -1.6, 0.8][k]; box(B.edge, x, y - 0.35, s * (hz + 0.85), L, lite ? 1.5 : 0.55, 1.8); if (!lite) box(k % 2 ? B.clip : B.edge, x, y + 0.2, s * (hz + 1.68), L, 0.95, 0.12); }
      if (!(f % 2) || !lite) box(B.edge, x1 + 0.8, y - 0.35, -hz * 0.55, 1.7, lite ? 1.5 : 1.1, hz * 0.62);
    }
    sweep(B.edge, grow(P, 1.9), top - 0.6, [[-3, 0], [-0.4, 0.1], [0, 0.6], [0, 1.9], [-0.7, 2.7], [-2.2, 2.8]]); lid(B.under, grow(P, 1.5), top - 0.58, false); lid(B.deck, grow(P, 0), top + 0.4); return P; };
  mass(-11.6, 33.7, 15.6, TOP, 9, 0); mass(-34, -14.4, 14.2, 88.4, 5, 2); box(B.dark, -13, POD, -1, 4.4, 76, 20); box(B.dark, 8, TOP, -3, 14, H - TOP + 1.6, 9); box(B.dark, -25, 88.4, -2, 8, 4, 8);
  // the double-height base and its canopy
  const G = fillet([[-36, 16.6, 1], [35, 16.6, 10], [35, -16.6, 5], [-36, -16.6, 1]], n); wall(B.lobby, grow(G, -3), 0, POD - 1.4, { tileW: 26, tileH: 42 }); sweep(B.edge, grow(G, 1.6), POD - 4.3, [[-4, 0], [-0.3, 0.1], [0, 0.6], [0, 1.9], [-0.4, 2.4], [-3, 2.5]]); lid(B.under, grow(G, 1.4), POD - 4.28, false); sweep(B.edge, grow(G, 0.6), POD - 1.1, flatEdge(1.3)); lid(B.edge, grow(G, 0.5), POD + 0.1); slats(B, grow(G, -1), 0, () => POD - 1, lite ? 14 : 7.4, 1.1, () => 'dark');
  box(B.pool, 2, TOP + 0.5, 9, 18, 0.3, 4); greens(B, grow(G, 5), 0, 1.4, true); if (!lite) for (let i = 0; i < 22; i++) palm(B.leaf, B.trunk, i < 14 ? -30 + i * 4.8 : 41, 0, i < 14 ? 22.5 : 16 - (i - 14) * 4.6, 7.5 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* 14ROC (RSP Architects). A square, pale tower ruled with fine vertical piers, a run of blue glass balconies climbing one side, open
 * balconies cut into its corner, a beige louvred box on the roof, and under it all a faceted base like a cut stone. */
export function create14ROC({ night = false, lite = false } = {}) {
  const H = 108.5, POD = 17, TOP = 98.6, W = 28, D = 26, N = 26, F = (TOP - POD) / N, hw = W / 2, hz = D / 2, c = 5.2, M = {
    ...common(night), glass: glazing(night, { top: '#33424d', bottom: '#77848b', mullion: '#c9c0ae', seed: 551 }), edge: std({ color: 0xece5d8, roughness: 0.6 }), under: std({ color: 0x8c8377, roughness: 0.7 }), pier: std({ color: 0xefe7d9, roughness: 0.6 }), blue: glazing(night, { top: '#5fa0c4', bottom: '#a9d2e2', mullion: '#8fc0d6', seed: 552 }), louvre: std({ color: 0xd3bd97, roughness: 0.6 }), stone: std({ color: 0xcbab7c, metalness: 0.3, roughness: 0.4, side: 2 }), shade: std({ color: 0x57524d, metalness: 0.3, roughness: 0.5, side: 2 }),
  };
  const B = buffers('pier', 'blue', 'louvre', 'stone', 'shade'), P = ccw([[-hw, hz], [hw - c, hz], [hw - c, hz - c], [hw, hz - c], [hw, -hz], [-hw, -hz]]), full = rrect(W + 0.7, D + 0.7, 0.05, 1);
  wall(B.glass, P, POD, TOP, { tileW: 15, tileH: F * 8, v0: POD }); lid(B.deck, full, TOP + 0.5); box(B.pier, hw - 0.5, POD, hz - 0.5, 1, TOP - POD, 1);
  const put = (x, z, w, d) => box(B.pier, x, POD - 1, z, w, TOP - POD + 1.8, d), g = lite ? 3.5 : 1.75;
  for (let x = -hw; x <= hw - c + 0.01; x += g) if (Math.abs(x + 2.6) > 5.6) put(x, hz + 0.1, lite ? 1.1 : 0.72, 0.6); for (let x = -hw; x <= hw + 0.01; x += g) put(x, -hz - 0.1, lite ? 1.1 : 0.72, 0.6);
  for (const s of [1, -1]) for (let z = -hz; z <= (s > 0 ? hz - c : hz) + 0.01; z += g) put(s * (hw + 0.1), z, 0.6, lite ? 1.1 : 0.72);
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = POD + f * F; sweep(B.edge, P, y - 0.3, [[0.12, 0], [0.12, f % 2 ? 0.45 : 0.85]]); if (f === N) continue; box(B.edge, hw - c / 2 + 0.4, y - 0.3, hz - c / 2 + 0.4, c + 0.8, 0.5, c + 0.8); if (!lite) { box(B.rail, hw + 0.7, y + 0.2, hz - c / 2, 0.08, 1.1, c + 1); box(B.rail, hw - c / 2, y + 0.2, hz + 0.7, c + 1, 1.1, 0.08); }
    for (let i = 0; i < 3; i++) { if (f > N - 3 + i || (f + i) % 5 === 4) continue; const x = -6.6 + i * 3.9; box(B.blue, x, y - 0.3, hz + 0.95, 3, lite ? 3.2 : 1.5, 1.9); if (!lite) box(B.edge, x, y - 0.35, hz + 0.95, 3.1, 0.25, 2); } }
  sweep(B.edge, full, TOP - 0.4, flatEdge(1.7));
  // the louvred box over the corner, and a lower step beside it
  const lb = (x, z, w, d, h) => { const Q = rrect(w, d, 0.05, 1, x, z); wall(B.louvre, grow(Q, -0.5), TOP, TOP + h - 0.4); lid(B.louvre, Q, TOP + h - 0.3); sweep(B.louvre, Q, TOP + h - 1, flatEdge(0.8)); slats(B, Q, TOP + 0.6, () => TOP + h - 0.4, lite ? 2.4 : 0.8, lite ? 1.2 : 0.4, () => 'louvre'); }; lb(3.6, 0, 20.4, D - 0.4, H - TOP); lb(-10, -4, 6.8, 17, 5.4);
  // the faceted base: three uneven outlines joined by flat facets
  const o = (k: number[], y, s) => k.map((r, i) => { const a = (i / k.length) * Math.PI * 2 + s; return [Math.cos(a) * r, y + Math.sin(i * 2.4) * (y > 2 && y < 16 ? 1.8 : 0), Math.sin(a) * r * 0.94] as V; }), R = [o([20.5, 23, 21, 23, 20.5, 23, 21, 23, 20.5], 0, 0.3), o([22.5, 26.5, 23, 26, 22.5, 26.5, 23, 26, 23], 9.8, 0.1), o([20, 23.5, 20.5, 23, 20, 23.5, 20, 23.5, 20.5], 16.6, 0.3)];
  for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const j = (i + 1) % 9, warm = (i + k) % 9, b = warm < 4 ? B.stone : B.shade; flat(b, R[k][j], R[k][i], R[k + 1][i], R[k + 1][i]); flat(b, R[k][j], R[k + 1][i], R[k + 1][j], R[k + 1][j]); }
  lid(B.deck, ccw(R[2].map(([x, , z]) => [x, z] as Pt)), 16.6); wall(B.glow, rrect(W - 4, D - 4, 0.1, 1), 16.6, POD + 0.2); greens(B, rrect(W + 7, D + 7, 3, 2), 16.7, 0.9, true); greens(B, rrect(56, 52, 6, 3), 0, 1.7, lite); return assemble(B, M, skyward(H));
}

/* Banyan Tree Residences, West Palm Beach (OMA). Two rounded wings in cream that fold into a deep V, floor upon floor of planted
 * terrace; white ribs branch like a tree at the fold and the corners. The taller wing ends in a tilted roof; the base is an open white
 * frame full of planting. */
export function createBanyanTree({ night = false, lite = false } = {}) {
  const H = 87.8, POD = 20, N = 19, F = 3.42, LOW = POD + 16 * F, HIGH = POD + 17 * F, n = lite ? 2 : 6, M = {
    ...common(night), glass: glazing(night, { top: '#8c9da2', bottom: '#d9cdb8', mullion: '#e8dcc6', seed: 561 }), edge: std({ color: 0xf7efe1, roughness: 0.45 }), under: std({ color: 0xdac7a6, roughness: 0.65 }), soffit: std({ color: 0xf2e6d0, roughness: 0.6, emissive: 0xe8d2ac, emissiveIntensity: 0.35, side: 2 }), rib: std({ color: 0xfaf5ea, roughness: 0.45 }), clip: glazing(night, { top: '#cfe2e4', bottom: '#e8f0ec', mullion: '#e2ebe8', seed: 562 }), bronze: std({ color: 0xa98b5d, metalness: 0.2, roughness: 0.55 }), shop: glazing(night, { top: '#9aa19a', bottom: '#e6cfa3', mullion: '#cdbb98', seed: 563, lit: night ? 0.6 : 0.15 }),
  };
  const B = buffers('rib', 'clip', 'bronze', 'shop', 'soffit');
  const both: Pt[] = fillet([[-23.5, 20, 6], [-11, 21.5, 3], [-2, 5.5, 1.4], [8, 21.5, 3], [23.5, 21.5, 7], [23.5, -21.5, 6], [-23.5, -21.5, 6]], n), right: Pt[] = fillet([[-2, 5.5, 1.4], [8, 21.5, 3], [23.5, 21.5, 7], [23.5, -21.5, 6], [-2, -21.5, 1]], n), prof: Pt[] = lite ? [[0, 0], [0, 1.6]] : [[-1.6, -0.35], [-0.4, 0], [0, 0.4], [0, 0.95], [-0.3, 1.15]];
  const storey = (P, y, last = false) => { sweep(B.edge, P, y - 0.45, last ? [[-1.6, -0.3], [0, 0.1], [0, 1.7], [-0.7, 2]] : prof); lid(B.edge, grow(P, -0.25), y + (last ? 1.4 : 0.6)); lid(B.under, grow(P, -1.5), y - 0.75, false); if (!lite) wall(B.clip, grow(P, -0.3), y + 0.6, y + 1.5); };
  wall(B.glass, grow(both, -2.2), POD - 3, LOW, { tileW: 17, tileH: F * 8, v0: POD }); wall(B.glass, grow(right, -2.2), LOW, H - 7, { tileW: 17, tileH: F * 8, v0: POD });
  for (let f = 0; f <= 16; f += lite ? 2 : 1) storey(both, POD + f * F, f === 16); storey(right, HIGH);
  // ribs that branch under each terrace
  const rib = (x, z, dx, dz, top) => { box(B.rib, x, POD - 3, z, 0.95, top - POD + 3, 0.95); if (lite) return; for (let y = POD + F; y <= top + 0.1; y += F) for (const s of [1, -1]) beam(B.rib, [x, y - 2.5, z], [x + s * dx, y - 0.35, z + s * dz], 0.55, 0.7, [0, 0, 1]); };
  rib(-2, 5.9, 1.9, 0, LOW); rib(-20.9, 18.6, 1.7, -0.9, LOW); rib(20.6, 19.4, 1.6, -1.2, H - 4); rib(21.4, -18.8, 1.4, 1.4, H - 6); rib(-21, -18.8, 1.4, -1.4, LOW);
  // the tilted roof of the tall wing
  const ty = (x, z) => H - 1.2 - Math.max(0, 19 - x) * 0.27 - Math.max(0, 12 - z) * 0.05, over = grow(right, 0.5), mid = [10.5, 0]; for (let i = 0; i < over.length; i++) { const a = over[i], b = over[(i + 1) % over.length], ya = ty(...a), yb = ty(...b), ym = ty(...mid), up: V = [-0.25, 0.96, 0], dn: V = [0.25, -0.96, 0]; tri(B.rib, [[a[0], ya + 1.2, a[1]], [mid[0], ym + 1.2, mid[1]], [b[0], yb + 1.2, b[1]]], [up, up, up]); tri(B.soffit, [[a[0], ya, a[1]], [b[0], yb, b[1]], [mid[0], ym, mid[1]]], [dn, dn, dn]); beam(B.rib, [a[0], ya + 0.6, a[1]], [b[0], yb + 0.6, b[1]], 0.8, 1.7, [0, 0, 1]); }
  // planted roof terrace on the lower wing
  greens(B, [[-20, 16], [-13, 18], [-20, 6], [-20, -6], [-20, -17], [-10, -18], [-7, 10]], LOW + 1.4, 1, lite); box(B.pool, -13, LOW + 1.4, -4, 5, 0.3, 14);
  // the open frame below
  const px = 27.5, pz = 27, Q = rrect(px * 2, pz * 2, 0.1, 1); wall(B.shop, grow(Q, -3.4), 0, POD - 3.2, { tileW: 30, tileH: 34 }); for (const y of [5.6, 9.6, 13.2, POD - 3.2]) { sweep(B.rib, Q, y - 0.5, flatEdge(1.1)); lid(B.deck, grow(Q, -0.3), y + 0.5); lid(B.under, Q, y - 0.48, false); if (!lite) greens(B, grow(Q, -1.2).flatMap(([x, z], i, L) => { const q = L[(i + 1) % L.length]; return Array.from({ length: 8 }, (_, k) => [x + ((q[0] - x) * (k + 0.5)) / 8, z + ((q[1] - z) * (k + 0.5)) / 8] as Pt); }), y + 0.5, 0.65, true); }
  slats(B, Q, 0, () => POD - 2.8, lite ? 11 : 7.8, 1.25, () => 'rib'); const gar = rrect(15, 46, 0.2, 1, -35, -4); wall(B.bronze, gar, 5, 14); lid(B.deck, gar, 14); for (let i = 0; i < (lite ? 3 : 12); i++) sweep(B.bronze, grow(gar, 0.35), 5.2 + i * (lite ? 3 : 0.75), flatEdge(lite ? 1 : 0.35)); wall(B.glow, grow(gar, -1.5), 0, 5); greens(B, Array.from({ length: 12 }, (_, i) => [-41, -25 + i * 4] as Pt), 14, 1, true);
  for (let i = 0; i < 12; i++) if (!lite) palm(B.leaf, B.trunk, -24 + i * 4.4, POD - 2.7, i % 2 ? 24.4 : 22.8, 4.6 + (i % 3), i); greens(B, rrect(80, 62, 4, 4, -6, 0), 0, 1.9, lite); return assemble(B, M, skyward(H));
}

/* Shorecrest (Roger Ferris + Partners). A slender sheet of pale glass over the lagoon: hair-thin white floors that run out to a
 * knife-sharp corner, slim round columns, and an open garden floor at the street. */
export function createShorecrest({ night = false, lite = false } = {}) {
  const H = 91.1, POD = 8, TOP = 88, N = 25, F = (TOP - POD) / N, n = lite ? 2 : 6, M = {
    ...common(night), glass: glazing(night, { top: '#9cc0d8', bottom: '#dbe8ee', mullion: '#f4f8fa', seed: 571 }, { roughness: 0.1, metalness: 0.6 }), sky: sheet(night, { top: '#5f92c0', bottom: '#c3dae8', mullion: '#e6eff4', seed: 573 }), edge: std({ color: 0xfafbfb, roughness: 0.35 }), under: std({ color: 0xdfe2e2, roughness: 0.65 }), white: std({ color: 0xf6f3ec, roughness: 0.45 }), clip: glazing(night, { top: '#c6dce8', bottom: '#e6f0f4', mullion: '#e3edf1', seed: 572 }),
  };
  const B = buffers('white', 'clip', 'sky'), P: Pt[] = fillet([[-26, 11.5, 7], [27.5, 11.5, 0.05], [24.5, -11.5, 0.6], [-26, -11.5, 2]], n), core: Pt[] = fillet([[-24.2, 9.4, 6], [24.6, 9.4, 0.3], [22.4, -9.9, 0.4], [-24.4, -9.9, 1.4]], n);
  wall(B.glass, core, POD, TOP, { tileW: 21, tileH: F * 8, v0: POD });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = POD + f * F; sweep(B.edge, P, y - 0.2, lite ? flatEdge(0.5) : [[-0.9, -0.18], [0, 0.06], [0, 0.36], [-0.2, 0.42]]); lid(B.edge, grow(P, -0.1), y + 0.22); lid(B.under, grow(P, -0.4), y - 0.3, false); if (!lite) { wall(B.clip, grow(P, -0.3), y + 0.22, y + 1.25); } }
  // tall bays of smooth glass, flush with the slab edge, with two columns of set-back balconies between them (view from the lagoon)
  for (const [x0, x1] of [[-17.5, -8], [-3.4, 9], [20.5, 27.2]]) for (const s of [1, -1]) { const z = s > 0 ? 11.55 : -11.55, a = s > 0 ? x1 : Math.min(x1, 24.2), w = a - x0, x = (a + x0) / 2; wall(B.sky, rrect(w, 2.2, 0.15, 1, x, z - s * 0.95), POD, TOP, { tileW: 21, tileH: F * 8, v0: POD }); if (!lite) for (let f = 1; f < N; f++) box(B.edge, x, POD + f * F - 0.1, z + s * 0.18, w, 0.2, 0.14); }
  { const Q = ccw([[27.75, 11.3], [24.85, -11.2], [23.6, -11.2], [26.4, 11.3]]); wall(B.sky, Q, POD, TOP, { tileW: 21, tileH: F * 8, v0: POD }); if (!lite) for (let f = 1; f < N; f++) sweep(B.edge, Q, POD + f * F - 0.1, [[0, 0], [0.12, 0], [0.12, 0.2], [0, 0.2]]); }
  for (const [z, s] of [[8.7, 1], [-9.2, -1]]) for (let i = 0; i < 7; i++) box(B.white, -20.5 + i * 7.1, 0, z + s * 0.9, 0.62, TOP, 0.62); for (const z of [-6, 1, 7]) box(B.white, 24.6 - (9 - z) * 0.1, 0, z, 0.55, TOP, 0.55);
  // roof: a glass screen and a recessed pavilion
  wall(B.clip, grow(P, -0.6), TOP + 0.2, TOP + 2.2); box(B.white, 2, TOP, -4, 26, H - TOP, 8); box(B.edge, 2, H - 0.5, -3, 31, 0.5, 13); box(B.pool, -4, TOP + 0.25, 5.4, 20, 0.3, 4); greens(B, Array.from({ length: 10 }, (_, i) => [-20 + i * 4.4, 8.6] as Pt), TOP + 0.3, 0.7, true);
  // open garden floor, porch and drive
  wall(B.glow, grow(core, -4), 0, POD - 0.3); lid(B.under, P, POD - 0.4, false); const cn = rrect(17, 9, 0.2, 1, 6, 15); box(B.edge, 6, 5, 15, 17, 0.5, 9); for (const x of [-1, 13]) box(B.white, x, 0, 18.4, 0.5, 5, 0.5); box(B.white, 0, 0, -21, 50, 6.6, 15); lid(B.deck, rrect(50, 15, 0.1, 1, 0, -21), 6.7); greens(B, rrect(47, 12, 0.5, 3, 0, -21), 6.7, 1, true);
  greens(B, rrect(66, 44, 6, 4, 0, 0), 0, 1.6, lite); if (!lite) for (let i = 0; i < 16; i++) palm(B.leaf, B.trunk, -34 + i * 4.6, 0, 24 + (i % 3) * 1.7, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Berkeley (Arquitectonica). A very broad front of white terraces folded like a paper fan: three shallow bays with two valleys
 * between them, each floor lit from beneath. A long, thin pergola floats over the roof garden; a warm glass lobby sits behind palms. */
export function createBerkeley({ night = false, lite = false } = {}) {
  const H = 86.2, POD = 9.5, TOP = 81.6, N = 23, F = (TOP - POD) / N, M = {
    ...common(night), glass: glazing(night, { top: '#5d6e74', bottom: '#b9a88c', mullion: '#8d8474', seed: 581 }), edge: std({ color: 0xf5f1e8, roughness: 0.42 }), under: std({ color: 0xd9c39c, roughness: 0.6, emissive: 0xffc98a, emissiveIntensity: night ? 0.55 : 0.12 }), white: std({ color: 0xf8f5ee, roughness: 0.45 }), stone: std({ color: 0xc9bda6, roughness: 0.8 }), clip: glazing(night, { top: '#bcd0d4', bottom: '#dfe9e8', mullion: '#d9e4e4', seed: 582 }),
  };
  const B = buffers('white', 'stone', 'clip');
  // the folds slide a little sideways and deepen as they climb
  const plan = (y, inset = 0): Pt[] => { const t = Math.max(0, (y - POD) / (TOP - POD)), k = 4.2 + 2.2 * t, s = Math.sin(y * 0.16) * 1.1, z = 13 - inset, b = 12 - inset; return ccw([[-37 + inset, z - 2.6], [-27 + s, z + 0.6], [-12.6 + s, z - k], [0 + s, z + 0.6], [12.6 + s, z - k], [27 + s, z + 0.6], [37 - inset, z - 2.6], [37 - inset, -b + 2], [25 - s, -b - 0.6], [12.6 - s, -b + k * 0.6], [0 - s, -b - 0.6], [-12.6 - s, -b + k * 0.6], [-25 - s, -b - 0.6], [-37 + inset, -b + 2]]); };
  const mids = plan(POD + 30, 2.7).map(([x, z]) => [x, z > 0 ? Math.min(z, 7.4) : Math.max(z, -7.6)] as Pt); wall(B.glass, mids, 0, TOP, { tileW: 20, tileH: F * 8, v0: POD });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = POD + f * F, P = plan(y); sweep(B.edge, P, y - 0.45, lite ? [[0, 0], [0, 1.5]] : [[-1.4, -0.25], [-0.2, 0.05], [0, 0.3], [0, 1.05], [-0.3, 1.2]]); lid(B.edge, grow(P, -0.3), y + 0.55); lid(B.under, grow(P, -1), y - 0.66, false); if (!lite && f < N) wall(B.clip, grow(P, -0.25), y + 0.6, y + 1.5); }
  if (!lite) for (const s of [1, -1]) for (const x of [-27, 0, 27]) box(B.stone, x, POD, s * 7.6, 0.6, TOP - POD, 2.4);
  for (const s of [1, -1]) box(B.stone, s * 34.6, POD, 0, 1.6, TOP - POD, 14);
  // roof garden and the long pergola
  const R = plan(TOP); greens(B, Array.from({ length: 20 }, (_, i) => [-34 + i * 3.6, 8.2 + (i % 2)] as Pt), TOP + 0.6, 1, true); if (!lite) for (const x of [-33, -29, 30, 34]) palm(B.leaf, B.trunk, x, TOP + 0.6, 7, 3.6, x); box(B.stone, 0, TOP, -4, 44, H - TOP - 1.2, 8); box(B.pool, 4, TOP + 0.6, 5, 30, 0.3, 4); for (const z of [8.8, -8.4]) strip(B.white, [[-31, H - 0.4, z - 1.6], [-14, H - 0.4, z], [0, H - 0.4, z - 1.4], [14, H - 0.4, z], [31, H - 0.4, z - 1.6]], 0.8, 0.8, [0, 1, 0]); for (let i = 0; i < (lite ? 7 : 26); i++) box(B.white, -30 + (i * 60) / (lite ? 6 : 25), H - 0.6, 0, 0.4, 0.45, 16); for (let i = 0; i < 7; i++) for (const z of [7.4, -8]) box(B.white, -30 + i * 10, TOP, z, 0.4, H - TOP - 0.4, 0.4);
  // lobby, garage and pool deck
  wall(B.glow, rrect(66, 17, 1, 2), 0, POD - 1); slats(B, rrect(70, 21, 0.5, 2), 0, () => POD - 0.4, lite ? 12 : 6.6, 0.9, () => 'white'); box(B.stone, 0, 0, -27, 72, 18, 28); lid(B.deck, rrect(72, 28, 0.1, 1, 0, -27), 18.1); sweep(B.white, rrect(73, 29, 0.1, 1, 0, -27), 17.4, flatEdge(1.2)); if (!lite) for (let i = 0; i < 6; i++) sweep(B.white, rrect(72.6, 28.6, 0.1, 1, 0, -27), 3 + i * 2.4, flatEdge(0.5)); box(B.pool, 0, 18.1, -29, 40, 0.3, 9); greens(B, rrect(66, 24, 1, 4, 0, -27), 18.2, 1.1, true);
  greens(B, Array.from({ length: 24 }, (_, i) => [-42 + i * 3.6, 21 + (i % 3)] as Pt), 0, 1.7, true); if (!lite) for (let i = 0; i < 17; i++) palm(B.leaf, B.trunk, -40 + i * 5, 0, 17 + (i % 3) * 2, 8.5 + (i % 4) * 0.8, i); return assemble(B, M, skyward(H));
}
