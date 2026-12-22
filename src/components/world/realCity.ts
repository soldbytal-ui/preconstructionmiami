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
import { HERO_MODELS, HERO_FACING, HERO_REFLECT, HERO_LITE } from './arch/heroModels';

export type RealSite = { profile: any; name: string; rings: number[][][]; replace: boolean; tag: string; year: number };   // year 9999: no date given
export type RealCity = { select: (slug: string | null) => void; area: (i: number) => void; year: (y: number) => void; dispose: () => void };

const CENTRE = { lat: 25.7665, lng: -80.1905 };                 // origin of the scene
/** The districts covered. `from` is the compass bearing the opening view looks from; each is over water. */
export const REAL_AREAS: { name: string; lat: number; lng: number; r: number; from: number; dist: number; up: number; look?: number[] }[] = [
  { name: 'Brickell & Downtown', lat: 25.7685, lng: -80.1905, r: 1900, from: 105, dist: 1700, up: 560 },
  { name: 'Edgewater & Wynwood', lat: 25.8025, lng: -80.1895, r: 1700, from: 100, dist: 1500, up: 480 },
  { name: 'South Beach', lat: 25.785, lng: -80.1345, r: 2300, from: 80, dist: 950, up: 330 },
  { name: 'Mid & North Beach', lat: 25.835, lng: -80.121, r: 2600, from: 85, dist: 850, up: 300, look: [25.856, -80.1232] },   // most of its towers stand together at the north end
];
export const areaOf = (p: { latitude: number; longitude: number }) => REAL_AREAS.findIndex((a) => Math.hypot((p.longitude - a.lng) * 100200, (p.latitude - a.lat) * 110900) < a.r);
const GROUND = -24.5, DEG = Math.PI / 180;

export function createRealCity(box: HTMLElement, o: {
  apiKey: string; sites: RealSite[]; mobile: boolean;
  start: number; onPick: (slug: string | null) => void; onCredits: (text: string) => void; onReady: () => void; onFail: (why: string) => void;
}): RealCity {
  const tune: Record<string, number> = { sib: 1, anc: 1, dl: 6, css: 0, fall: 0, far: 40000, et: 0, log: 1, ...Object.fromEntries([...new URLSearchParams(window.location.hash.split('?')[1] || '')].map(([k, v]) => [k, Number(v)])) };
  const sizeTiles = () => { if (tune.css) tiles.setResolution(camera, box.clientWidth, box.clientHeight); else tiles.setResolutionFromRenderer(camera, renderer); };
  const renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: !!tune.log });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;          // for our towers; the photographs are shown untouched
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
  renderer.domElement.setAttribute('role', 'img'); renderer.domElement.setAttribute('aria-label', 'Photographed 3D view of Brickell and Downtown Miami with planned towers added');
  box.appendChild(renderer.domElement);

  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xbfd8ea); scene.fog = new THREE.Fog(0xbfd8ea, 3000, 13000);   // same colour, so the land fades into the sky without an edge
  const camera = new THREE.PerspectiveCamera(o.mobile ? 50 : 40, 1, tune.log ? 5 : 10, tune.far);
  // What marks a tower as coming soon: a mint edge light, and a band of light that climbs every one of them together
  const uScan = { value: -100 }, uGlow = { value: 1 };
  const glow = (sh: any) => {
    const lit = sh.fragmentShader.includes('normal_fragment_begin');           // flat-coloured parts carry no surface direction
    sh.uniforms.uScan = uScan; sh.uniforms.uGlowUp = uGlow;
    sh.vertexShader = 'varying float vUp;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvUp = (modelMatrix * vec4(transformed, 1.0)).y + 24.5;');
    sh.fragmentShader = 'uniform float uScan;\nuniform float uGlowUp;\nvarying float vUp;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `{
      float rim = ${lit ? 'pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5)' : '0.0'};
      float d = vUp - uScan, band = exp(-d * d / 60.0) + 0.35 * smoothstep(-70.0, 0.0, d) * step(d, 0.0);
      outgoingLight += vec3(0.16, 1.0, 0.78) * (rim * 0.55 + band * 0.9 + 0.05) * uGlowUp;
    }
    #include <opaque_fragment>`);
  };
  const finish = towerFinish({ patch: glow }); scene.environment = finish.env; scene.environmentIntensity = 0.55;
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
  tiles.errorTarget = tune.et || (o.mobile ? 28 : 12);
  tiles.loadSiblings = !!tune.sib; tiles.loadAncestors = !!tune.anc; tiles.errorFalloff = tune.fall; tiles.errorFalloffDensity = 4e-4;
  (tiles.downloadQueue as any).maxJobsPerOrigin = tune.dl;
  tiles.setCamera(camera); sizeTiles();
  scene.add(tiles.group);
  place.transformLatLonHeightToOrigin(CENTRE.lat * DEG, CENTRE.lng * DEG, 0);
  tiles.group.updateMatrixWorld(true);
  const toWorld = tiles.group.matrixWorld.clone(), toTiles = toWorld.clone().invert();
  const at = (lat: number, lng: number, h: number) => (tiles.ellipsoid as any).getCartographicToPosition(lat * DEG, lng * DEG, h, new THREE.Vector3()).applyMatrix4(toWorld) as THREE.Vector3;
  tiles.addEventListener('load-model', ({ scene: s }: any) => s.traverse((m: any) => { if (m.material) { m.material.toneMapped = false; if (m.material.map) m.material.map.anisotropy = 4; } }));

  const uTime = { value: 0 };

  // ---- our towers
  type Rec = { site: RealSite; group: THREE.Group; model: THREE.Group; full: boolean; shape: THREE.Mesh | null; ground: number; fixed: boolean; pos: THREE.Vector3; r: number; top: number; up: number; want: number; wait: number; beam: THREE.Group; tag: HTMLButtonElement; hidden: boolean };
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
  /** The tower itself, light or full, turned to face the right way. */
  function modelOf(p: any, lite: boolean) {
    const hero = HERO_MODELS[p.slug]?.({ site: true, lite }), group = new THREE.Group();
    if (hero) {
      hero.traverse((m: any) => { if (!m.isMesh) return; m.material.onBeforeCompile = glow; if (HERO_REFLECT.has(p.slug)) m.material.envMap = finish.env; });
      group.add(hero); group.rotation.y = Math.PI - ((HERO_FACING[p.slug] ?? 180) - 180) * DEG;
    } else {
      const detail = lite ? 1 : 2, b = buildTower(p, { detail }), inner = new THREE.Group(); inner.rotation.x = -Math.PI / 2; group.add(inner);
      for (const [kind, g] of Object.entries(b.groups)) {
        const geo = new THREE.BufferGeometry(), c = g.colors;
        for (let i = 0; i < c.length; i++) c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
        geo.setAttribute('position', new THREE.BufferAttribute(g.positions, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(g.normals, 3)); geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
        finish.prepare(kind, geo, b.storey, detail);
        inner.add(new THREE.Mesh(geo, finish.materials[kind] || finish.materials.stone));
      }
      group.rotation.y = Math.PI + (p.rotation || 0) * DEG;
    }
    return group;
  }
  const free = (g: THREE.Object3D, p: any) => g.traverse((m: any) => { m.geometry?.dispose(); if (HERO_MODELS[p.slug]) m.material?.dispose(); });
  function setDetail(rec: Rec, full: boolean) {
    const p = rec.site.profile; if (rec.full === full || (HERO_MODELS[p.slug] && !HERO_LITE.has(p.slug))) { rec.full = full; return; }
    const m = modelOf(p, !full); rec.group.remove(rec.model); free(rec.model, p); rec.group.add(m); rec.model = m; rec.full = full;
  }
  // A shaft of light over each roof and a ring on the ground, so a tower can be found from across the bay
  const shaft = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true); shaft.translate(0, 0.5, 0);
  const lamp = (frag: string) => new THREE.ShaderMaterial({ uniforms: { uTime }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: '#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec2 vQ;\nvarying float vF;\nvarying float vD;\nvoid main() { vQ = uv; vec4 e = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(e.xyz))); vD = length(e.xyz); gl_Position = projectionMatrix * e;\n#include <logdepthbuf_vertex>\n}',
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\nuniform float uTime;\nvarying vec2 vQ;\nvarying float vF;\nvarying float vD;\nvoid main() {\n#include <logdepthbuf_fragment>\n${frag}\n}` });
  const shaftMat = lamp('float a = pow(1.0 - vQ.y, 1.8) * vF * vF * 0.75 * smoothstep(350.0, 1300.0, vD); gl_FragColor = vec4(vec3(0.25, 1.0, 0.8) * a, a);');
  const ringMat = lamp('float d = length(vQ - 0.5) * 2.0, w = fract(uTime * 0.35); float a = smoothstep(0.08, 0.0, abs(d - 0.62)) * 0.8 + smoothstep(0.1, 0.0, abs(d - 0.62 - w * 0.38)) * (1.0 - w) * 0.7; if (d > 1.0) discard; gl_FragColor = vec4(vec3(0.2, 1.0, 0.78) * a, a);');
  const disc = new THREE.PlaneGeometry(1, 1); disc.rotateX(-Math.PI / 2);

  const tags = document.createElement('div'); tags.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none'; box.appendChild(tags);
  function build(site: RealSite) {
    const p = site.profile, model = modelOf(p, true), group = new THREE.Group(); group.add(model);
    const pos = at(p.latitude, p.longitude, GROUND), r = Math.max(p.podiumWidthM || p.widthM || 40, p.podiumDepthM || p.depthM || 40) / 2;
    const beam = new THREE.Group(), s = new THREE.Mesh(shaft, shaftMat), g = new THREE.Mesh(disc, ringMat);
    s.scale.set(5, 260, 5); s.position.y = p.height; g.scale.setScalar(r * 4.6); g.position.y = 2; g.renderOrder = 2; s.renderOrder = 3; beam.add(s, g);
    group.position.set(pos.x, pos.y - p.height - 30, pos.z); beam.position.copy(pos); beam.visible = false;
    const tag = document.createElement('button'); tag.type = 'button'; tag.className = 'pcm-tag'; tag.tabIndex = -1;
    const n = document.createElement('b'), t = document.createElement('span'); n.textContent = site.name; t.textContent = site.tag; tag.append(n, t);
    tag.addEventListener('click', () => { select(p.slug); o.onPick(p.slug); }); tags.appendChild(tag);
    const rec: Rec = { site, group, model, full: false, shape: null, ground: pos.y, fixed: false, pos, r, top: p.height, up: 0, want: site.year <= shownYear ? 1 : 0, wait: 0, beam, tag, hidden: false };
    layShape(rec); scene.add(group, beam); recs.set(p.slug, rec);
  }
  /** Raise the towers due by this year out of the ground, west to east like a wave, and lower the rest. */
  let shownYear = 0;
  function year(y: number) {
    shownYear = y; const list = [...recs.values()].filter((r) => (r.site.year <= y ? 1 : 0) !== r.want).sort((a, b) => a.pos.x - b.pos.x);
    list.forEach((r, i) => { r.want = r.site.year <= y ? 1 : 0; r.wait = Math.min(2.2, i * 0.09); });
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
    if (Math.abs(y - rec.ground) > 0.3) { rec.ground = y; rec.beam.position.y = y; layShape(rec); }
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
  // each district opens from over the water (x is west, z is north)
  const spot = REAL_AREAS.map((a) => at(a.lat, a.lng, GROUND));
  const heart = REAL_AREAS.map((a, i) => { if (a.look) return at(a.look[0], a.look[1], GROUND); const s = o.sites.filter((q) => q.replace && areaOf(q.profile) === i).map((q) => q.profile), n = s.length; return n ? at(s.reduce((t, p) => t + p.latitude, 0) / n, s.reduce((t, p) => t + p.longitude, 0) / n, GROUND) : spot[i]; });
  let here = 0;
  const area = (i: number, now = false) => {
    here = i; const a = REAL_AREAS[i], c = heart[i], b = a.from * DEG, d = a.dist * (o.mobile ? 1.25 : 1);
    goTo(new THREE.Vector3(c.x, GROUND + 90, c.z), new THREE.Vector3(c.x - Math.sin(b) * d, GROUND + a.up, c.z + Math.cos(b) * d), now);
  };
  area(o.start, true);
  controls.addEventListener('start', () => { fly = null; });
  let chosen: Rec | null = null;
  function select(slug: string | null) {
    if (!slug) { chosen = null; return; }
    const rec = slug ? recs.get(slug) : null; if (!rec) return;
    here = Math.max(0, areaOf(rec.site.profile)); if (!o.mobile || HERO_LITE.has(rec.site.profile.slug)) setDetail(rec, true);
    chosen = rec;
    const d = Math.max(330, rec.top * (o.mobile ? 2.9 : 2.1)), from = Math.atan2(camera.position.z - rec.pos.z, camera.position.x - rec.pos.x);
    const eyeAt = (a: number) => new THREE.Vector3(rec.pos.x + Math.cos(a) * d, rec.ground + rec.top * 0.8, rec.pos.z + Math.sin(a) * d);
    // stand where the tower is least hidden by its neighbours, turning as little as possible from the present view
    const others: THREE.Object3D[] = [tiles.group, ...[...recs.values()].filter((r) => r !== rec && r.up > 0.5).map((r) => r.model)];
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
    for (const rec of recs.values()) { if (rec.up < 0.5) continue; const h = ray.intersectObject(rec.model, true)[0]; if (h && h.distance < best) { best = h.distance; slug = rec.site.profile.slug; } }
    if (slug) { const wall = ray.intersectObject(tiles.group, true)[0]; if (wall && wall.distance < best - 3) slug = null; }
    o.onPick(slug);
  };
  renderer.domElement.addEventListener('pointerdown', pd); renderer.domElement.addEventListener('pointerup', pu);

  // ---- name tags: the nearest towers in view, never overlapping, dimmed when a building stands in front
  const v = new THREE.Vector3(); let look = 0;
  /** Whether one of our towers, taken as a plain upright cylinder, stands between the eye and a point. */
  const standsBefore = (q: Rec, to: THREE.Vector3) => {
    const c = camera.position, dx = to.x - c.x, dz = to.z - c.z, k = ((q.pos.x - c.x) * dx + (q.pos.z - c.z) * dz) / (dx * dx + dz * dz || 1);
    return k > 0.02 && k < 0.98 && Math.hypot(c.x + dx * k - q.pos.x, c.z + dz * k - q.pos.z) < (q.site.profile.widthM || 30) * 0.45 && c.y + (to.y - c.y) * k < q.ground + q.top;
  };
  function placeTags() {
    const w = box.clientWidth, h = box.clientHeight, taken: number[][] = w < 700 ? [[0, 0, w, 116]] : chosen ? [[0, 0, 470, 116], [w - 350, h - 430, w, h]] : [[0, 0, 470, 116]], list = [...recs.values()], max = o.mobile ? 7 : 16;
    const seen = list.map((r) => { v.set(r.pos.x, r.ground + r.top + 10, r.pos.z); const d = v.distanceTo(camera.position); v.project(camera); return { r, d, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, on: r.up > 0.9 && v.z < 1 && Math.abs(v.x) < 0.98 && v.y < 1 && v.y > -0.7 && d < 4200 }; }).sort((a, b) => (a.r === chosen ? -1 : b.r === chosen ? 1 : a.d - b.d));
    // our own towers are checked every time; the photographed city, which costs more, one tag at a time
    const inView = seen.filter((s) => s.on), one = !fly && inView.length ? inView[look++ % inView.length] : null;
    if (one) { v.set(one.r.pos.x, one.r.ground + one.r.top + 6, one.r.pos.z); ray.set(camera.position, v.clone().sub(camera.position).normalize()); ray.far = one.d - 20; one.r.hidden = ray.intersectObject(tiles.group, true).length > 0; ray.far = Infinity; }
    let n = 0;
    for (const s of seen) {
      const el = s.r.tag, W = el.offsetWidth || 130, H = 40; let top = Math.max(w < 700 ? 124 : 12, s.y - H - 8); const x = Math.max(6, Math.min(w - W - 6, s.x - W / 2));
      const clash = () => taken.some((t) => x - 4 < t[2] && t[0] < x + W + 4 && top - 3 < t[3] && t[1] < top + H + 3);
      for (let i = 0; i < 2 && clash() && top > 60; i++) top -= H + 7;           // no room: move up its own beam of light
      const ok = s.on && n < max && (s.r === chosen || (!s.r.hidden && !list.some((q) => q !== s.r && q.up === 1 && standsBefore(q, v.set(s.r.pos.x, s.r.ground + s.r.top + 6, s.r.pos.z))))) && !clash();
      if (ok) { taken.push([x - 4, top - 3, x + W + 4, top + H + 3]); n++; el.style.transform = `translate(${Math.round(x)}px, ${Math.round(top)}px)`; }
      el.classList.toggle('on', ok); el.classList.toggle('sel', s.r === chosen);
    }
  }

  // ---- running
  let ready = false, failed = false, credits = '', raf = 0, last = performance.now(), tick = 0;
  tiles.addEventListener('load-error', ({ tile, error }: any) => {
    if (tile || ready || failed) return;          // a single missing tile is not a failure
    failed = true; console.warn('realistic view', error); o.onFail(String(error?.message || error));
  });
  const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); sizeTiles(); };
  const ro = new ResizeObserver(fit); ro.observe(box); fit();
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (document.hidden) { last = now; return; }
    const dt = Math.min(0.1, (now - last) / 1000); last = now; tick++;
    if (queue.length && (ready || tick > 20)) build(queue.shift()!);           // one tower a frame, so it never freezes
    // towers climb out of the ground; the photographed street hides the part still below it
    uTime.value += dt; uScan.value = still ? -500 : ((uTime.value * 62) % 560) - 60;
    for (const r of recs.values()) {
      if (r.wait > 0) r.wait -= dt; else if (r.up !== r.want) r.up = still ? r.want : r.want > r.up ? Math.min(1, r.up + dt / 1.9) : Math.max(0, r.up - dt / 1.2);
      const k = 1 - Math.pow(1 - r.up, 3); r.group.visible = r.up > 0 && camera.position.distanceToSquared(r.pos) < 2.6e7; r.group.position.y = r.ground - (1 - k) * (r.top + 30); r.beam.visible = r.up > 0.9 && r.group.visible;
    }
    if (tick % 3 === 0) placeTags();
    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.7); const k = fly.t * fly.t * (3 - 2 * fly.t);
      controls.target.lerpVectors(fly.a[0], fly.b[0], k); camera.position.lerpVectors(fly.a[1], fly.b[1], k); if (fly.t === 1) fly = null;
    }
    // stay over the area that is covered; each new district means more tiles for the visitor to download
    const t = controls.target; if (!fly) {
      let near = here, gap = Infinity; spot.forEach((c, i) => { const g = Math.hypot(t.x - c.x, t.z - c.z) - REAL_AREAS[i].r; if (g < gap) { gap = g; near = i; } }); here = near;
      if (gap > 0) { const c = spot[near], k = REAL_AREAS[near].r / (REAL_AREAS[near].r + gap), x = c.x + (t.x - c.x) * k, z = c.z + (t.z - c.z) * k; camera.position.x += x - t.x; camera.position.z += z - t.z; t.x = x; t.z = z; }
    }
    t.y = Math.max(GROUND, Math.min(320, t.y));
    controls.update(); if (camera.position.y < GROUND + 12) camera.position.y = GROUND + 12;
    camera.updateMatrixWorld(); tiles.update(); renderer.render(scene, camera);
    if (tick % 30 === 0) {
      if (!ready && tiles.visibleTiles.size) { ready = true; o.onReady(); }
      const c = tiles.getAttributions().filter((a: any) => a.type === 'string').map((a: any) => a.value).join('; '); if (c !== credits) { credits = c; o.onCredits(c); }
      const s = (tiles as any).stats;
      if (ready && !(s.downloading + s.parsing + (s.queued || 0))) { const near = [...recs.values()].filter((r) => !r.fixed && r.up === 1 && camera.position.distanceTo(r.pos) < 2600)[0]; if (near) { settle(near); near.fixed = camera.position.distanceTo(near.pos) < 1400; } }
      if (ready && !o.mobile && !fly && !queue.length) {   // the nearest few get their full detail, one at a time
        const by = [...recs.values()].filter((r) => r.up === 1).map((r) => ({ r, d: camera.position.distanceTo(r.pos) })).sort((a, b) => a.d - b.d);
        const add = by.slice(0, 7).find((x) => !x.r.full && x.d < 1300), drop = by.slice(12).find((x) => x.r.full && x.r !== chosen);
        if (add) setDetail(add.r, true); else if (drop) setDetail(drop.r, false);
      }
    }
  };
  raf = requestAnimationFrame(loop);

  return {
    select, area: (i) => { chosen = null; area(i); }, year,
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); tiles.dispose(); draco.dispose();
      tags.remove(); for (const r of recs.values()) free(r.model, r.site.profile); shaft.dispose(); disc.dispose(); shaftMat.dispose(); ringMat.dispose();
      finish.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
