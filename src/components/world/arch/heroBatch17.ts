// @ts-nocheck
// Seventeenth batch of hand-built towers: CORA, Ocean House, La Baia North, Nora House and Twenty Sixth & 2nd.
// Worked out from the developers' published renderings; sides no picture shows are our reading.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { floor } from './heroBatch13';
import { clip, soft } from './heroBatch14';

/* CORA, Coral Gables (Arquitectonica). A slim white slab: tall dark bronze windows between white piers, a dark stack of balconies up the
 * middle of the short street face, a stepped white parapet, and a four-storey base hung with plants. Front (+z) is the south end;
 * Aurora Street and the shops of Merrick Park are at -x. */
export function createCora({ night = false, lite = false } = {}) {
  const Y0 = 14.2, N = 9, F = 3.3, TOP = Y0 + N * F, H = TOP + 4.6, W = 21, D = 54, M = {
    ...common(night), glass: glazing(night, { top: '#39444b', bottom: '#8c9492', mullion: '#1f2426', seed: 951 }), edge: std({ color: 0xf6f4ef, roughness: 0.55 }), under: std({ color: 0xded9d0, roughness: 0.7 }), clip: clip(), white: std({ color: 0xf6f4ef, roughness: 0.6 }), dark: std({ color: 0x3a3a3a, roughness: 0.6, metalness: 0.2 }), stone: std({ color: 0xd9cfbd, roughness: 0.8 }),
  };
  const B = buffers('clip', 'white', 'dark', 'stone'), P = rrect(W, D, 0.1, 1); wall(B.glass, P, Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); lid(B.deck, P, TOP + 0.4);
  // white piers and a thin white band every second floor
  const zs = Array.from({ length: 10 }, (_, i) => -D / 2 + 0.7 + (i * (D - 1.4)) / 9);
  for (const s of [-1, 1]) { for (const [i, z] of zs.entries()) box(B.white, s * (W / 2 + 0.1), Y0, z, 1, TOP - Y0 + (i % 3 ? 0.9 : 2.6), i % 3 ? 1.3 : 2.4); for (let f = 0; f <= N; f += lite ? 3 : 1) box(B.white, s * (W / 2 - 0.05), Y0 + f * F - 0.35, 0, 0.7, 0.7, D); }
  for (const s of [-1, 1]) { const z = (s * D) / 2; for (const x of [-9.6, -4.1, 4.1, 9.6]) box(B.white, x, Y0, z + s * 0.1, Math.abs(x) > 5 ? 1.7 : 1.3, TOP - Y0 + (Math.abs(x) > 5 ? 1.2 : 3.2), 1); for (let f = 0; f <= N; f += lite ? 3 : 1) for (const x of [-6.9, 6.9]) box(B.white, x, Y0 + f * F - 0.35, z, 5, 0.7, 0.7);
    // the recessed dark stack with its balconies
    box(B.dark, 0, Y0, z + s * 0.06, 6.9, TOP - Y0, 0.2); for (let f = 0; f < N; f += lite ? 2 : 1) { const y = Y0 + f * F; box(B.dark, 0, y, z + s * 1, 6.9, 0.35, 2); box(B.clip, 0, y + 0.35, z + s * 1.95, 6.9, 1, 0.08); } box(B.white, 0, TOP, z - s * 0.5, 10, 3.2, 1); }
  box(B.white, 0, TOP + 0.4, 0, 9, H - TOP - 0.4, 22); wall(B.clip, grow(P, -0.4), TOP + 0.9, TOP + 2); greens(B, [[-7, 20], [7, 18], [-7, -20], [7, -17], [-7, 2], [7, 4]], TOP + 0.4, 0.7, true);
  // planted base, a little wider, with open arcade bays
  const Q = rrect(25, 60, 0.4, 1); wall(B.glow, grow(Q, -2.6), 0, 5.4); wall(B.dark, grow(Q, -0.6), 5.4, Y0 - 0.6); lid(B.under, Q, 5.2, false); lid(B.deck, Q, Y0 - 0.1);
  for (const s of [-1, 1]) { for (let i = 0; i < 11; i++) box(B.stone, s * 12, 0, -29.2 + i * 5.84, 1, Y0, 1.3); for (const x of [-12, -6, 0, 6, 12]) box(B.stone, x, 0, s * 29.4, 1.3, Y0, 1); for (const y of [5, 9.3, Y0 - 0.9]) { box(B.stone, s * 12.1, y, 0, 1, 0.9, 60); box(B.stone, 0, y, s * 29.5, 25, 0.9, 1); } }
  for (const y of [5.9, 10.2, Y0]) greens(B, [...Array.from({ length: 12 }, (_, i) => [-12.6, -28 + i * 5.1] as Pt), ...Array.from({ length: 12 }, (_, i) => [12.6, -28 + i * 5.1] as Pt), [-8, 30], [-3, 30], [3, 30], [8, 30]], y, 0.62, true);
  if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -17, 0, -28 + i * 7, 7 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Ocean House, Surfside (Arquitectonica). Eleven thin floors with warm timber undersides and clear rails over a tall open ground floor;
 * round corners toward the sea and a deep notch half-way along each long side. Front (+z) is the ocean, to the east; north at +x. */
export function createOceanHouse({ night = false, lite = false } = {}) {
  const Y0 = 6.2, N = 11, F = 3.45, TOP = Y0 + N * F, H = TOP + 2.4, k = lite ? 2 : 6, M = {
    ...common(night), glass: glazing(night, { top: '#5f7f8c', bottom: '#b9c4c0', mullion: '#c9bda9', seed: 961 }), edge: std({ color: 0xf0e2cd, roughness: 0.55 }), under: std({ color: 0xc58d58, roughness: 0.7 }), clip: std({ color: 0xa9d6e4, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.42 }), post: std({ color: 0xe9dfd0, roughness: 0.65 }), wood: std({ color: 0xa9774c, roughness: 0.75 }),
  };
  const B = buffers('clip', 'post', 'wood'), P = soft([[-11, 29], [11, 29], [11, 2], [8.6, 0], [8.6, -5], [11, -7], [11, -29], [-11, -29], [-11, -7], [-8.6, -5], [-8.6, 0], [-11, 2]], [4, 4, 1.4, 1, 1, 1.4, 3, 3, 1.4, 1, 1, 1.4], k), G = grow(P, -2.3); wall(B.glass, G, Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
  const posts: Pt[] = [...[-24, -18, -12, 5, 11, 17, 23].flatMap((z) => [[-9.6, z], [9.6, z]] as Pt[]), [-5, 27.4], [0, 27.4], [5, 27.4], [-5, -27.4], [0, -27.4], [5, -27.4]];
  for (const [x, z] of posts) box(B.post, x, 0, z, 0.85, TOP, 0.85);
  const R = grow(P, 0.5); sweep(B.edge, R, TOP, flatEdge(0.6)); lid(B.under, R, TOP, false); lid(B.roof, R, TOP + 0.55); box(B.edge, 0, TOP + 0.5, -2, 12, 1.9, 40);
  // open ground floor with a timber lobby, garden and pool toward the beach
  box(B.wood, 0, 0, -6, 13, Y0 - 0.4, 34); wall(B.glow, rrect(14, 12, 0.5, 1, 0, 14), 0, Y0 - 0.5); box(B.pool, 0, 0.1, 41, 12, 0.3, 9);
  greens(B, [...Array.from({ length: 11 }, (_, i) => [-15, -34 + i * 7.6] as Pt), ...Array.from({ length: 11 }, (_, i) => [15, -34 + i * 7.6] as Pt), [-8, 49], [8, 49], [0, -36]], 0, 1.2, lite); if (!lite) for (let i = 0; i < 10; i++) palm(B.leaf, B.trunk, i % 2 ? 13.5 : -13.5, 0, 30 + (i >> 1) * 5, 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* La Baia North, Bay Harbor Islands (Revuelta). Two broad stacks of long white terraces joined by a glassy middle; heavy white frames wrap
 * pairs of floors on alternate sides of the joint, and trees stand on the roof. Front (+z) is the bay, to the east; north at +x. */
export function createLaBaiaNorth({ night = false, lite = false } = {}) {
  const Y0 = 4.2, N = 7, F = 3.3, TOP = Y0 + N * F, H = TOP + 3.6, M = {
    ...common(night), glass: glazing(night, { top: '#4d626d', bottom: '#a9b9bd', mullion: '#d8dcda', seed: 971 }), edge: std({ color: 0xf5f4f0, roughness: 0.5 }), under: std({ color: 0xd8d4cc, roughness: 0.7 }), clip: std({ color: 0xa8c6d2, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.42 }), white: std({ color: 0xf8f7f3, roughness: 0.5 }), grey: std({ color: 0xa8a39b, roughness: 0.75 }),
  };
  const B = buffers('clip', 'white', 'grey');
  wall(B.glass, rrect(9, 22, 0.1, 1), 0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); for (let f = 1; f < N; f += lite ? 2 : 1) for (const s of [-1, 1]) { const y = Y0 + f * F; box(B.edge, 0, y - 0.3, s * 11.6, 8, 0.4, 2.4); box(B.clip, 0, y + 0.1, s * 12.7, 8, 1, 0.08); }
  for (const s of [-1, 1]) { const P = rrect(27, 28, 0.3, 1, s * 17.6, 0), G = grow(P, -2.6); wall(B.glass, G, Y0, TOP, { tileW: 12, tileH: F * 8, v0: Y0 }); wall(B.glow, grow(P, -4), 0, Y0); box(B.grey, s * 17.6, 0, 0, 14, Y0, 24);
    for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
    // frames: a thick upright at the joint with thick bands above and below, two floors at a time
    for (const e of [-1, 1]) { for (const [a, b] of [[1, 3], [4, 6]] as const) { const y0 = Y0 + a * F - 0.55, y1 = Y0 + b * F - 0.55; box(B.white, s * 4.7, y0, e * 14.2, 1.3, y1 - y0 + 1.05, 1.6); for (const y of [y0, y1]) box(B.white, s * 17.6, y, e * 14.2, 27, 1.05, 1.6); } box(B.white, s * 17.6, Y0 - 0.5, e * 14.1, 27.2, 0.8, 1.1); } }
  const R = rrect(66, 31, 0.4, 1); sweep(B.white, R, TOP + 0.1, flatEdge(0.75)); lid(B.under, R, TOP + 0.1, false); lid(B.deck, R, TOP + 0.75); wall(B.clip, grow(R, -1.4), TOP + 0.8, TOP + 1.9); box(B.white, 0, TOP + 0.8, -3, 22, H - TOP - 0.8, 9);
  greens(B, [[-25, 11], [-18, 12], [-11, 11], [11, 11], [18, 12], [26, 11], [-24, -11], [-10, -12], [12, -11], [25, -12]], TOP + 0.8, 1, lite); box(B.pool, 20, TOP + 0.7, 2, 12, 0.3, 5);
  greens(B, Array.from({ length: 12 }, (_, i) => [-33 + i * 6, 19] as Pt), 0, 1.35, lite); if (!lite) for (let i = 0; i < 8; i++) palm(B.leaf, B.trunk, -30 + i * 8.6, 0, -19, 7 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Nora House, West Palm Beach. A U of white homes round a palm court with a pool, open to the street, on a base of tall shops under two
 * garage floors screened with timber-coloured louvres. Front (+z) is Dixie Highway, to the east; north at +x. */
export function createNoraHouse({ night = false, lite = false } = {}) {
  const Y0 = 13, N = 8, F = 3.2, TOP = Y0 + N * F, H = TOP + 4.2, M = {
    ...common(night), glass: glazing(night, { top: '#8fb0bf', bottom: '#d9dcd2', mullion: '#eeece6', seed: 981 }, { roughness: 0.1, metalness: 0.45 }), edge: std({ color: 0xf3efe7, roughness: 0.55 }), under: std({ color: 0xc9b499, roughness: 0.7 }), clip: std({ color: 0xb8d2da, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.4 }), white: std({ color: 0xf4f1ea, roughness: 0.6 }), tan: std({ color: 0xab7a56, roughness: 0.75 }), brown: std({ color: 0x6d4a37, roughness: 0.75 }), tile: std({ color: 0xb99f82, roughness: 0.8 }),
  };
  const B = buffers('clip', 'white', 'tan', 'brown', 'tile');
  // wings: glassy white grid in the middle of each street face, stacked balconies at its corners
  for (const s of [-1, 1]) { const cx = s * 27, P = rrect(29, 50, 0.3, 1, cx, 6), G = grow(P, -1.9); wall(B.glass, G, Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 });
    for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
    wall(B.glass, rrect(10.4, 3, 0.05, 1, cx, 29.6), Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 }); for (const x of [-5.4, -1.8, 1.8, 5.4]) box(B.white, cx + x, Y0, 31.1, 0.7, TOP - Y0 + 1, 0.6); for (let f = 0; f <= N; f += 2) box(B.white, cx, Y0 + f * F - 0.3, 31.1, 10.8, 0.6, 0.6);
    for (const x of [-1, 1]) for (const z of [-12, 0, 12, 24]) box(B.tile, cx + x * 12.5, Y0, z, 0.8, N * F, 3.4);
    sweep(B.white, grow(P, 0.15), TOP - 0.5, flatEdge(1.7)); lid(B.deck, grow(P, -0.2), TOP + 0.9); wall(B.clip, grow(P, -0.5), TOP + 1.1, TOP + 2.2); box(B.white, cx, TOP + 0.9, -4, 11, 3, 12); greens(B, [[cx - 10, 26], [cx + 9, 24], [cx - 10, 8], [cx + 10, -10]], TOP + 0.9, 0.9, lite); }
  // the bar at the back, one floor of glass on top
  const Q = rrect(83, 20, 0.3, 1, 0, -27); wall(B.glass, Q, Y0, TOP - 0.3, { tileW: 11, tileH: F * 8, v0: Y0 }); lid(B.deck, grow(Q, -0.3), TOP + 0.3); for (let i = 0; i < 13; i++) for (const z of [-16.8, -37.2]) if (z < -20 || Math.abs(-39 + i * 6.5) < 14) box(B.white, -39 + i * 6.5, Y0, z, 0.9, N * F - F, 0.6); for (let f = 0; f < N; f += lite ? 2 : 1) { box(B.white, 0, Y0 + f * F - 0.3, -16.8, 26, 0.6, 0.6); box(B.white, 0, Y0 + f * F - 0.3, -37.2, 83, 0.6, 0.6); } sweep(B.white, Q, TOP - 0.5, flatEdge(1.4));
  // base
  const P0 = rrect(90, 80, 0.4, 1, 0, -1); wall(B.glow, grow(P0, -3), 0, 5.6); lid(B.under, P0, 5.6, false); wall(B.brown, grow(P0, -0.5), 5.6, 12); sweep(B.white, grow(P0, 0.5), 12, flatEdge(0.9)); lid(B.deck, P0, 12.9); wall(B.clip, grow(P0, -0.3), 12.9, 14);
  if (!lite) slats(B, P0, 6.4, () => 11.8, 0.9, 0.32, (i) => 'tan'); sweep(B.tan, grow(P0, 0.05), 5.4, flatEdge(1)); for (let i = 0; i < 10; i++) { const x = -44 + i * 9.78; for (const z of [38.4, -40.4]) box(B.white, x, 0, z, 1, 5.6, 1); if (i % 2 && i < 9) for (const [y, h] of [[8.6, 0.6], [11.1, 0.9]]) box(B.tan, x + 4.9, y, 39.2, 9.4, h, 0.4); }
  box(B.pool, 0, 13, 12, 9, 0.3, 17); greens(B, [[-8, 32], [8, 32], [-9, 20], [9, 18], [-9, 4], [9, 2], [0, -6], [-6, -9], [7, -10], [-39, 36], [39, 36]], 12.9, 1, false);
  greens(B, Array.from({ length: 13 }, (_, i) => [-44 + i * 7.3, 46] as Pt), 0, 1.25, lite); if (!lite) for (let i = 0; i < 8; i++) palm(B.leaf, B.trunk, -40 + i * 11.4, 0, 42, 8 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Twenty Sixth & 2nd, Wynwood (CUBE 3). Dark concrete frames round blue glass and corner balconies, rust louvres over tall shops, and a glass
 * roof room under one wide timber-lined canopy that sails past the corner. Front (+z) is NW 2nd Avenue, to the east; NW 26th Street is at -x.
 * The two arms round a court at the back are our reading. */
export function createTwentySixth({ night = false, lite = false } = {}) {
  const Y0 = 9, N = 6, F = 3.2, TOP = Y0 + N * F, H = TOP + 6, M = {
    ...common(night), glass: glazing(night, { top: '#3f74b4', bottom: '#8fb6da', mullion: '#2e3b49', seed: 991 }, { roughness: 0.1, metalness: 0.5 }), edge: std({ color: 0x8b8782, roughness: 0.7 }), under: std({ color: 0xa8683c, roughness: 0.7 }), clip: std({ color: 0x9dc3e6, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.42 }), conc: std({ color: 0x85827e, roughness: 0.75 }), panel: std({ color: 0x7ba4cf, roughness: 0.5, metalness: 0.2 }), rust: std({ color: 0x94523a, roughness: 0.7, metalness: 0.15 }), dark: std({ color: 0x43464b, roughness: 0.65 }), roofedge: std({ color: 0xcfc6ba, roughness: 0.6 }),
  };
  const B = buffers('clip', 'conc', 'panel', 'rust', 'dark', 'roofedge');
  // arm along the avenue and arm along 26th Street
  const A = rrect(58, 19, 0.1, 1, 0, 19.5), C = rrect(19, 40, 0.1, 1, -19.5, -9); for (const P of [A, C]) { wall(B.glass, P, Y0, TOP, { tileW: 10, tileH: F * 8, v0: Y0 }); lid(B.deck, P, TOP + 0.1); }
  const Z = 29.3, X = -29.3, band = (f) => Y0 + f * F;
  // corner bay: open balconies at the street corner, then blue glass in one tall frame, then a flatter run of pale blue panels, balconies again
  for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) { const y = band(f); for (const [x, w] of [[-26, 7.4], [26.4, 6]]) { box(B.edge, x, y - 0.3, Z + 0.2, w, 0.55, 3); box(B.under, x, y - 0.42, Z + 0.2, w - 0.3, 0.12, 2.8); if (f < N) box(B.clip, x, y + 0.25, Z + 1.6, w, 1, 0.08); } for (const [z, d] of [[25.6, 8], [6, 15]]) { box(B.edge, X - 0.3, y - 0.3, z, 3, 0.55, d); box(B.under, X - 0.3, y - 0.42, z, 2.8, 0.12, d - 0.3); if (f < N) box(B.clip, X - 1.7, y + 0.25, z, 0.08, 1, d); } }
  for (const x of [-29.8, -22, -5, 23, 29.6]) box(B.conc, x, Y0 - 0.5, Z + 0.4, 1.2, TOP - Y0 + 1.4, 1.8); for (const z of [30.2, 21.4, 14, -2, -13, -28.6]) box(B.conc, X - 0.5, Y0 - 0.5, z, 1.8, TOP - Y0 + 1.4, 1.2); box(B.conc, 0, TOP - 0.4, Z + 0.4, 60.5, 1.3, 1.8); box(B.conc, X - 0.5, TOP - 0.4, 0.5, 1.8, 1.3, 60.5); box(B.conc, 0, Y0 - 0.6, Z + 0.4, 60.5, 1, 1.8); box(B.conc, X - 0.5, Y0 - 0.6, 0.5, 1.8, 1, 60.5);
  for (let i = 0; i < 6; i++) box(B.panel, -2.6 + i * 4.8, Y0, Z + 0.05, 2.2, TOP - Y0, 0.6); for (let f = 1; f < N; f++) { box(B.panel, 9, band(f) - 0.45, Z + 0.05, 27, 0.9, 0.5); if (!lite) box(B.dark, -13.5, band(f) - 0.08, Z + 0.1, 16, 0.16, 0.4); } for (const z of [17.8, -20]) for (const o of [-2.4, 0, 2.4]) box(B.panel, X, Y0, z + o * 1.2, 0.6, TOP - Y0, 1.1);
  // court side, plain
  for (let i = 0; i < 7; i++) box(B.dark, -8 + i * 6, Y0, 9.8, 1, TOP - Y0, 0.6); for (let i = 0; i < 5; i++) box(B.dark, -9.8, Y0, -26 + i * 7, 0.6, TOP - Y0, 1);
  // roof room and canopy
  wall(B.glass, rrect(46, 13, 0.1, 1, -3, 17), TOP + 0.1, H - 1, { tileW: 10, tileH: F * 8 }); wall(B.glass, rrect(13, 22, 0.1, 1, -20, 2), TOP + 0.1, H - 1, { tileW: 10, tileH: F * 8 }); const R = soft([[-34, 34], [27, 34], [27, 8], [-10, 8], [-10, -14], [-34, -14]], 0.4, 1); sweep(B.roofedge, R, H - 1, flatEdge(0.8)); lid(B.under, R, H - 1, false); lid(B.roofedge, R, H - 0.25);
  greens(B, [...Array.from({ length: 14 }, (_, i) => [-27 + i * 4.2, 28.4] as Pt), ...Array.from({ length: 10 }, (_, i) => [-28.6, -26 + i * 5.4] as Pt)], TOP + 0.6, 0.62, true);
  // base: shops, louvres, garden deck
  const Q = rrect(64, 66, 0.3, 1, 0, 0); wall(B.glow, grow(Q, -1.6), 0, 5); lid(B.under, Q, 5, false); wall(B.dark, grow(Q, -0.4), 5, Y0 - 0.4); wall(B.rust, grow(Q, -0.1), 5, 5.7); if (!lite) slats(B, Q, 5.2, () => Y0 - 0.2, 0.8, 0.4, () => 'rust'); else wall(B.rust, Q, 5, Y0 - 0.2); sweep(B.rust, Q, Y0 - 0.6, flatEdge(0.7)); lid(B.deck, Q, Y0); for (let i = 0; i < 9; i++) { box(B.dark, -31 + i * 7.75, 0, 32.2, 0.8, 5, 0.8); box(B.dark, -31.2, 0, -31 + i * 7.75, 0.8, 5, 0.8); }
  box(B.glow, -27, 0.2, 32.6, 9, 8, 0.8); box(B.pool, 11, Y0, -12, 20, 0.3, 8); greens(B, [...Array.from({ length: 11 }, (_, i) => [-26 + i * 5.4, 31.6] as Pt), [2, -26], [12, -26], [24, -24], [26, -8], [-4, -4]], Y0, 0.85, lite);
  if (!lite) { for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -28 + i * 7, 0, 37, 8 + (i % 2), i); for (let i = 0; i < 5; i++) palm(B.leaf, B.trunk, -37, 0, 24 - i * 11, 8, i); } return assemble(B, M, skyward(H));
}
