// Hand-built 'hero' tower models (img2threejs method: measured from the developer's rendering, identity features first).
// Metres, y up, front facing +z. Each factory returns a THREE.Group. Illustrations, not surveyed geometry.
// @ts-nocheck
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const H = 244, FLOOR = 3.45, PODIUM = 28, BAND1 = 108, CROWN = 202;
const TW = 49, GAP = 15, CX = GAP / 2 + TW / 2;          // tower width, gap, centre offset of each tower
// Tower plan: a prow toward the front, chamfered back corners (x across, z toward the viewer)
const PLAN = [[-24.5, -13], [-19, -17], [19, -17], [24.5, -13], [24.5, 2], [-1, 20], [-24.5, 2]];

function shapeOf(pts, inset = 0) {
  // shrink toward the centroid by `inset` metres (good enough for a convex plan)
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  const s = new THREE.Shape();
  pts.forEach(([x, z], i) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1, k = (d - inset) / d; const X = cx + dx * k, Z = cz + dz * k; i ? s.lineTo(X, -Z) : s.moveTo(X, -Z); });
  s.closePath(); return s;
}
function prism(pts, y0, y1, inset = 0, ox = 0) {
  const g = new THREE.ExtrudeGeometry(shapeOf(pts, inset), { depth: y1 - y0, bevelEnabled: false });
  g.rotateX(-Math.PI / 2); g.translate(ox, y0, 0); return g;
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

export function createFaenaModel({ night = false } = {}) {
  const group = new THREE.Group();
  const M = {
    glass: new THREE.MeshStandardMaterial({ color: 0x2f6c9c, metalness: 0.08, roughness: 0.38, envMapIntensity: 0.45, emissive: 0xffb36b, emissiveIntensity: night ? 0.35 : 0.0 }),
    slab: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, metalness: 0.0, roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0.04 }),
    band: new THREE.MeshStandardMaterial({ color: 0xd9b27a, metalness: 0.35, roughness: 0.25, emissive: 0xffb760, emissiveIntensity: night ? 1.2 : 0.45 }),
    soffit: new THREE.MeshStandardMaterial({ color: 0x1b222c, metalness: 0.55, roughness: 0.35 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8a24a, metalness: 0.9, roughness: 0.25, emissive: 0xffa53a, emissiveIntensity: night ? 1.6 : 0.45 }),
    podium: new THREE.MeshStandardMaterial({ color: 0x8fb0c8, metalness: 0.35, roughness: 0.3 }),
    pool: new THREE.MeshStandardMaterial({ color: 0x3fb5d8, metalness: 0.1, roughness: 0.1, emissive: 0x1a8fb8, emissiveIntensity: 0.25 }),
  };
  const glass = [], slabs = [], bands = [];
  for (const side of [-1, 1]) {
    const ox = side * CX;
    const plan = side < 0 ? PLAN : PLAN.map(([x, z]) => [-x, z]).reverse();   // mirror, prow stays toward the front
    // glass core set back 1.3 m behind the slab edges, interrupted by the two lit amenity floors
    // set well back (2.8 m): on the map, depth precision is too coarse for a smaller step and the stripes would vanish
    glass.push(prism(plan, PODIUM, BAND1, 2.8, ox), prism(plan, BAND1 + FLOOR, CROWN, 2.8, ox), prism(plan, CROWN + FLOOR, H - 1.2, 2.8, ox));
    bands.push(prism(plan, BAND1, BAND1 + FLOOR, 3.6, ox), prism(plan, CROWN, CROWN + FLOOR, 3.6, ox));
    // a white slab edge at every floor: the stripes that define the tower
    for (let y = PODIUM; y <= H - 1; y += FLOOR) slabs.push(prism(plan, y, y + 0.95, 0, ox));
    slabs.push(prism(plan, H - 1.2, H, 0.2, ox));                                   // roof parapet
  }
  group.add(new THREE.Mesh(mergeGeometries(glass), M.glass), new THREE.Mesh(mergeGeometries(slabs), M.slab), new THREE.Mesh(mergeGeometries(bands), M.band));

  // The crown bridge: a glazed box across the top, over a dark inverted trapezoid with a gold rim and medallion
  const BTOP = 219, BGLASS = 204, BTIP = 171, BW = 31.5, BD = 11;
  const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(BW * 2, BTOP - BGLASS, BD * 2), M.band); bridgeGlass.position.set(0, (BTOP + BGLASS) / 2, 0); group.add(bridgeGlass);
  for (let y = BGLASS; y <= BTOP; y += FLOOR * 1.5) { const s = new THREE.Mesh(new THREE.BoxGeometry(BW * 2 + 0.8, 0.45, BD * 2 + 0.8), M.slab); s.position.set(0, y, 0); group.add(s); }
  const tri = new THREE.Shape(); tri.moveTo(-BW, BGLASS); tri.lineTo(BW, BGLASS); tri.lineTo(GAP / 2, BTIP); tri.lineTo(-GAP / 2, BTIP); tri.closePath();
  const soffit = new THREE.ExtrudeGeometry(tri, { depth: BD * 2, bevelEnabled: false }); soffit.translate(0, 0, -BD); group.add(new THREE.Mesh(soffit, M.soffit));
  const rim = new THREE.CatmullRomCurve3([[-BW, BGLASS], [-GAP / 2, BTIP], [GAP / 2, BTIP], [BW, BGLASS]].map(([x, y]) => new THREE.Vector3(x, y, BD + 0.3)), false, 'catmullrom', 0);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(rim, 64, 0.55, 8, false), M.gold));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.9, 16, 64), M.gold); ring.position.set(0, 189, BD + 0.6); group.add(ring);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(6.6, 48), new THREE.MeshStandardMaterial({ color: 0x9fb4c6, metalness: 0.9, roughness: 0.08 })); disc.position.set(0, 189, BD + 0.4); group.add(disc);
  // glass railing on the bridge roof
  const rail = new THREE.Mesh(new THREE.BoxGeometry(BW * 2, 1.2, BD * 2), new THREE.MeshStandardMaterial({ color: 0xbfd6e4, transparent: true, opacity: 0.35, metalness: 0.2, roughness: 0.05 })); rail.position.set(0, BTOP + 0.6, 0); group.add(rail);

  // Podium with the fluted silver sign panel and the pool deck between the towers
  const pod = new THREE.Mesh(new THREE.BoxGeometry(118, PODIUM, 44), M.podium); pod.position.set(0, PODIUM / 2, -2); group.add(pod);
  for (let y = 4; y < PODIUM; y += 4.5) { const s = new THREE.Mesh(new THREE.BoxGeometry(118.6, 0.4, 44.6), M.slab); s.position.set(0, y, -2); group.add(s); }
  const sign = canvasTex(1024, 360, (g, w, h) => {
    g.fillStyle = '#b9c3cb'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 12) { g.fillStyle = x % 24 ? '#cfd7dd' : '#9eaab4'; g.fillRect(x, 0, 6, h); }
    g.font = '600 150px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe08a'; g.shadowColor = '#ffb640'; g.shadowBlur = 30; g.fillText('F A E N A', w / 2, h / 2 + 8);
  });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(66, 22), new THREE.MeshStandardMaterial({ map: sign, metalness: 0.55, roughness: 0.35, emissive: 0xffffff, emissiveMap: sign, emissiveIntensity: night ? 0.6 : 0.12 }));
  panel.position.set(0, 15, 20.3); group.add(panel);
  const pool = new THREE.Mesh(new THREE.BoxGeometry(GAP + 26, 0.4, 22), M.pool); pool.position.set(0, PODIUM + 0.2, 4); group.add(pool);
  group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return group;
}

export const HERO_MODELS: Record<string, (o?: { night?: boolean }) => THREE.Group> = { 'faena-residences-miami': createFaenaModel };
