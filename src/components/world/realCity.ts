/**
 * The Realistic view: Google's Photorealistic 3D Tiles (the photographed city) with our own tower models standing in it.
 * Kept apart from the Mapbox map on purpose: Google's terms do not allow its map content on another company's map.
 *
 * Billing: one root request each time this is created (it covers about three hours of tiles). So it is created only
 * after someone opens the view, never by a page simply being loaded.
 *
 * Scene: metres, y up, x west, z north, origin at CENTRE. Google's heights are above the ellipsoid, which in Miami is
 * roughly 24 m higher than the ground, so each tower's ground level is measured from the tiles around it.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { TilesRenderer } from '3d-tiles-renderer/three';
import { GLTFExtensionsPlugin, ReorientationPlugin, TileFlatteningPlugin, TilesFadePlugin } from '3d-tiles-renderer/three/plugins';
import { GoogleCloudAuthPlugin } from '3d-tiles-renderer/core/plugins';
import { buildTower } from './arch/towerGeometry';
import { towerFinish } from './arch/towerFinish';
import { HERO_MODELS, HERO_FACING, HERO_REFLECT } from './arch/heroModels';

export type RealSite = { profile: any; name: string; rings: number[][][]; replace: boolean };
export type RealCity = { select: (slug: string | null) => void; home: () => void; dispose: () => void };

export const CENTRE = { lat: 25.7665, lng: -80.1905 };
export const REACH_M = 1500;
const GROUND = -24.5, DEG = Math.PI / 180;

export function createRealCity(box: HTMLElement, o: {
  apiKey: string; sites: RealSite[]; mobile: boolean;
  onPick: (slug: string | null) => void; onCredits: (text: string) => void; onReady: () => void; onFail: (why: string) => void;
}): RealCity {
  const renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;          // for our towers; the photographs are shown untouched
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
  renderer.domElement.setAttribute('role', 'img'); renderer.domElement.setAttribute('aria-label', 'Photographed 3D view of Brickell and Downtown Miami with planned towers added');
  box.appendChild(renderer.domElement);

  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xbfd8ea); scene.fog = new THREE.Fog(0xbfd8ea, 3000, 13000);   // same colour, so the land fades into the sky without an edge
  const camera = new THREE.PerspectiveCamera(o.mobile ? 50 : 40, 1, 5, 40000);
  const finish = towerFinish(); scene.environment = finish.env; scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x9c9078, 1.2));
  const sun = new THREE.DirectionalLight(0xfff0da, 2.7); sun.position.set(-500, 1100, -700); scene.add(sun);   // from the south-east, as in most of the photographs

  // ---- the photographed city
  const tiles = new TilesRenderer();
  const draco = new DRACOLoader().setDecoderPath('/draco/');
  tiles.registerPlugin(new GoogleCloudAuthPlugin({ apiToken: o.apiKey }) as any);
  tiles.registerPlugin(new GLTFExtensionsPlugin({ dracoLoader: draco }) as any);
  const place = new ReorientationPlugin({ lat: CENTRE.lat * DEG, lon: CENTRE.lng * DEG, height: 0 }) as any;
  const flat = new TileFlatteningPlugin() as any;
  tiles.registerPlugin(place); tiles.registerPlugin(flat); tiles.registerPlugin(new TilesFadePlugin({ fadeDuration: 250 }) as any);
  tiles.errorTarget = o.mobile ? 28 : 12;
  tiles.setCamera(camera); tiles.setResolutionFromRenderer(camera, renderer);
  scene.add(tiles.group);
  place.transformLatLonHeightToOrigin(CENTRE.lat * DEG, CENTRE.lng * DEG, 0);
  tiles.group.updateMatrixWorld(true);
  const toWorld = tiles.group.matrixWorld.clone(), toTiles = toWorld.clone().invert();
  const at = (lat: number, lng: number, h: number) => (tiles.ellipsoid as any).getCartographicToPosition(lat * DEG, lng * DEG, h, new THREE.Vector3()).applyMatrix4(toWorld) as THREE.Vector3;
  tiles.addEventListener('load-model', ({ scene: s }: any) => s.traverse((m: any) => { if (m.material) { m.material.toneMapped = false; if (m.material.map) m.material.map.anisotropy = 4; } }));

  // ---- our towers
  type Rec = { site: RealSite; group: THREE.Group; shape: THREE.Mesh | null; ground: number; fixed: boolean; pos: THREE.Vector3; r: number; top: number };
  const recs = new Map<string, Rec>();
  const down = new THREE.Vector3(0, -1, 0).transformDirection(toTiles);
  function layShape(rec: Rec) {
    // everything photographed inside the lot is pressed down to street level, so the old building does not poke through
    if (!rec.site.replace) return;
    if (rec.shape) { flat.deleteShape(rec.shape); rec.shape.geometry.dispose(); }
    const parts: number[] = [], p = rec.site.profile;
    const ring = (pts: THREE.Vector2[]) => { for (const f of THREE.ShapeUtils.triangulateShape(pts, [])) for (const i of f) parts.push(pts[i].x, rec.ground - 0.4, pts[i].y); };
    for (const r of rec.site.rings) {
      const pts = r.map(([lng, lat]) => { const v = at(lat, lng, 0); return new THREE.Vector2(v.x, v.z); });
      if (pts.length > 3 && pts[0].distanceTo(pts[pts.length - 1]) < 0.01) pts.pop();
      if (pts.length > 2) ring(pts);
    }
    const w = (p.podiumWidthM || p.widthM * 1.2) / 2 + 2, d = (p.podiumDepthM || p.depthM * 1.2) / 2 + 2, a = Math.PI + (p.rotation || 0) * DEG;
    ring([[-w, -d], [w, -d], [w, d], [-w, d]].map(([x, z]) => new THREE.Vector2(rec.pos.x + x * Math.cos(a) + z * Math.sin(a), rec.pos.z - x * Math.sin(a) + z * Math.cos(a))));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(parts, 3)); g.applyMatrix4(toTiles);
    rec.shape = new THREE.Mesh(g); flat.addShape(rec.shape, down);
  }
  function build(site: RealSite) {
    const p = site.profile, hero = HERO_MODELS[p.slug]?.({ site: true, lite: o.mobile }), group = new THREE.Group();
    if (hero) {
      if (HERO_REFLECT.has(p.slug)) hero.traverse((m: any) => { if (m.isMesh) m.material.envMap = finish.env; });
      group.add(hero); group.rotation.y = Math.PI - ((HERO_FACING[p.slug] ?? 180) - 180) * DEG;
    } else {
      const b = buildTower(p, { detail: o.mobile ? 1 : 2 }), inner = new THREE.Group(); inner.rotation.x = -Math.PI / 2; group.add(inner);
      for (const [kind, g] of Object.entries(b.groups)) {
        const geo = new THREE.BufferGeometry(), c = g.colors;
        for (let i = 0; i < c.length; i++) c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
        geo.setAttribute('position', new THREE.BufferAttribute(g.positions, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(g.normals, 3)); geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
        finish.prepare(kind, geo, b.storey, o.mobile ? 1 : 2);
        inner.add(new THREE.Mesh(geo, finish.materials[kind] || finish.materials.stone));
      }
      group.rotation.y = Math.PI + (p.rotation || 0) * DEG;
    }
    const pos = at(p.latitude, p.longitude, GROUND); group.position.copy(pos); group.userData.slug = p.slug;
    const rec: Rec = { site, group, shape: null, ground: pos.y, fixed: false, pos, r: Math.max(p.podiumWidthM || p.widthM || 40, p.podiumDepthM || p.depthM || 40) / 2, top: p.height };
    layShape(rec); scene.add(group); recs.set(p.slug, rec);
  }
  const queue = o.sites.filter((s) => s.replace).sort((a, b) => b.profile.height - a.profile.height);   // finished buildings are already in the photographs

  /** Read street level off the tiles around a tower, once they are detailed enough, and set the tower on it. */
  const ray = new THREE.Raycaster(); (ray as any).firstHitOnly = true;
  function settle(rec: Rec) {
    const hs: number[] = [];
    for (const dr of [14, 26]) for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2; ray.set(new THREE.Vector3(rec.pos.x + Math.cos(a) * (rec.r * 1.25 + dr), 600, rec.pos.z + Math.sin(a) * (rec.r * 1.25 + dr)), new THREE.Vector3(0, -1, 0));
      const h = ray.intersectObject(tiles.group, true)[0]; if (h) hs.push(h.point.y);
    }
    if (hs.length < 10) return false;
    hs.sort((a, b) => a - b); const y = hs[Math.floor(hs.length * 0.2)];     // streets, not roofs or trees
    if (Math.abs(y - rec.pos.y) > 15) return false;                            // not believable: keep the regional figure
    if (Math.abs(y - rec.ground) > 0.3) { rec.ground = y; rec.group.position.y = y; layShape(rec); }
    return true;
  }

  // ---- camera
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.screenSpacePanning = false; controls.zoomToCursor = !o.mobile;
  controls.minDistance = 90; controls.maxDistance = 3800; controls.maxPolarAngle = Math.PI / 2 - 0.06; controls.rotateSpeed = 0.5; controls.zoomSpeed = 0.7;
  let fly: { t: number; a: [THREE.Vector3, THREE.Vector3]; b: [THREE.Vector3, THREE.Vector3] } | null = null;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function goTo(target: THREE.Vector3, eye: THREE.Vector3, now = false) {
    if (now || still) { controls.target.copy(target); camera.position.copy(eye); fly = null; controls.update(); return; }
    fly = { t: 0, a: [controls.target.clone(), camera.position.clone()], b: [target, eye] };
  }
  // the opening view: over Biscayne Bay looking west (east is -x here)
  const home = (now = false) => goTo(new THREE.Vector3(0, GROUND + 90, 0), new THREE.Vector3(o.mobile ? -2100 : -1650, 560, -420), now);
  home(true);
  controls.addEventListener('start', () => { fly = null; });
  function select(slug: string | null) {
    const rec = slug ? recs.get(slug) : null; if (!rec) return;
    const d = Math.max(330, rec.top * (o.mobile ? 2.9 : 2.1)), from = Math.atan2(camera.position.z - rec.pos.z, camera.position.x - rec.pos.x);
    const eyeAt = (a: number) => new THREE.Vector3(rec.pos.x + Math.cos(a) * d, rec.ground + rec.top * 0.8, rec.pos.z + Math.sin(a) * d);
    // stand where the tower is least hidden by its neighbours, turning as little as possible from the present view
    const others: THREE.Object3D[] = [tiles.group, ...[...recs.values()].filter((r) => r !== rec).map((r) => r.group)];
    let best = from, cost = Infinity;
    for (let i = 0; i < 16; i++) {
      const turn = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 8), eye = eyeAt(from + turn); let c = Math.abs(turn) * 0.35;
      for (const h of [0.2, 0.45, 0.7, 0.95]) for (const side of [-1, 1]) {
        const at = new THREE.Vector3(rec.pos.x - Math.sin(from + turn) * side * rec.r * 0.5, rec.ground + rec.top * h, rec.pos.z + Math.cos(from + turn) * side * rec.r * 0.5), dir = at.clone().sub(eye), far = dir.length() - rec.r * 1.3;
        ray.set(eye, dir.normalize()); ray.far = far; if (ray.intersectObjects(others, true).length) c += h > 0.4 ? 1 : 0.4; ray.far = Infinity;
      }
      if (c < cost) { cost = c; best = from + turn; }
    }
    goTo(new THREE.Vector3(rec.pos.x, rec.ground + rec.top * 0.46, rec.pos.z), eyeAt(best));
  }

  // a click (not a drag) on one of our towers opens its card
  let downAt: [number, number] | null = null;
  const pd = (e: PointerEvent) => { downAt = [e.clientX, e.clientY]; };
  const pu = (e: PointerEvent) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    let best = Infinity, slug: string | null = null;
    for (const rec of recs.values()) { const h = ray.intersectObject(rec.group, true)[0]; if (h && h.distance < best) { best = h.distance; slug = rec.site.profile.slug; } }
    if (slug) { const wall = ray.intersectObject(tiles.group, true)[0]; if (wall && wall.distance < best - 3) slug = null; }
    o.onPick(slug);
  };
  renderer.domElement.addEventListener('pointerdown', pd); renderer.domElement.addEventListener('pointerup', pu);

  // ---- running
  let ready = false, failed = false, credits = '', raf = 0, last = performance.now(), tick = 0;
  tiles.addEventListener('load-error', ({ tile, error }: any) => {
    if (tile || ready || failed) return;          // a single missing tile is not a failure
    failed = true; console.warn('realistic view', error); o.onFail(String(error?.message || error));
  });
  const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); tiles.setResolutionFromRenderer(camera, renderer); };
  const ro = new ResizeObserver(fit); ro.observe(box); fit();
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (document.hidden) { last = now; return; }
    const dt = Math.min(0.1, (now - last) / 1000); last = now; tick++;
    if (queue.length && (ready || tick > 20)) build(queue.shift()!);           // one tower a frame, so it never freezes
    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.7); const k = fly.t * fly.t * (3 - 2 * fly.t);
      controls.target.lerpVectors(fly.a[0], fly.b[0], k); camera.position.lerpVectors(fly.a[1], fly.b[1], k); if (fly.t === 1) fly = null;
    }
    // stay over the area that is covered; each new district means more tiles for the visitor to download
    const t = controls.target, far = Math.hypot(t.x, t.z); if (far > REACH_M) { const k = REACH_M / far; camera.position.x += t.x * k - t.x; camera.position.z += t.z * k - t.z; t.x *= k; t.z *= k; }
    t.y = Math.max(GROUND, Math.min(320, t.y));
    controls.update(); if (camera.position.y < GROUND + 12) camera.position.y = GROUND + 12;
    camera.updateMatrixWorld(); tiles.update(); renderer.render(scene, camera);
    if (tick % 30 === 0) {
      if (!ready && tiles.visibleTiles.size) { ready = true; o.onReady(); }
      const c = tiles.getAttributions().filter((a: any) => a.type === 'string').map((a: any) => a.value).join('; '); if (c !== credits) { credits = c; o.onCredits(c); }
      const s = (tiles as any).stats;
      if (ready && !(s.downloading + s.parsing + (s.queued || 0))) { const near = [...recs.values()].filter((r) => !r.fixed && camera.position.distanceTo(r.pos) < 2600)[0]; if (near) { settle(near); near.fixed = camera.position.distanceTo(near.pos) < 1400; } }
    }
  };
  raf = requestAnimationFrame(loop);

  return {
    select, home: () => home(),
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); tiles.dispose(); draco.dispose();
      for (const r of recs.values()) r.group.traverse((m: any) => m.geometry?.dispose());
      finish.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
