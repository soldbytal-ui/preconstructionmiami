// @ts-nocheck
// Faena and Waldorf Astoria, the first two hand-built towers. Metres, y up, front facing +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { createWaldorfAstra } from './waldorfAstra';
import { roundCorners, mirrorX, offsetPlan, walls, cap, slab, newBuf, toGeometry, facadeTexture } from './heroKit';
import { wall, sweep, assemble } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { buffers } from './heroBatch5';
import { rect } from './heroBatch21';
import { side } from './heroFaces';

/* ------------------------------------------------------------------------------------------------------------
 * Faena Residences Miami (Rafael Viñoly's design for the Miami River site).
 * Two towers set at an angle to one another with a gap between, opening toward the river like a V, joined near
 * the roof by a three-storey wedge-shaped bridge with a pool terrace on top and an oculus in its underside.
 * From the front rendering at 0.205 m per pixel: 113 m across, 244 m tall, podium 26 m, lit floors at 110 m and
 * 200 m, bridge 205 to 219 m, 15 m gap. Each tower shows a narrow face to the river and a long face to the gap.
 * ---------------------------------------------------------------------------------------------------------- */
export function createFaenaModel({ night = false } = {}) {
  const H = 244, FLOOR = 3.45, PODIUM = 26, WAIST = 110, CROWN = 198, BR0 = 205, BR1 = 219;
  const GAP = 15, CX = 32, RIDGE = 0.5, FRONT = 19, NECK = -5, BACK = -18;
  // Left tower plan, x measured from the tower's centre (outer edge -24.5, gap edge +24.5), z toward the river.
  const PLAN: [number, number][] = [[-24.5, -13], [-20, BACK], [24.5, BACK], [24.5, NECK], [RIDGE, FRONT], [-24.5, 17]];

  const glassTex = facadeTexture({ top: '#101d30', bottom: '#587aa3', lit: night ? 0.3 : 0.035, seed: 11 });
  const warmTex = facadeTexture({ top: '#3a2c30', bottom: '#b58a78', lit: night ? 0.8 : 0.5, warm: '#ffbf85', seed: 23, even: true });
  const litTex = facadeTexture({ top: '#2c2019', bottom: '#b07c4c', lit: 0.6, warm: '#f0a050', mullion: '#3a2a1f', seed: 5, even: true });
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    glass: std({ map: glassTex.map, emissiveMap: glassTex.emissiveMap, emissive: 0xffffff, emissiveIntensity: night ? 1.0 : 0.25, metalness: 0.45, roughness: 0.18, envMapIntensity: 0.9, vertexColors: true }),
    warm: std({ map: warmTex.map, emissiveMap: warmTex.emissiveMap, emissive: 0xffffff, emissiveIntensity: night ? 1.1 : 0.5, metalness: 0.3, roughness: 0.25, envMapIntensity: 0.6, vertexColors: true }),
    lit: std({ map: litTex.map, emissiveMap: litTex.emissiveMap, emissive: 0xffffff, emissiveIntensity: night ? 1.5 : 0.32, metalness: 0.05, roughness: 0.5 }),
    slab: std({ color: 0xc3ccdb, metalness: 0.25, roughness: 0.42 }),
    under: std({ color: 0x3d4656, metalness: 0.1, roughness: 0.8 }),
    rail: std({ color: 0xd4e6f3, metalness: 0.1, roughness: 0.06, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }),
    soffit: std({ color: 0x23232c, metalness: 0.65, roughness: 0.36, side: THREE.DoubleSide }),
    gold: std({ color: 0xe0ac58, metalness: 0.9, roughness: 0.22, emissive: 0xffa53a, emissiveIntensity: night ? 1.8 : 0.7 }),
    roof: std({ color: 0x8a94a3, metalness: 0.1, roughness: 0.8 }),
    deck: std({ color: 0xcdbfa6, roughness: 0.85 }),
    pool: std({ color: 0x39b6d8, metalness: 0.1, roughness: 0.08, emissive: 0x1a8fb8, emissiveIntensity: 0.35 }),
    trunk: std({ color: 0x7a6248, roughness: 0.9 }),
    palm: std({ color: 0x3f7a3a, roughness: 0.8, side: THREE.DoubleSide }),
  };
  const B = { glass: newBuf(), warm: newBuf(), lit: newBuf(), slab: newBuf(), under: newBuf(), rail: newBuf(), roof: newBuf() };

  for (const side of [-1, 1]) {
    const ox = side * CX, mir = (p) => (side < 0 ? p : mirrorX(p));
    // the long face toward the gap glows warm, as in the rendering; the rest is cool blue glass
    const isWarm = (nx: number, nz: number) => nz > 0.2 && nx * -side > 0.25;
    const slabPlan = mir(roundCorners(PLAN, 4.2, 4));
    const glassPlan = mir(offsetPlan(PLAN, 2.4));                        // glass well behind the balcony edge
    const bandPlan = mir(offsetPlan(PLAN, 1.2));
    const o = { ox, v0: PODIUM };
    const section = (y0: number, y1: number) => {
      walls(B.glass, glassPlan, y0, y1, { ...o, pick: (nx, nz) => !isWarm(nx, nz) });
      walls(B.warm, glassPlan, y0, y1, { ...o, pick: isWarm });
      for (let y = y0; y < y1 - 0.5; y += FLOOR) { slab(B.slab, slabPlan, y, 0.7, ox, B.under); walls(B.rail, slabPlan, y + 0.7, y + 1.8, { ox }); }
    };
    section(PODIUM, WAIST);
    section(WAIST + FLOOR * 2, CROWN);
    section(CROWN + FLOOR * 2, H);
    // the two lit amenity levels: two floors of glowing glass with no balconies in front
    for (const y0 of [WAIST, CROWN]) {
      walls(B.lit, bandPlan, y0, y0 + FLOOR * 2, { ox, v0: y0, tileH: FLOOR * 8, tileW: 16 });
      slab(B.slab, slabPlan, y0 - 0.2, 0.7, ox, B.under); slab(B.slab, slabPlan, y0 + FLOOR - 0.1, 0.45, ox, B.under); slab(B.slab, slabPlan, y0 + FLOOR * 2 - 0.3, 0.7, ox, B.under);
    }
    // flat roof behind a tall glass screen
    slab(B.slab, slabPlan, H - 0.4, 1.0, ox, B.under);
    cap(B.roof, glassPlan, H + 0.65, true, ox);
    walls(B.rail, mir(roundCorners(offsetPlan(PLAN, 0.5), 4, 4)), H + 0.6, H + 4.4, { ox });
  }

  const group = new THREE.Group();
  const sky = (y: number) => 0.74 + 0.34 * Math.min(1, Math.max(0, y / H));       // glass picks up more sky higher up
  for (const k of Object.keys(B)) { const mesh = new THREE.Mesh(toGeometry(B[k], k === 'glass' || k === 'warm' ? sky : undefined), M[k]); mesh.name = k; group.add(mesh); }

  // The bridge: a wedge filling the V between the towers, three lit floors behind glass, terrace and pool above,
  // and the dark underside with its gold rim and oculus.
  const inL = CX - RIDGE - 0.6, inN = GAP / 2 + 0.4;
  const wedge: [number, number][] = [[-inN, NECK - 4], [inN, NECK - 4], [inL, FRONT - 1.6], [-inL, FRONT - 1.6]];
  const br = { lit: newBuf(), slab: newBuf(), under: newBuf(), rail: newBuf(), deck: newBuf(), soffit: newBuf() };
  walls(br.lit, wedge, BR0, BR1, { v0: BR0, tileH: (BR1 - BR0) * 8 / 3, tileW: 16, pick: (nx, nz) => Math.abs(nz) > 0.9 });
  const lip = offsetPlan(wedge, -0.9);
  for (let i = 0; i <= 3; i++) slab(br.slab, lip, BR0 + (i * (BR1 - BR0)) / 3 - 0.35, 0.75, 0, br.under);
  cap(br.deck, wedge, BR1 + 0.45, true);
  walls(br.rail, lip, BR1 + 0.4, BR1 + 1.8);
  cap(br.soffit, lip, BR0 - 0.4, false);
  for (const k of Object.keys(br)) group.add(new THREE.Mesh(toGeometry(br[k]), M[k]));
  // gold line round the edge of the underside
  const rim = new THREE.CatmullRomCurve3(lip.map(([x, z]) => new THREE.Vector3(x, BR0 - 0.45, z)), true, 'catmullrom', 0.02);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(rim, 120, 0.32, 6, true), M.gold));
  // the oculus: a glowing ring in the underside with a mirrored dome inside it
  const OC = new THREE.Vector3(0, BR0 - 0.5, 8.5);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.7, 14, 72), M.gold); ring.rotation.x = Math.PI / 2; ring.position.copy(OC); group.add(ring);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(7.9, 0.22, 8, 72), M.gold); halo.rotation.x = Math.PI / 2; halo.position.copy(OC); group.add(halo);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(5.6, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std({ color: 0xa9bccd, metalness: 0.95, roughness: 0.08, side: THREE.DoubleSide }));
  dome.scale.y = 0.3; dome.position.copy(OC); group.add(dome);
  const skyPool = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 5), M.pool); skyPool.position.set(0, BR1 + 0.75, FRONT - 6); group.add(skyPool);

  // Podium: glazed base, deck with pool and palms, and the fluted silver sign panel facing the river
  const pod = newBuf(), podSlab = newBuf(), podLit = newBuf();
  const pPlan: [number, number][] = roundCorners([[-58, -20], [58, -20], [58, 21], [-58, 21]], 3);
  walls(pod, offsetPlan(pPlan, 1.2), 0, PODIUM - 5.3, { v0: 0 });
  walls(podLit, offsetPlan(pPlan, 1.2), PODIUM - 5.3, PODIUM, { v0: PODIUM - 5.3, tileH: FLOOR * 8 });      // the lit top level under the deck
  for (let y = 4.6; y <= PODIUM + 0.1; y += 5.35) slab(podSlab, pPlan, y - 0.35, 0.7);
  cap(br.deck = newBuf(), pPlan, PODIUM + 0.36, true);
  group.add(new THREE.Mesh(toGeometry(pod, () => 0.8), M.glass), new THREE.Mesh(toGeometry(podLit), M.lit), new THREE.Mesh(toGeometry(podSlab), M.slab), new THREE.Mesh(toGeometry(br.deck), M.deck));
  const text = (label: string, w: number, h: number, font: string, bg: boolean) => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round((1024 * h) / w); const g = c.getContext('2d');
    if (bg) { g.fillStyle = '#727780'; g.fillRect(0, 0, c.width, c.height); for (let x = 0; x < 1024; x += 10) { g.fillStyle = x % 20 ? '#8b9099' : '#5d626b'; g.fillRect(x, 0, 5, c.height); } }
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ffb640'; g.shadowBlur = bg ? 36 : 14; g.fillStyle = '#ffe9a8';
    g.fillText(label, 512, c.height * 0.53); g.fillText(label, 512, c.height * 0.53);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const signTex = text('F A E N A', 66, 21, '500 150px Georgia, "Times New Roman", serif', true);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(66, 21), std({ map: signTex, metalness: 0.5, roughness: 0.4, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: night ? 0.7 : 0.25 }));
  panel.position.set(0, 10.6, 21.3); group.add(panel);
  // the name again in gold letters on the roof screen of the east tower, facing the gap
  const topTex = text('F A E N A', 26, 4, '500 120px Georgia, "Times New Roman", serif', false);
  const topSign = new THREE.Mesh(new THREE.PlaneGeometry(26, 4), new THREE.MeshBasicMaterial({ map: topTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  topSign.position.set(CX - (RIDGE + 24.5) / 2 + 0.6, H + 2.5, (FRONT + NECK) / 2 + 0.6); topSign.rotation.y = -Math.atan2(FRONT - NECK, 24.5 - RIDGE) + Math.PI / 2 - Math.PI / 2; group.add(topSign);
  topSign.rotation.y = -Math.PI / 4;
  const pool = new THREE.Mesh(new THREE.BoxGeometry(34, 0.4, 9), M.pool); pool.position.set(0, PODIUM + 0.6, 14); group.add(pool);
  // palms: a trunk and a crown of drooping fronds
  const frond = new THREE.ConeGeometry(2.6, 1.1, 7, 1, true), trunkG = new THREE.CylinderGeometry(0.22, 0.3, 1, 6);
  const palmAt = (x: number, y: number, z: number, h: number) => {
    const t = new THREE.Mesh(trunkG, M.trunk); t.scale.y = h; t.position.set(x, y + h / 2, z); group.add(t);
    const f = new THREE.Mesh(frond, M.palm); f.position.set(x, y + h + 0.2, z); group.add(f);
  };
  for (let i = 0; i < 10; i++) palmAt(-22 + i * 4.9 + (i % 2), PODIUM + 0.4, 19 - (i % 3) * 1.2, 5 + (i % 3));
  for (let i = 0; i < 15; i++) palmAt(-54 + i * 7.7, 0, 25 + (i % 2) * 2, 9 + (i % 4));
  for (const x of [-24, -17, 17, 24]) palmAt(x, BR1 + 0.5, FRONT - 3.2, 4.5);

  group.traverse((ob) => { if (ob.isMesh) { ob.castShadow = true; ob.receiveShadow = true; } });
  return group;
}

/* Waldorf Astoria Residences Miami: nine offset glass cubes on a stone plinth, hand-built by GPT (see waldorfAstra.js). */
/** Roof height, shift east and shift north of each cube, as in the drawing the model was built from; the second one is wider. */
const CUBES = [[48.8, 0.35, 0.5, 15], [84, 6.4, -0.3, 11], [116, 0.35, -0.75, 10], [151.2, 0, 0, 11], [183.2, -2.3, -1.75, 10], [215.2, 2.15, 1.7, 10], [250.4, 0, 0, 11], [283, -2.1, -1.9, 10], [319.74, 6.45, 3.9, 12]];
/** Bronze-grey glass with a fine pale grid and scattered dark balconies, worn over cubes two to nine. */
function waldorfSkin(night: boolean) {
  const M = { ...common(night), glass: glazing(night, { top: '#7a8692', bottom: '#bbb0a0', mullion: '#615e59', seed: 2101 }, { roughness: 0.1, envMapIntensity: 1.35 }), line: std({ color: 0xc4c0b7, roughness: 0.4, metalness: 0.4 }), dark: std({ color: 0x4c5258, roughness: 0.3, metalness: 0.3 }) }, B = buffers('line', 'dark');
  for (let c = 1; c < CUBES.length; c++) {
    const [top, e, n, fl] = CUBES[c], x = 15.15 + e, z = -1.05 + n, hx = c === 1 ? 21.5 : 18.835, z0 = c === 1 ? -21 : z - 18.835, z1 = c === 1 ? 2 * z + 21 : z + 18.835, y0 = CUBES[c - 1][0], y1 = top - (c === CUBES.length - 1 ? 0 : 1.2), F = (y1 - y0) / fl, P = rect(x - hx - 0.14, x + hx + 0.14, z0 - 0.14, z1 + 0.14);
    wall(B.glass, P, y0, y1, { tileW: 11, tileH: F * 8, v0: y0 });
    for (let i = 0; i <= fl; i++) sweep(B.line, P, Math.min(y0 + i * F, y1 - 0.3) - (i ? 0.1 : 0), [[0, 0], [0.1, 0], [0.1, 0.2], [0, 0.2]]);
    const zc = (z0 + z1) / 2, hz = (z1 - z0) / 2; [[side(x, z1 + 0.14, 0), hx], [side(x + hx + 0.14, zc, 90), hz], [side(x, z0 - 0.14, 180), hx], [side(x - hx - 0.14, zc, -90), hz]].forEach(([s, L]: any, k) => {
      const m = Math.round((2 * L) / 2.7), w = (2 * L) / m; for (let i = 0; i <= m; i++) s.bx(B.line, -L + i * w, y0, 0.04, 0.13, y1 - y0, 0.14);
      for (let f = 0; f < fl; f++) for (let i = 0; i < m; i++) { const r = (Math.sin((c * 71 + k * 37 + f * 13.7 + i * 5.3)) * 4375.85) % 1, q = Math.abs(r), near = i < 2 || i > m - 3 ? 0.3 : 0.1; if (q < near) s.bx(q < near * 0.14 ? B.glow : B.dark, -L + (i + 0.5) * w, y0 + f * F + 0.3, 0.02, w - 0.2, F - 0.42, 0.07); }
    });
  }
  return assemble(B, M, skyward(320));
}
export function createWaldorfModel({ night = false } = {}) {
  const g = createWaldorfAstra(THREE);
  if (night) g.traverse((o: any) => { if (o.material?.name === 'lobby') o.material.emissiveIntensity = 1.65; });
  const skin = waldorfSkin(night); skin.rotation.y = (2.045 * Math.PI) / 180; g.add(skin);   // the first model is turned by the same angle
  return g;
}
