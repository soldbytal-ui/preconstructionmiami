/**
 * The city map: Google's Photorealistic 3D Tiles (the photographed city) with our own tower models standing in it.
 * Kept apart from the Mapbox map on purpose: Google's terms do not allow its map content on another company's map.
 *
 * Billing: one root request each time this is created (it covers about three hours of tiles). CityMap.tsx decides when.
 *
 * Speed (measured 22 Dec 2026, 1280x800): loading only the tiles that are drawn, many at once, coarse first and then
 * sharp, cut the opening view from 45 MB over 56 s to about 10 MB over 4 s. Those settings are marked "speed" below.
 *
 * Scene: metres, y up, x west, z north. The origin moves to whichever place is being looked at, so the ground stays flat
 * from Coral Gables to West Palm Beach. Google's heights are above the ellipsoid, roughly 24 m under the streets here,
 * so each tower's ground level is measured from the tiles around it.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { TilesRenderer } from '3d-tiles-renderer/three';
import { GLTFExtensionsPlugin, ReorientationPlugin, TilesFadePlugin } from '3d-tiles-renderer/three/plugins';
import { countOpening } from './countOpening';
import { GoogleCloudAuthPlugin } from '3d-tiles-renderer/core/plugins';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LotsPlugin } from './lots';
import { buildTower } from './arch/builder';
import { addRealism } from './arch/realism';
import { towerFinish } from './arch/towerFinish';
import { hasHero, hero as heroOf, loadHero, HERO_FACING, HERO_REFLECT, HERO_LITE } from './arch/heroIndex';

export type Stage = 'all' | 'planned' | 'building' | 'done';
/** One of our planned towers. `year` 9999: no date given. */
export type RealSite = { profile: any; name: string; rings: number[][][]; tag: string; year: number; stage: Stage; /** Colour of its stage, for the view of new towers only */ hue?: string;
  /** Offices, rentals and other proposals that are not on our list of homes for sale: a tower with a plain label and its own switch */ other?: boolean };
/** A name on something that is already in the photographs, or that we have no model for. */
export type RealPin = { id: string; kind: 'done' | 'cons' | 'rail'; name: string; note: string; lat: number; lng: number; top: number; big?: boolean };
export type Spot = { lat: number; lng: number; from: number; dist: number; up: number };
export type RealCity = {
  addSites: (s: RealSite[]) => void; addPins: (p: RealPin[]) => void; showPins: (kinds: RealPin['kind'][]) => void;
  filter: (stage: Stage, year: number) => void;
  /** Show or hide the towers marked `other`. */
  others: (on: boolean) => void;
  select: (slug: string | null) => void; go: (to: Spot) => void;
  /** Fly close to a building that is in the photographs. */
  frame: (lat: number, lng: number, topM: number) => void;
  /** New towers only: the photographed city turns pale and every tower shows the colour of its stage. */
  solo: (on: boolean) => void;
  floorView: (heightM: number | null, bearing?: number) => void;
  /** One slow turn round the building last chosen; with reduced motion, a quarter turn at once. False when there is nothing to turn round. */
  spin: (on: boolean) => boolean;
  rail: (lines: { kind: string; line: number[][] }[] | null) => void;
  /** The home page's opening picture: a quiet view behind the headline. False hands the map to the visitor. */
  backdrop: (on: boolean) => void;
  /** Let the quiet view drift, or hold it still. */
  drift: (on: boolean) => void;
  dispose: () => void;
};
type Rec = { site: RealSite; group: THREE.Group; model: THREE.Group; full: boolean; ok: boolean; later?: boolean; ground: number; fixed: boolean; pos: THREE.Vector3; r: number; top: number; up: number; want: number; wait: number };
type Tag = { el: HTMLButtonElement; rec?: Rec; pin?: RealPin; pos: THREE.Vector3; roof?: boolean; probe?: { i: number; best: THREE.Vector3 | null; x: number; z: number }; hidden: boolean; eye?: THREE.Vector3; w?: number };   // eye: where the camera stood when `hidden` was last checked

const GROUND = -24.5, DEG = Math.PI / 180;
const metres = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => Math.hypot((a.lng - b.lng) * 100200, (a.lat - b.lat) * 110900);

export function createRealCity(box: HTMLElement, o: {
  apiKey: string; mobile: boolean; start: Spot; embed?: boolean;
  onPick: (slug: string | null) => void; onPin: (p: RealPin) => void; onCredits: (text: string) => void; onReady: () => void; onBusy: (busy: boolean) => void; onFail: (why: string) => void; onLook: (bearing: number) => void; onSpin?: (on: boolean) => void;
  /** Home page: open as a quiet picture that drifts slowly, without the light on the towers */ backdrop?: boolean; onDrift?: (on: boolean) => void;
}): RealCity {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // speed: no logarithmic depth buffer (it switches off the graphics card's early rejection of hidden surfaces)
  const renderer = new THREE.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2, powerPreference: 'high-performance' });
  let ratio = Math.min(window.devicePixelRatio || 1, o.mobile ? 1.5 : 1.75); renderer.setPixelRatio(ratio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;          // for our towers; the photographs are shown untouched
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
  renderer.domElement.setAttribute('role', 'application'); renderer.domElement.setAttribute('aria-label', 'Photographed 3D view of South Florida with planned towers added. Arrow keys move, Shift with the arrows turns and tilts, plus and minus zoom, Enter opens the tower in the middle, Escape closes it.');
  renderer.domElement.tabIndex = o.backdrop ? -1 : 0;
  box.appendChild(renderer.domElement);

  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xbfd8ea); scene.fog = new THREE.Fog(0xbfd8ea, 3000, 13000);   // same colour, so the land fades into the sky without an edge
  // the sky deepens upwards and meets the haze at the horizon in the same colour
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position * 100.0, 1.0); }', fragmentShader: 'varying vec3 vDir; void main(){ float h = clamp(normalize(vDir).y * 2.6, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.749, 0.847, 0.918), vec3(0.33, 0.58, 0.80), pow(h, 0.75)), 1.0); }' }));
  sky.renderOrder = -1000; sky.frustumCulled = false; scene.add(sky);
  let quiet = !!o.backdrop;
  const FOV = o.mobile ? 50 : 40;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 8, 13500);   // speed: nothing past the haze is asked for
  // What marks a tower as coming soon: a mint edge light, and a band of light that climbs every one of them together
  const uScan = { value: -100 }, uGlow = { value: 1 };
  const glow = (sh: any) => {
    const lit = sh.fragmentShader.includes('normal_fragment_begin');           // flat-coloured parts carry no surface direction
    sh.uniforms.uScan = uScan; sh.uniforms.uGlowUp = uGlow;
    sh.vertexShader = 'varying float vUp;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvUp = (modelMatrix * vec4(transformed, 1.0)).y + 24.5;');
    sh.fragmentShader = 'uniform float uScan;\nuniform float uGlowUp;\nvarying float vUp;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `{
      float rim = ${lit ? 'pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5)' : '0.0'};
      float d = vUp - uScan, band = exp(-d * d / 60.0) + 0.35 * smoothstep(-70.0, 0.0, d) * step(d, 0.0);
      // the edge light follows the brightness of what it falls on, or bronze and dark glass turn green
      float own = smoothstep(0.0, 0.35, dot(outgoingLight, vec3(0.3, 0.6, 0.1)));
      outgoingLight += vec3(0.16, 1.0, 0.78) * (rim * mix(0.04, 0.2, own) + band * 0.9 + 0.004) * uGlowUp;
    }
    #include <opaque_fragment>`);
  };
  const finish = towerFinish({ patch: glow }); scene.environment = finish.env; scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x9c9078, 1.2));
  const SUN = new THREE.Vector3(-500, 1100, -700).normalize(), sun = new THREE.DirectionalLight(0xfff0da, 2.9); sun.position.copy(SUN); scene.add(sun, sun.target);   // from the south-east, as in most of the photographs

  // One tower at a time throws a real shadow, on itself and on the streets beside it: the one being looked at. It is drawn
  // once when that tower changes, not in every frame.
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true; sun.shadow.mapSize.setScalar(o.mobile ? 1024 : 2048);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: 0x0b1a26, opacity: 0.42, depthWrite: false, toneMapped: false })); shade.receiveShadow = true; shade.renderOrder = 1; shade.visible = false; scene.add(shade);
  let shaded = '';
  function shadeOn(rec: Rec | null) {
    const sign = rec ? rec.site.profile.slug + rec.full + rec.ground.toFixed(1) + Math.round(rec.pos.x) : ''; if (sign === shaded) return; shaded = sign; shade.visible = !!rec;
    for (const q of recs.values()) q.model.traverse((m: any) => { if (m.isMesh) m.castShadow = q === rec && !m.material.transparent; });
    if (rec) {
      const mid = new THREE.Vector3(rec.pos.x, rec.ground + rec.top / 2, rec.pos.z), R = Math.hypot(rec.top / 2, rec.r * 1.6) + 12, away = rec.top * Math.hypot(SUN.x, SUN.z) / SUN.y, side = away + rec.r * 4 + 40;
      sun.target.position.copy(mid); sun.position.copy(mid).addScaledVector(SUN, R * 3); Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 5 + away }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = Math.max(0.08, R / 700); sun.shadow.bias = -0.0006;
      shade.position.set(rec.pos.x - (SUN.x / SUN.y) * rec.top * 0.5, rec.ground + 0.9, rec.pos.z - (SUN.z / SUN.y) * rec.top * 0.5); shade.scale.set(side, 1, side); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    }
    renderer.shadowMap.needsUpdate = true;
  }

  // ---- the photographed city
  const tiles = new TilesRenderer();
  const draco = new DRACOLoader().setDecoderPath('/draco/'); draco.preload();
  tiles.registerPlugin(new GoogleCloudAuthPlugin({ apiToken: o.apiKey }) as any);
  countOpening();
  tiles.registerPlugin(new GLTFExtensionsPlugin({ dracoLoader: draco }) as any);
  let origin = { lat: o.start.lat, lng: o.start.lng };
  const place = new ReorientationPlugin({ lat: origin.lat * DEG, lon: origin.lng * DEG, height: 0 }) as any;
  const lots = new LotsPlugin();
  tiles.registerPlugin(place); tiles.registerPlugin(lots as any); tiles.registerPlugin(new TilesFadePlugin({ fadeDuration: 220 }) as any);
  // speed: fetch only the tiles that will be drawn, not their coarser parents or their neighbours, and many at once
  tiles.loadAncestors = false; tiles.loadSiblings = false; (tiles.downloadQueue as any).maxJobsPerOrigin = 48; (tiles as any).parseQueue.maxJobs = 16;
  tiles.errorFalloff = 14; tiles.errorFalloffDensity = 4e-4;      // speed: far-off blocks may be softer
  const COARSE = o.mobile ? 80 : 60, BEST = o.mobile ? 21 : 15; let SHARP = BEST;
  tiles.errorTarget = COARSE;                                       // speed: the whole view first, then sharpen it
  // Room for loaded pieces. When it is full the library stops loading, which left close-up streets blurry on large
  // screens with its usual 430 MB: a sharp full-screen view needs more than that. Old pieces are also let go sooner.
  const store = tiles.lruCache as any, ram = (navigator as any).deviceMemory || 8, ROOF = o.mobile ? 300e6 : ram >= 8 ? 1300e6 : ram >= 4 ? 800e6 : 500e6;
  store.maxBytesSize = ROOF; store.minBytesSize = ROOF * 0.6; store.unloadPercent = 0.25;
  tiles.setCamera(camera);
  // speed: what the visitor is looking at comes first. Pieces around that spot are fetched ahead of the rest and stay one
  // step sharper while the city around them is still filling in. Measured with scripts/city-speed (26 Dec 2026).
  const focus = new THREE.Vector3(), LEAD = 2; let reach = 400;
  const aim = () => { const [to, eye] = fly ? fly.b : [controls.target, camera.position]; focus.copy(to).applyMatrix4(toTiles); reach = Math.max(250, Math.min(900, to.distanceTo(eye) * 0.6)); };
  const judge = (tiles as any).calculateTileViewError.bind(tiles) as (tile: any, out: any) => void;
  (tiles as any).calculateTileViewError = (tile: any, out: any) => {
    judge(tile, out); tile.away = tile.engineData.boundingVolume.distanceToPoint(focus);
    if (tile.away < reach && out.inView && tiles.errorTarget > SHARP) out.error *= LEAD;
  };
  const order = (a: any, b: any) => {                               // 1: a goes first
    const x = a.traversal, y = b.traversal; if (!x || !y) return 0;
    if (x.used !== y.used) return x.used ? 1 : -1;
    if (x.inFrustum !== y.inFrustum) return x.inFrustum ? 1 : -1;
    if (a.internal.hasUnrenderableContent !== b.internal.hasUnrenderableContent) return a.internal.hasUnrenderableContent ? 1 : -1;   // the index files that lead to more pieces
    return (b.away ?? 1e9) - (a.away ?? 1e9) || b.internal.depthFromRenderedParent - a.internal.depthFromRenderedParent;
  };
  (tiles.downloadQueue as any).priorityCallback = order; (tiles as any).parseQueue.priorityCallback = order;
  // a second, wider and much coarser look at the same spot keeps the edges filled in while the visitor turns
  const scout = new THREE.PerspectiveCamera(FOV * 1.9, 1, 8, 6000); let scouting = false;
  scene.add(tiles.group);
  const toWorld = new THREE.Matrix4(), toTiles = new THREE.Matrix4(), down = new THREE.Vector3();
  const align = () => { place.transformLatLonHeightToOrigin(origin.lat * DEG, origin.lng * DEG, 0); tiles.group.updateMatrixWorld(true); toWorld.copy(tiles.group.matrixWorld); toTiles.copy(toWorld).invert(); down.set(0, -1, 0).transformDirection(toTiles); };
  align();
  const at = (lat: number, lng: number, h: number) => (tiles.ellipsoid as any).getCartographicToPosition(lat * DEG, lng * DEG, h, new THREE.Vector3()).applyMatrix4(toWorld) as THREE.Vector3;
  const uSoft = { value: 0 };                                       // 0: the photographs as they are. 1: pale and grey, behind the new towers
  const pale = (m: any) => { const was = m.onBeforeCompile; m.onBeforeCompile = (sh: any, r: any) => { was?.call(m, sh, r); sh.uniforms.uSoft = uSoft; sh.fragmentShader = 'uniform float uSoft;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, mix(vec3(dot(outgoingLight, vec3(0.3, 0.59, 0.11))), vec3(0.52, 0.64, 0.72), 0.5), uSoft);\n#include <opaque_fragment>'); }; m.needsUpdate = true; };
  tiles.addEventListener('load-model', ({ scene: s }: any) => s.traverse((m: any) => { if (m.material) { pale(m.material); m.material.toneMapped = false; if (m.material.map) m.material.map.anisotropy = 4; } }));

  // While a patch of the city is still on its way, water shows there instead of a hole into the sky
  const sea = new THREE.Mesh(new THREE.CircleGeometry(13000, 40), new THREE.MeshBasicMaterial({ color: 0x2c6468, toneMapped: false })); sea.rotation.x = -Math.PI / 2; sea.position.y = GROUND - 16; scene.add(sea);

  const uTime = { value: 0 };

  // ---- our towers. They are put up as the visitor gets near them, and taken down again far away
  const sites = new Map<string, RealSite>(), recs = new Map<string, Rec>();
  /** How much ground a tower takes, across and deep. The plain models of other projects can hold several blocks side by side. */
  function footOf(site: RealSite): [number, number] {
    const p = site.profile, w = p.podiumWidthM || p.widthM * 1.2, d = p.podiumDepthM || p.depthM * 1.2; if (!site.other) return [w, d];
    const reach = (k: 'x' | 'y', m: 'widthM' | 'depthM') => 2 * Math.max(...(p.towers || []).map((t: any) => Math.abs(t[k] || 0) + (t.rotation ? Math.max(t.widthM, t.depthM) : t[m]) / 2), 0);
    return [Math.max(p.widthM * (p.podiumWidthFactor || 1), reach('x', 'widthM')) + 3, Math.max(p.depthM * (p.podiumDepthFactor || 1), reach('y', 'depthM')) + 3];
  }
  /** Clear a tower's lot: everything photographed inside it goes down to street level. */
  function clearLot(site: RealSite) {
    const p = site.profile, c = at(p.latitude, p.longitude, GROUND), rings = site.rings.map((r) => r.map(([lng, lat]) => { const v = at(lat, lng, 0); return [v.x, v.z] as [number, number]; })).filter((r) => r.length > 3);
    const [fw, fd] = footOf(site), w = fw / 2 + 2, d = fd / 2 + 2, a = Math.PI + (p.rotation || 0) * DEG;
    rings.push([[-w, -d], [w, -d], [w, d], [-w, d]].map(([x, z]) => [c.x + x * Math.cos(a) + z * Math.sin(a), c.z - x * Math.sin(a) + z * Math.cos(a)] as [number, number]));
    lots.set(p.slug, rings, (recs.get(p.slug)?.ground ?? c.y) - 0.4, toWorld);
  }
  /** Speed: a hand-built tower arrives as many small meshes; those that share a material become one. */
  function joined(hero: THREE.Object3D) {
    const by = new Map<THREE.Material, THREE.BufferGeometry[]>(), rest: any[] = []; hero.updateMatrixWorld(true);
    hero.traverse((m: any) => { if (!m.isMesh) return; if (m.isInstancedMesh || Array.isArray(m.material)) { rest.push(m); return; } const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); g.applyMatrix4(m.matrixWorld); if (m.matrixWorld.determinant() < 0) { rest.push(m); return; } (by.get(m.material) || by.set(m.material, []).get(m.material)!).push(g); });
    if (rest.length) return hero; const out = new THREE.Group();
    for (const [mat, gs] of by) { const keep = Object.keys(gs[0].attributes).filter((k) => gs.every((g) => g.attributes[k])); for (const g of gs) for (const k of Object.keys(g.attributes)) if (!keep.includes(k)) g.deleteAttribute(k); const one = gs.length > 1 ? mergeGeometries(gs) : gs[0]; if (!one) return hero; out.add(new THREE.Mesh(one, mat)); }
    return out;
  }
  /** The tower itself, light or full, turned to face the right way. */
  function modelOf(p: any, lite: boolean) {
    const hero = heroOf(p.slug)?.({ site: true, lite }), group = new THREE.Group();
    if (hero) {
      hero.traverse((m: any) => { if (!m.isMesh) return; if (!m.material.userData.real) { m.material.onBeforeCompile = glow; addRealism(m.material, m.name || ''); } if (HERO_REFLECT.has(p.slug)) m.material.envMap = finish.env; });
      group.add(joined(hero)); group.rotation.y = Math.PI - ((HERO_FACING[p.slug] ?? 180) - 180) * DEG;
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
    group.traverse((m: any) => { if (m.isMesh) { m.receiveShadow = true; m.material.shadowSide = THREE.DoubleSide; } });
    return group;
  }
  const free = (g: THREE.Object3D, p: any) => g.traverse((m: any) => { m.geometry?.dispose(); if (heroOf(p.slug)) m.material?.dispose(); });
  function setDetail(rec: Rec, full: boolean) {
    if (!rec.ok) { rec.later = full; return; }                          // its materials are still being prepared; swapping them now would leave it unfinished
    const p = rec.site.profile; if (rec.full === full || (hasHero(p.slug) && !HERO_LITE.has(p.slug))) { rec.full = full; return; }
    const m = modelOf(p, !full); rec.group.remove(rec.model); free(rec.model, p); rec.group.add(m); rec.model = m; rec.full = full;
  }
  // A shaft of light over each roof and a ring on the ground, so a tower can be found from across the bay
  const shaft = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true); shaft.translate(0, 0.5, 0);
  const lamp = (frag: string) => new THREE.ShaderMaterial({ uniforms: { uTime }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: '#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec2 vQ;\nvarying float vF;\nvarying float vD;\nvarying vec3 vC;\nvoid main() { vC = instanceColor; vQ = uv; vec4 e = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(e.xyz))); vD = length(e.xyz); gl_Position = projectionMatrix * e;\n#include <logdepthbuf_vertex>\n}',
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\nuniform float uTime;\nvarying vec2 vQ;\nvarying float vF;\nvarying float vD;\nvarying vec3 vC;\nvoid main() {\n#include <logdepthbuf_fragment>\n${frag}\n}` });
  const shaftMat = lamp('float a = pow(1.0 - vQ.y, 1.8) * vF * vF * 0.75 * smoothstep(350.0, 1300.0, vD); gl_FragColor = vec4(vC * a, a);');
  const ringMat = lamp('float d = length(vQ - 0.5) * 2.0, w = fract(uTime * 0.35); float a = smoothstep(0.08, 0.0, abs(d - 0.62)) * 0.8 + smoothstep(0.1, 0.0, abs(d - 0.62 - w * 0.38)) * (1.0 - w) * 0.7; if (d > 1.0) discard; gl_FragColor = vec4(vC * a, a);');
  const disc = new THREE.PlaneGeometry(1, 1); disc.rotateX(-Math.PI / 2);

  const ROOM = 220, shafts = new THREE.InstancedMesh(shaft, shaftMat, ROOM), rings = new THREE.InstancedMesh(disc, ringMat, ROOM), put = new THREE.Matrix4(), noTurn = new THREE.Quaternion(), MINT = new THREE.Color().setRGB(0.22, 1, 0.79), hue = new THREE.Color(); let lit = '', newOnly = false;
  shafts.setColorAt(0, MINT); rings.setColorAt(0, MINT);
  shafts.frustumCulled = rings.frustumCulled = false; shafts.renderOrder = 3; rings.renderOrder = 2; shafts.count = rings.count = 0; scene.add(shafts, rings);
  function light() {                                                  // one draw for every beam and one for every ring
    const on = floor ? [] : [...recs.values()].filter((r) => r.up > 0.9 && r.group.visible && (newOnly || !r.site.other)).slice(0, ROOM), sign = newOnly + on.map((r) => r.site.profile.slug + r.ground.toFixed(1) + Math.round(r.pos.x)).join(); if (sign === lit) return; lit = sign;
    on.forEach((r, i) => { const c = newOnly && r.site.hue ? hue.set(r.site.hue) : MINT; shafts.setColorAt(i, c); rings.setColorAt(i, c); shafts.setMatrixAt(i, put.compose(new THREE.Vector3(r.pos.x, r.ground + r.top, r.pos.z), noTurn, new THREE.Vector3(5, 260, 5))); rings.setMatrixAt(i, put.compose(new THREE.Vector3(r.pos.x, r.ground + 2, r.pos.z), noTurn, new THREE.Vector3(r.r * 4.6, r.r * 4.6, r.r * 4.6))); });
    shafts.count = rings.count = on.length; shafts.instanceMatrix.needsUpdate = rings.instanceMatrix.needsUpdate = shafts.instanceColor!.needsUpdate = rings.instanceColor!.needsUpdate = true;
  }

  const overlay = document.createElement('div'); overlay.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none'; box.appendChild(overlay);
  const tagList: Tag[] = [];
  function makeTag(name: string, note: string, cls: string, click: (() => void) | null) {
    const el = document.createElement('button'); el.type = 'button'; el.className = 'pcm-tag ' + cls; el.tabIndex = -1; el.title = name;
    const n = document.createElement('b'), t = document.createElement('span'); n.textContent = name; t.textContent = note; el.append(n, t);
    if (click) el.addEventListener('click', click); overlay.appendChild(el); return el;
  }
  let stage: Stage = 'all', shownYear = 9999, othersOn = !o.backdrop;
  const wanted = (s: RealSite) => (!s.other || othersOn) && s.year <= shownYear && (stage === 'all' || stage === s.stage);
  function build(site: RealSite) {
    const p = site.profile, model = new THREE.Group(), group = new THREE.Group(); group.add(model);      // empty until `fill`
    const pos = at(p.latitude, p.longitude, GROUND), r = site.other ? Math.max(...footOf(site)) / 2 : Math.max(p.podiumWidthM || p.widthM || 40, p.podiumDepthM || p.depthM || 40) / 2;
    group.position.set(pos.x, pos.y - p.height - 30, pos.z);
    const rec: Rec = { site, group, model, full: false, ok: false, ground: pos.y, fixed: false, pos, r, top: p.height, up: 0, want: wanted(site) ? 1 : 0, wait: 0 };
    tagList.push({ el: makeTag(site.name, site.tag, site.other ? 'other' : '', () => { select(p.slug); o.onPick(p.slug); }), rec, pos: new THREE.Vector3(), hidden: false });
    if (site.hue) tagList[tagList.length - 1].el.style.setProperty('--stage', site.hue);
    if (!lots.has(p.slug)) clearLot(site); group.visible = false; scene.add(group); recs.set(p.slug, rec);
    // speed: the code of its hand-built model is fetched now, and only for towers near what is being looked at
    if (hasHero(p.slug) && !heroOf(p.slug)) loadHero(p.slug).then(() => { arrived.push(rec); }); else arrived.push(rec);
    return rec;
  }
  /** Towers whose code is here, waiting to be modelled: one at a time, so the map never freezes. */
  const arrived: Rec[] = [];
  function fill() {
    let rec: Rec | undefined; do rec = arrived.shift(); while (rec && recs.get(rec.site.profile.slug) !== rec); if (!rec) return;      // taken down again meanwhile
    const r = rec; r.group.remove(r.model); r.model = modelOf(r.site.profile, true); r.group.add(r.model);
    // speed: its materials are prepared in the background, and it starts rising once they are ready
    const go = () => { if (r.ok) return; r.ok = true; if (r.later) setDetail(r, true); }; renderer.compileAsync(r.group, camera, scene).then(go, go); setTimeout(go, 2500);
  }
  function takeDown(rec: Rec) {
    scene.remove(rec.group); const { model } = rec; if (!model.children.length) { /* never filled */ } else if (rec.ok) free(model, rec.site.profile); else setTimeout(() => free(model, rec.site.profile), 5000);
    const i = tagList.findIndex((t) => t.rec === rec); if (i >= 0) { tagList[i].el.remove(); tagList.splice(i, 1); } recs.delete(rec.site.profile.slug);
  }
  const distTo = (s: RealSite, p: THREE.Vector3) => { const q = at(s.profile.latitude, s.profile.longitude, 0); return Math.hypot(q.x - p.x, q.z - p.z); };
  const near = new Map<string, number>();                            // how far each site is from what is being looked at
  function survey() { near.clear(); for (const [k, s] of sites) { const d = distTo(s, controls.target); near.set(k, d); if (d < 5600 && !lots.has(k) && (!s.other || othersOn)) clearLot(s); } for (const r of [...recs.values()]) if ((near.get(r.site.profile.slug) || 0) > 9000 && r !== chosen) takeDown(r); }
  function nextSite() { let best: RealSite | null = null, d = 5200; for (const [k, s] of sites) { const n = (near.get(k) ?? Infinity) + (s.other ? 600 : 0); if (n < d && !recs.has(k) && wanted(s)) { d = n; best = s; } } return best; }
  /** Raise the towers that match out of the ground, west to east like a wave, and lower the rest. */
  function filter(st: Stage, y: number) {
    stage = st; shownYear = y; const list = [...recs.values()].filter((r) => (wanted(r.site) ? 1 : 0) !== r.want).sort((a, b) => a.pos.x - b.pos.x);
    list.forEach((r, i) => { r.want = wanted(r.site) ? 1 : 0; r.wait = Math.min(1.6, i * 0.07); });
  }

  /** Off: the towers go down and what stands on their lots today comes back. */
  function others(on: boolean) {
    if (on === othersOn) return; othersOn = on; if (!on) for (const [k, s] of sites) if (s.other) lots.remove(k);
    if (chosen?.site.other && !on) chosen = about = null; survey(); filter(stage, shownYear); wake();
  }
  /** Read street level off the tiles around a tower, once they are detailed enough, and set the tower on it. */
  const ray = new THREE.Raycaster(); (ray as any).firstHitOnly = true;
  function settle(rec: Rec) {
    const hs: number[] = [];
    for (const dr of [14, 26]) for (let i = 0; i < 6; i++) {
      const a = (i / 6 + dr / 312) * Math.PI * 2; ray.set(new THREE.Vector3(rec.pos.x + Math.cos(a) * (rec.r * 1.25 + dr), 600, rec.pos.z + Math.sin(a) * (rec.r * 1.25 + dr)), new THREE.Vector3(0, -1, 0));
      const h = ray.intersectObject(tiles.group, true)[0]; if (h) hs.push(h.point.y);
    }
    if (hs.length < 6) return false;
    hs.sort((a, b) => a - b); const y = hs[Math.floor(hs.length * 0.2)];     // streets, not roofs or trees
    if (Math.abs(y - rec.pos.y) > 15) return false;                            // not believable: keep the regional figure
    if (Math.abs(y - rec.ground) > 0.3) { rec.ground = y; lots.level(rec.site.profile.slug, y - 0.4); }
    return true;
  }

  // ---- camera
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.screenSpacePanning = false; controls.zoomToCursor = !o.mobile;
  controls.minDistance = 90; controls.maxDistance = 3800; controls.maxPolarAngle = Math.PI / 2 - 0.06; controls.rotateSpeed = 0.5; controls.zoomSpeed = 0.7;
  if (o.embed) controls.enableZoom = false;                          // on a listing the wheel scrolls the page until the map is used
  let rough = false;
  let about: Rec | null = null, round: { rec: Rec; a: number; done: number; speed: number; d: number; ys: number[] } | null = null;
  let fly: { t: number; a: [THREE.Vector3, THREE.Vector3]; b: [THREE.Vector3, THREE.Vector3] } | null = null;
  function goTo(target: THREE.Vector3, eye: THREE.Vector3, now = false) {
    endRound();
    if (now || still) { controls.target.copy(target); camera.position.copy(eye); fly = null; controls.update(); return; }
    if (ready && target.distanceTo(controls.target) > 150) { tiles.errorTarget = Math.max(COARSE, SHARP); since = 0; }
    // speed: the destination starts loading as the flight begins, not when it lands
    if (ready) { scout.fov = FOV; scout.updateProjectionMatrix(); scout.position.copy(eye); scout.lookAt(target); scout.updateMatrixWorld(); if (!scouting) { scouting = true; tiles.setCamera(scout); } tiles.setResolution(scout, box.clientWidth, box.clientHeight); }
    // speed: the streets passed on the way only need to be rough
    tiles.setResolution(camera, box.clientWidth / 3, box.clientHeight / 3); rough = true;
    fly = { t: 0, a: [controls.target.clone(), camera.position.clone()], b: [target, eye] };
  }
  /** Move the scene's origin, keeping the camera and everything we added where they are on the ground. */
  function rebase(lat: number, lng: number) {
    const keep = [controls.target, camera.position].map((p) => p.clone().applyMatrix4(toTiles)); fly = null;
    origin = { lat, lng }; align();
    controls.target.copy(keep[0].applyMatrix4(toWorld)); camera.position.copy(keep[1].applyMatrix4(toWorld));
    for (const r of recs.values()) { const p = r.site.profile, lift = r.ground - r.pos.y; r.pos = at(p.latitude, p.longitude, GROUND); r.ground = r.pos.y + lift; r.group.position.set(r.pos.x, r.group.position.y, r.pos.z); }
    for (const t of tagList) if (t.pin) t.pos.copy(at(t.pin.lat, t.pin.lng, GROUND + t.pin.top)); drawRail(); survey();
  }
  /** Travel to a place: a flight when it is close by, a cut when it is across the county. */
  function travel(lat: number, lng: number) { const far = metres(origin, { lat, lng }) > 6000; if (far) { rebase(lat, lng); again(); } return far; }
  const go = (to: Spot, now = false) => { holdStill();                            // x is west, z is north
    leaveFloor(); const jump = travel(to.lat, to.lng) || now, c = at(to.lat, to.lng, GROUND), b = to.from * DEG, d = to.dist * (o.mobile ? 1.25 : 1);
    goTo(new THREE.Vector3(c.x, GROUND + Math.min(90, to.up * 0.3), c.z), new THREE.Vector3(c.x - Math.sin(b) * d, GROUND + to.up, c.z + Math.cos(b) * d), jump); survey();
  };
  controls.addEventListener('start', () => { fly = null; endRound(); if (sway) holdStill(); if (o.embed && !quiet) controls.enableZoom = true; }); let moved = 0; controls.addEventListener('change', () => { moved = performance.now(); });

  let chosen: Rec | null = null, rethink = 0;
  function select(slug: string | null) {
    leaveFloor(); holdStill(); endRound(); chosen = about = null; if (!slug) return;
    const site = sites.get(slug); if (!site) return;
    const p = site.profile, jumped = travel(p.latitude, p.longitude), rec = recs.get(slug) || build(site); rec.want = 1; rec.wait = 0;
    if (!o.mobile || HERO_LITE.has(slug)) setDetail(rec, true); chosen = rec; rethink = jumped || !ready ? 4 : 0; tried = [];
    const d = Math.max(330, rec.top * (o.mobile ? (o.embed ? 2.9 : 3.9) : 2.1)), front = HERO_FACING[rec.site.profile.slug];
    // arriving fresh, open a little to the side of the front, on the sunnier (southern) side; otherwise turn from the present view
    const b = front === undefined ? 0 : (front + (Math.sin(front * DEG) >= 0 ? 32 : -32)) * DEG, from = jumped || !ready ? (front === undefined ? -Math.PI * 0.4 : Math.atan2(Math.cos(b), -Math.sin(b))) : Math.atan2(camera.position.z - rec.pos.z, camera.position.x - rec.pos.x);
    face(rec, d, from, jumped);
  }
  // ---- the home page's opening picture: the eye swings slowly to and fro along an arc, and comes to rest after three minutes
  let sway: { a: number; d: number; y: number; t: number; speed: number; at: THREE.Vector3 } | null = null, shift = quiet && !o.mobile ? 1 : 0;
  function holdStill() { if (!sway) return; sway = null; o.onDrift?.(false); }
  function drift(on: boolean) {
    holdStill(); if (!on || still || !quiet || floor) return; const c = controls.target, e = camera.position;
    fly = null; sway = { a: Math.atan2(e.z - c.z, e.x - c.x), d: Math.hypot(e.x - c.x, e.z - c.z), y: e.y, t: 0, speed: 0, at: c.clone() }; o.onDrift?.(true);
  }
  function swayOn(dt: number) {
    const q = sway!, end = 180 - q.t; q.speed += (1 - q.speed) * Math.min(1, dt * 0.5); q.t += dt * q.speed * Math.min(1, 0.02 + Math.max(0, end) / 6);
    const s = Math.sin(q.t * 0.05), a = q.a + s * 0.3; controls.target.copy(q.at); camera.position.set(q.at.x + Math.cos(a) * q.d, q.y, q.at.z + Math.sin(a) * q.d);
    if (end < 0.05) holdStill();
  }
  // ---- one slow turn round the building on the card. No new map start, so nothing extra is billed; it ends by itself, so the
  // map can rest again, and any drag, scroll or new choice ends it early.
  const LAPS = 36;
  function endRound() { if (!round) return; round = null; o.onSpin?.(false); }
  function spin(on: boolean) {
    endRound(); if (!on) return false; if (!about || floor || !ready) return false;
    const rec = about, dx = camera.position.x - rec.pos.x, dz = camera.position.z - rec.pos.z, a = Math.atan2(dz, dx), d = Math.max(rec.r + 120, Math.min(Math.max(420, rec.top * 4.2), Math.hypot(dx, dz)));
    if (still) { const e = a + Math.PI / 2; goTo(controls.target.clone(), new THREE.Vector3(rec.pos.x + Math.cos(e) * d, camera.position.y, rec.pos.z + Math.sin(e) * d), true); survey(); return true; }
    // how high the eye must be on each stretch to pass over what stands there: our towers, and the photographed city as far as it is in
    const low = Math.max(rec.ground + rec.top * 0.55, Math.min(camera.position.y, rec.ground + rec.top * 1.5)), need = Array.from({ length: LAPS }, (_, i) => {
      const t = (i / LAPS) * Math.PI * 2, x = rec.pos.x + Math.cos(t) * d, z = rec.pos.z + Math.sin(t) * d; let y = low;
      for (const q of recs.values()) if (q !== rec && q.up > 0 && Math.hypot(q.pos.x - x, q.pos.z - z) < q.r + 45) y = Math.max(y, q.ground + q.top + 35);
      ray.set(new THREE.Vector3(x, 900, z), new THREE.Vector3(0, -1, 0)); const roof = ray.intersectObject(tiles.group, true)[0]; return roof ? Math.max(y, roof.point.y + 35) : y;
    });
    const ys = need.map((_, i) => Math.max(...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => low + (need[(i + k + LAPS) % LAPS] - low) * (1 - Math.max(0, Math.abs(k) - 1.5) / 4))));   // climb before the obstacle, not at it
    fly = null; rethink = 0; round = { rec, a, done: 0, speed: 0, d, ys }; wake(); o.onSpin?.(true); return true;
  }
  function turnRound(dt: number) {
    const q = round!; q.speed += (1 - q.speed) * Math.min(1, dt * 1.4); const left = Math.PI * 2 - q.done, w = 0.21 * q.speed * Math.min(1, 0.12 + left / 0.5), step = Math.min(left, w * dt); q.done += step;
    const t = q.a + q.done, u = ((((t / (Math.PI * 2)) % 1) + 1) % 1) * LAPS, i = Math.floor(u) % LAPS, k = u - Math.floor(u), y = q.ys[i] * (1 - k) + q.ys[(i + 1) % LAPS] * k, ease = Math.min(1, dt * 1.6);
    const now = camera.position, dist = Math.hypot(now.x - q.rec.pos.x, now.z - q.rec.pos.z), dd = dist + (q.d - dist) * ease;
    controls.target.lerp(new THREE.Vector3(q.rec.pos.x, q.rec.ground + q.rec.top * 0.46, q.rec.pos.z), ease);
    camera.position.set(q.rec.pos.x + Math.cos(t) * dd, now.y + (y - now.y) * ease, q.rec.pos.z + Math.sin(t) * dd);
    if (tick % 40 === 0) survey(); if (left < 0.004) endRound();
  }
  /** Come close to a building that is already in the photographs, so that it fills the picture. */
  function frame(lat: number, lng: number, top: number) {
    leaveFloor(); chosen = null; const jumped = travel(lat, lng), pos = at(lat, lng, GROUND), tag = tagList.find((t) => t.pin && t.eye && t.pin.lat === lat && t.pin.lng === lng);
    const h = Math.max(24, Math.min(300, Math.max(tag ? tag.pos.y - GROUND : 0, top * (tag ? 0.7 : 1))));   // its real roof, once seen; until then our figure
    const from = jumped ? -Math.PI * 0.4 : Math.atan2(camera.position.z - pos.z, camera.position.x - pos.x);
    face({ pos, ground: GROUND, top: h, r: 30 } as Rec, Math.max(190, h * (o.mobile ? 2.6 : 1.75)), from, jumped || !ready); survey();
  }
  /** Stand where the tower is least hidden by its neighbours, turning as little as possible from the present view. */
  let tried: number[] = [];                                       // sides that proved walled in once the photographs there had loaded
  function sight(rec: Rec) {
    // every planned tower nearby counts, also those not put up yet, so the camera never starts inside one
    const ours = [...sites.values()].filter((s) => s !== rec.site && wanted(s) && recs.get(s.profile.slug) !== rec).map((s) => recs.get(s.profile.slug) || ({ site: s, pos: at(s.profile.latitude, s.profile.longitude, GROUND), ground: GROUND, top: s.profile.height, r: Math.max(s.profile.widthM, s.profile.depthM) / 2 + 6, want: 1 } as Rec)).filter((q) => Math.hypot(q.pos.x - rec.pos.x, q.pos.z - rec.pos.z) < 900);
    /** How much stands between this spot and the tower: 0 is a clear view, 2 or more is a poor one. */
    return (eye: THREE.Vector3, stop = Infinity) => {
      let c = ours.some((q) => eye.y < q.ground + q.top + 12 && Math.hypot(q.pos.x - eye.x, q.pos.z - eye.z) < q.r + 34) ? 9 : 0;
      const a = Math.atan2(eye.z - rec.pos.z, eye.x - rec.pos.x);
      for (const [h, side] of [[0.25, 0], [0.55, -1], [0.55, 1], [0.9, 0]]) {
        if (c >= stop) break;
        const to = new THREE.Vector3(rec.pos.x - Math.sin(a) * side * rec.r * 0.5, rec.ground + rec.top * h, rec.pos.z + Math.cos(a) * side * rec.r * 0.5), dir = to.clone().sub(eye), far = dir.length() - rec.r * 1.3; dir.normalize();
        // look both ways: photographed walls only register from outside, so from an eye inside a building nothing seems to be in the way
        ray.far = far; ray.set(eye, dir); const ahead = ray.intersectObject(tiles.group, true)[0]; ray.set(to.clone().addScaledVector(dir, -rec.r * 1.3), dir.clone().negate()); const back = ray.intersectObject(tiles.group, true)[0]; ray.far = Infinity;
        if (ahead || back || ours.some((q) => standsBefore(q, to, eye))) c += h > 0.4 ? 1.6 : 0.6;
        if (ahead && ahead.distance < 70) c += 3;                  // nose against a wall
      }
      return c;
    };
  }
  function face(rec: Rec, d: number, from: number, now: boolean, above = false) {
    const eyeAt = (a: number, lift: number) => new THREE.Vector3(rec.pos.x + Math.cos(a) * d, rec.ground + Math.max(rec.top * lift, lift > 1 ? 120 : 0), rec.pos.z + Math.sin(a) * d), judge = sight(rec);
    let best = from, high = above ? 1.45 : 0.8, cost = Infinity;
    // first from just under the roof; if every side is walled in, from above the neighbours
    for (const lift of above ? [1.45] : [0.8, 1.45]) {
      if (lift > 1 && cost < 2) break;
      for (let i = 0; i < 10; i++) {
        const turn = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 5), known = lift < 1 && tried.some((t) => Math.cos(t - from - turn) > 0.96), base = (lift > 1 ? 0.8 : 0) + Math.abs(turn) * (now ? 0.05 : 0.35) + (known ? 6 : 0);
        const c = base + (base < cost ? judge(eyeAt(from + turn, lift), cost - base) : 0); if (c < cost) { cost = c; best = from + turn; high = lift; }
      }
    }
    goTo(new THREE.Vector3(rec.pos.x, rec.ground + rec.top * 0.46, rec.pos.z), eyeAt(best, high), now); about = rec;
  }

  // ---- the view from a floor of the chosen tower: stand there and look around
  let floor: { rec: Rec; h: number; yaw: number; pitch: number; back: [THREE.Vector3, THREE.Vector3] } | null = null;
  function floorView(h: number | null, bearing?: number) {
    if (h === null) return leaveFloor(); endRound();
    if (floor) { floor.h = h; if (bearing !== undefined) floor.yaw = bearing * DEG; }
    else if (chosen) { floor = { rec: chosen, h, yaw: (bearing ?? 90) * DEG, pitch: -0.1, back: [controls.target.clone(), camera.position.clone()] }; fly = null; controls.enabled = false; camera.fov = o.mobile ? 72 : 60; camera.updateProjectionMatrix(); }
  }
  function leaveFloor() { if (!floor) return; const b = floor.back; floor = null; controls.enabled = true; camera.fov = FOV; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); controls.target.copy(b[0]); camera.position.copy(b[1]); controls.update(); }

  // a click (not a drag) on one of our towers opens its card; on a finished building we have a profile for, that one
  // a second quick click (or tap) travels to the spot that was clicked, unless the first one already chose a tower
  let tapped: { t: number; x: number; y: number } | null = null;
  function dash(hit: THREE.Vector3 | null) {
    const p = hit || new THREE.Vector3(); if (!hit) { const d = ray.ray.direction; if (d.y > -0.02) return; p.copy(ray.ray.origin).addScaledVector(d, (GROUND - ray.ray.origin.y) / d.y); }
    const flat = p.clone().setY(controls.target.y).sub(controls.target); if (flat.length() > 5000) p.copy(controls.target).add(flat.setLength(5000));   // the horizon is a long way off
    p.y = GROUND + 20; const back = camera.position.clone().sub(controls.target), k = Math.max(0.7, Math.min(1, 320 / back.length()));
    goTo(p, p.clone().add(back.multiplyScalar(k)));
  }
  let downAt: [number, number] | null = null, dragFrom: [number, number] | null = null;
  const pd = (e: PointerEvent) => { downAt = [e.clientX, e.clientY]; dragFrom = floor ? [e.clientX, e.clientY] : null; if (floor) renderer.domElement.setPointerCapture(e.pointerId); };
  const pm = (e: PointerEvent) => {
    if (!floor || !dragFrom) return; const k = camera.fov * DEG / box.clientHeight;
    floor.yaw -= (e.clientX - dragFrom[0]) * k; floor.pitch = Math.max(-1.1, Math.min(0.6, floor.pitch + (e.clientY - dragFrom[1]) * k)); dragFrom = [e.clientX, e.clientY]; o.onLook((((floor.yaw / DEG) % 360) + 360) % 360);
  };
  const pu = (e: PointerEvent) => {
    dragFrom = null; if (floor || !downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    let best = Infinity, slug: string | null = null;
    for (const rec of recs.values()) { if (rec.up < 0.5) continue; const h = ray.intersectObject(rec.model, true)[0]; if (h && h.distance < best) { best = h.distance; slug = rec.site.profile.slug; } }
    const wall = ray.intersectObject(tiles.group, true)[0], twice = tapped && performance.now() - tapped.t < 420 && Math.hypot(e.clientX - tapped.x, e.clientY - tapped.y) < 26;
    if (twice) { tapped = null; return dash(wall?.point || null); }
    if (slug && wall && wall.distance < best - 3) slug = null;
    tapped = slug || e.button ? null : { t: performance.now(), x: e.clientX, y: e.clientY };
    if (!slug && wall) { let pin: RealPin | null = null, d = 42; for (const p of pins) if (p.kind === 'done') { const q = at(p.lat, p.lng, 0), k = Math.hypot(q.x - wall.point.x, q.z - wall.point.z); if (k < d) { d = k; pin = p; } } if (pin && wall.point.y > GROUND + 6) { tapped = null; return o.onPin(pin); } }
    if (slug) select(slug); o.onPick(slug);
  };
  const cv = renderer.domElement; cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', pm); cv.addEventListener('pointerup', pu);

  // ---- the same moves from the keyboard, once the map has the focus (Tab, or a click). Keys are held, so the move is as long as the press.
  const MOVES: Record<string, string> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', '+': 'in', '=': 'in', '-': 'out', _: 'out' }, held = new Map<string, number>();
  const kd = (e: KeyboardEvent) => {
    if (quiet || !ready || e.ctrlKey || e.metaKey || e.altKey) return;
    const m = MOVES[e.key];
    if (m) { e.preventDefault(); if (!held.size) { controls.dispatchEvent({ type: 'start' } as any); rethink = 0; } held.set(m, e.shiftKey ? 2 : 1); return; }
    if (e.key !== 'Enter' || e.repeat || floor) return;
    let best: Rec | null = null, d = 0.45; const v = new THREE.Vector3();       // the tower nearest the middle of the picture
    for (const q of recs.values()) { if (q.up < 0.5 || camera.position.distanceTo(q.pos) > 2600) continue; v.set(q.pos.x, q.ground + q.top * 0.5, q.pos.z).project(camera); const k = Math.hypot(v.x * camera.aspect, v.y); if (v.z < 1 && k < d) { d = k; best = q; } }
    if (best) { e.preventDefault(); const slug = best.site.profile.slug; select(slug); o.onPick(slug); }
  };
  const ku = (e: KeyboardEvent) => { const m = MOVES[e.key]; if (m) held.delete(m); }, letGo = () => held.clear();
  function press(dt: number) {
    const on = (k: string) => (held.has(k) ? 1 : 0), x = on('right') - on('left'), y = on('up') - on('down'), z = on('out') - on('in'), turn = [...held.values()].includes(2);
    if (floor) { if (x || y) { floor.yaw += x * dt; floor.pitch = Math.max(-1.1, Math.min(0.6, floor.pitch + y * dt * 0.7)); o.onLook((((floor.yaw / DEG) % 360) + 360) % 360); } return; }
    const c = controls.target, off = camera.position.clone().sub(c);
    if (turn) { const q = new THREE.Spherical().setFromVector3(off); q.theta -= x * dt * 1.1; q.phi = Math.max(0.05, Math.min(controls.maxPolarAngle, q.phi + y * dt * 0.7)); off.setFromSpherical(q); }
    else if (x || y) { const ahead = off.clone().setY(0).normalize().negate(), step = Math.min(1400, off.length() * 0.8) * dt; c.addScaledVector(ahead, y * step).addScaledVector(new THREE.Vector3(-ahead.z, 0, ahead.x), x * step); }
    if (z) off.setLength(Math.max(controls.minDistance, Math.min(controls.maxDistance, off.length() * Math.exp(z * dt * 1.2))));
    camera.position.copy(c).add(off);
  }
  cv.addEventListener('keydown', kd); cv.addEventListener('keyup', ku); cv.addEventListener('blur', letGo); window.addEventListener('blur', letGo);

  // ---- names on finished buildings, other construction and stations
  const pins: RealPin[] = []; let kinds: RealPin['kind'][] = [];
  function stockPins() {                                              // only the ones close by get an element on the page
    const have = new Map(tagList.filter((t) => t.pin).map((t) => [t.pin!, t]));
    for (const p of pins) {
      const q = at(p.lat, p.lng, 0), ok = kinds.includes(p.kind) && Math.hypot(q.x - controls.target.x, q.z - controls.target.z) < (p.kind !== 'done' ? 1900 : p.big ? 3000 : 1300), t = have.get(p);
      if (ok && !t) tagList.push({ el: makeTag(p.name, p.note, 'pin ' + p.kind, p.kind === 'rail' ? null : () => o.onPin(p)), pin: p, pos: at(p.lat, p.lng, GROUND + p.top), hidden: true });
      else if (!ok && t) { t.el.remove(); tagList.splice(tagList.indexOf(t), 1); }
    }
  }

  // ---- rail lines, drawn as ribbons just above the tracks
  let railLines: { kind: string; line: number[][] }[] | null = null; const railGroup = new THREE.Group(); scene.add(railGroup);
  function drawRail() {
    railGroup.traverse((m: any) => { m.geometry?.dispose(); m.material?.dispose(); }); railGroup.clear(); if (!railLines) return;
    const col: Record<string, number> = { metrorail: 0x1f8a4c, metromover: 0x2a6fdb, trirail: 0x8a5cc4 }, by: Record<string, number[]> = {};
    for (const { kind, line } of railLines) {
      const pts = line.map(([lng, lat]) => at(lat, lng, GROUND + 16)), out = by[kind] || (by[kind] = []);
      for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if (Math.hypot(a.x, a.z) > 14000) continue; const l = Math.hypot(b.x - a.x, b.z - a.z) || 1, x = (-(b.z - a.z) / l) * 3.5, z = ((b.x - a.x) / l) * 3.5; out.push(a.x + x, a.y, a.z + z, b.x + x, b.y, b.z + z, b.x - x, b.y, b.z - z, a.x + x, a.y, a.z + z, b.x - x, b.y, b.z - z, a.x - x, a.y, a.z - z); }
    }
    for (const k in by) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(by[k], 3)); railGroup.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col[k] ?? 0x8a5cc4, side: THREE.DoubleSide, toneMapped: false }))); }
  }

  // ---- name tags: the nearest in view, never overlapping, left out when a building stands in front
  const v = new THREE.Vector3(); let look = 0;
  /** Whether one of our towers, taken as a plain upright cylinder, stands between the eye and a point. */
  const standsBefore = (q: Rec, to: THREE.Vector3, c = camera.position) => {
    const dx = to.x - c.x, dz = to.z - c.z, k = ((q.pos.x - c.x) * dx + (q.pos.z - c.z) * dz) / (dx * dx + dz * dz || 1);
    return k > 0.02 && k < 0.98 && Math.hypot(c.x + dx * k - q.pos.x, c.z + dz * k - q.pos.z) < (q.site.profile.widthM || 30) * 0.45 && c.y + (to.y - c.y) * k < q.ground + q.top;
  };
  const rank = (t: Tag) => (t.pin ? 2 : t.rec!.site.other ? 1 : 0);      // names of homes for sale find their place first
  function placeTags() {
    const w = box.clientWidth, h = box.clientHeight, top0 = o.embed ? 8 : w < 700 ? 168 : 12, max = quiet ? (w < 760 ? 1 : 3) : o.mobile || o.embed ? 8 : 16, room = Math.round(Math.min(1, (w * h) / 1.3e6) * 46);
    const taken: number[][] = quiet ? (w < 760 ? [[0, h * 0.5, w, h], [w - 70, 0, w, 70]] : [[0, 0, w * 0.5, h], [0, h - 150, w, h]]) : o.embed ? [[0, 0, 230, 56], [w - 270, 0, w, w < 560 ? 100 : 160]] : w < 700 ? [[0, 0, w, 168]] : chosen ? [[0, 0, 350, 210], [w - 350, h - 470, w, h]] : [[0, 0, 350, 210]];
    const seen = tagList.map((t) => {
      if (t.rec) t.pos.set(t.rec.pos.x, t.rec.ground + t.rec.top + 6, t.rec.pos.z);
      const d = t.pos.distanceTo(camera.position); v.copy(t.pos).project(camera);
      return { t, d, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, on: !floor && !(quiet && t.pin) && (t.rec ? t.rec.up > 0.9 && d < 4200 : d < (t.pin!.kind !== 'done' ? 2600 : t.pin!.big ? 4200 : 1500)) && v.z < 1 && Math.abs(v.x) < 0.98 && v.y < 1 && v.y > -0.7 };
    }).sort((a, b) => (a.t.rec && a.t.rec === chosen ? -1 : b.t.rec && b.t.rec === chosen ? 1 : rank(a.t) - rank(b.t) || a.d * (a.t.pin && !a.t.pin.big ? 2 : 1) - b.d * (b.t.pin && !b.t.pin.big ? 2 : 1)));
    // our own towers are checked every time; the photographed city, which costs more, one tag at a time
    const inView = seen.filter((s) => s.on), began = performance.now();
    // Puts a finished building's name on its roof in the photographs. A street address often falls on the pavement in front of
    // the door, so when nothing stands at the point itself, later turns look round it in widening rings, one probe a turn.
    const probe = (t: Tag) => {
      const pin = t.pin!, s = (t.probe ||= { i: 0, best: null, x: t.pos.x, z: t.pos.z }), ringNo = Math.ceil(s.i / 8), a = (s.i % 8) * Math.PI / 4 + (ringNo % 2) * 0.39, R = [0, 14, 26, 40][ringNo];
      ray.set(new THREE.Vector3(s.x + Math.cos(a) * R, 700, s.z + Math.sin(a) * R), new THREE.Vector3(0, -1, 0)); const hit = ray.intersectObject(tiles.group, true)[0];
      if (hit && (!s.best || hit.point.y > s.best.y + 3)) s.best = hit.point.clone();
      const enough = !!s.best && s.best.y > GROUND + (pin.big ? 32 : 6);      // houses settle for any roof; the big ones look on until a tower turns up
      if (s.i === 0 && s.best && s.best.y > GROUND - 5) t.pos.y = s.best.y + 5;
      if ((enough && s.i % 8 === 0) || s.i >= (pin.kind !== 'done' ? 0 : pin.big ? 24 : 8)) { t.roof = true; if (s.i && s.best && s.best.y > GROUND + 6) { t.pos.set(s.best.x, s.best.y + 5, s.best.z); t.eye = undefined; } }
      s.i++;
    };
    const check = (one: (typeof seen)[number]) => {
      if (one.t.pin && !one.t.probe) probe(one.t);                   // first look at a finished building: its name goes on the roof
      ray.set(camera.position, v.copy(one.t.pos).sub(camera.position).normalize()); ray.far = v.copy(one.t.pos).distanceTo(camera.position) - 20; one.t.hidden = ray.intersectObject(tiles.group, true).length > 0; one.t.eye = camera.position.clone(); ray.far = Infinity;
    };
    // speed: new names a few at a time, never more than 4 ms a frame; the others again only after the camera has moved
    if (!fly && tiles.errorTarget <= COARSE / 2) { let any = false; for (const q of inView) if (!q.t.eye) { check(q); any = true; if (performance.now() - began > 4) break; } if (!any) { for (const q of inView) if (q.t.pin && !q.t.roof) { probe(q.t); any = true; if (performance.now() - began > 4) break; } } if (!any && ++look % 3 === 0) { const q = inView.find((k) => k.t.eye!.distanceToSquared(camera.position) > 900); if (q) check(q); } }
    let n = 0, dots = 0; const mine = [...recs.values()];
    for (const s of seen) {
      const el = s.t.el, own = !!s.t.rec && s.t.rec === chosen, W = (s.t.w ||= el.offsetWidth || 0) || 130, H = s.t.pin ? 34 : 40; let top = Math.max(top0, s.y - H - 8); const x = Math.max(6, Math.min(w - W - 6, s.x - W / 2));
      const clash = () => taken.some((t) => x - 4 < t[2] && t[0] < x + W + 4 && top - 3 < t[3] && t[1] < top + H + 3);
      if (s.t.rec) for (let i = 0; i < 2 && clash() && top > 60; i++) top -= H + 7;           // no room: move up its own beam of light
      const free = s.on && (own || (!s.t.hidden && !mine.some((q) => q !== s.t.rec && q.up === 1 && standsBefore(q, s.t.pos)))), ok = free && n < max + (s.t.pin ? (o.mobile ? 5 : room) : 0) && !clash();
      // a profiled building whose name does not fit still gets a dot to click
      const dot = !ok && free && s.t.pin?.kind === 'done' && dots < (o.mobile ? 60 : 160) && !taken.some((t) => s.x - 9 < t[2] && t[0] < s.x + 9 && s.y - 9 < t[3] && t[1] < s.y + 9);
      if (dot) { dots++; el.style.transform = `translate(${Math.round(s.x - 8)}px, ${Math.round(s.y - 8)}px)`; }
      if (ok) { taken.push([x - 4, top - 3, x + W + 4, top + H + 3]); n++; el.style.transform = `translate(${Math.round(x)}px, ${Math.round(top)}px)`; }
      el.classList.toggle('on', ok || dot); el.classList.toggle('dot', dot); el.classList.toggle('sel', own);
    }
  }

  // ---- running
  let ready = false, failed = false, busy = true, credits = '', raf = 0, last = performance.now(), tick = 0, onScreen = true, slow = 0, quick = 0, since = 0;
  const again = () => { tiles.errorTarget = COARSE; if (!busy) { busy = true; o.onBusy(true); } };      // a new place: whole view first again
  tiles.addEventListener('load-error', ({ tile, error }: any) => {
    if (tile || ready || failed) return;          // a single missing tile is not a failure
    failed = true; console.warn('city map', error); o.onFail(String(error?.message || error));
  });
  const fit = () => {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); camera.aspect = scout.aspect = w / h; camera.updateProjectionMatrix(); scout.updateProjectionMatrix(); if (quiet && ready) aside();
    tiles.setResolution(camera, w, h); if (scouting && !fly) { scout.fov = FOV * 1.9; scout.updateProjectionMatrix(); tiles.setResolution(scout, w / 4, h / 4); }      // speed: judged by the size on the page, not by the screen's extra pixels
  };
  const ro = new ResizeObserver(() => { fit(); wake(); }); ro.observe(box);
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }); io.observe(box);
  fit(); go(o.start, true);
  // on a phone the card covers the lower part of the screen, so the picture moves up to keep the chosen tower in view
  controls.addEventListener('start', () => { rethink = 0; });      // once someone moves the map themselves, leave it to them
  let raised = 0; const raise = () => { const to = o.mobile && !o.embed && chosen && !floor ? 0.1 : 0; if (Math.abs(to - raised) < 0.002) return; raised += (to - raised) * (still ? 1 : 0.12); const w = box.clientWidth, h = box.clientHeight; if (raised < 0.004 && !to) { raised = 0; camera.clearViewOffset(); } else camera.setViewOffset(w, h, 0, h * raised, w, h); };
  // the headline stands on the left, so the picture's middle moves to the right of it
  let slid = true; const aside = () => { const w = box.clientWidth, h = box.clientHeight; if (shift > 0) camera.setViewOffset(w, h, -w * 0.13 * shift, 0, w, h); else if (o.embed) camera.clearViewOffset(); };
  const dir = new THREE.Vector3(); let skip = 0, calm = 0;
  /** Loading goes in two rounds: the whole view roughly, then sharp. */
  // speed: on landing, only what is in view loads at first; the wider look comes back once that is sharp
  let widen = false;
  function progress() {
    if (rough && !fly) { rough = false; if (scouting) { scouting = false; tiles.deleteCamera(scout); widen = true; } fit(); }      // landed, or stopped by the visitor on the way
    if (widen && !fly && !(tiles as any).isLoading && tiles.errorTarget <= SHARP) { widen = false; if (!scouting) { scouting = true; tiles.setCamera(scout); fit(); } }
    aim();
    if (!ready && tiles.visibleTiles.size) { ready = true; survey(); o.onReady(); }
    // speed: a blurry block stays up until everything beneath it has arrived, so go down in steps, each showing on its
    // own, and take the next step once a third of the present one is in
    since++; const step = () => { tiles.errorTarget = Math.max(SHARP, tiles.errorTarget / 2); since = 0; calm = 0; }, idle = !(tiles as any).isLoading;
    if (ready && tiles.errorTarget > SHARP && since > 8 && (idle || (tiles as any).loadProgress > 0.3) && (!fly || tiles.errorTarget > COARSE / 2)) step();
    calm = ready && !fly && idle ? calm + 1 : 0; if (calm < 3 || tiles.errorTarget > SHARP) return;
    if (!busy) return;
    busy = false; o.onBusy(false);
    if (!scouting) { scouting = true; tiles.setCamera(scout); fit(); }
    // the photographs around the tower are in now: is it really in view from here? If not, move, and look again on arrival
    if (rethink && chosen && !floor) {
      const r = chosen, a = Math.atan2(camera.position.z - r.pos.z, camera.position.x - r.pos.x); rethink--;
      if (sight(r)(camera.position.clone()) < 1.9) rethink = 0;
      else if (rethink) { tried.push(a); face(r, Math.hypot(camera.position.x - r.pos.x, camera.position.z - r.pos.z), a, false, rethink === 1); busy = true; }
    }
  }
  // speed and battery: left alone for a while, the map stops redrawing a picture that no longer changes. The light climbing the
  // towers finishes its round first. Any touch, or any order from the page, wakes it on the next frame.
  let awake = performance.now(), resting = false, drawn = 0; const wake = () => { awake = performance.now(); resting = false; };
  const STIRS = ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown'] as const; for (const k of STIRS) box.addEventListener(k, wake, { passive: true });
  const REST = still ? 4000 : 20000, settled = () => ready && !busy && !fly && !round && !sway && !(tiles as any).isLoading && (still || uScan.value > 420) && ![...recs.values()].some((r) => !r.ok || r.up !== r.want) && !nextSite();
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (document.hidden || !onScreen) { last = now; wake(); return; }
    const alone = now - Math.max(awake, moved) > REST; if (!alone) resting = false; else if (!resting) resting = settled();
    if (resting && now - drawn < 2000) { last = now; return; }        // one picture every two seconds, for names and details still being looked up
    drawn = now; tick++; const active = !!fly || !!round || !!sway || !!floor || held.size > 0 || now - moved < 900 || busy; if (held.size) wake();
    if (!active && !resting && tick % 2) return;                                 // at rest, half the frames are enough
    // speed: finding the next tiles takes one pass per level of detail, so on a slow machine most passes while loading
    // only look for tiles and leave out the drawing
    const filling = busy || (ready && !fly && !round && !sway && !floor && now - moved > 900 && (tiles as any).isLoading); if (filling && skip > 0) { skip--; tiles.update(); progress(); last = now; return; }
    const gap = (now - last) / 1000, dt = Math.min(0.1, gap); last = now; if (filling && (!ready || gap > 0.05)) skip = ready ? 3 : 1;
    // a slow phone or laptop gets fewer pixels rather than a stutter
    if (ready && !busy && active) { if (dt > 0.045) slow++; else quick++; if (slow + quick > 45) { if (slow > 25 && ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.8); fit(); } slow = quick = 0; } }
    if (ready && tick % 2 === 0) { fill(); const s = nextSite(); if (s) build(s); }         // one tower at a time, so it never freezes
    if (!resting) uTime.value += dt; uScan.value = still || quiet ? -500 : ((uTime.value * 62) % 560) - 60;
    for (const r of recs.values()) {                                 // towers climb out of the ground; the photographed street hides the part still below it
      if (!r.ok) continue; if (r.wait > 0) r.wait -= dt; else if (r.up !== r.want) r.up = still ? r.want : r.want > r.up ? Math.min(1, r.up + dt / 1.6) : Math.max(0, r.up - dt / 1.2);
      const k = 1 - Math.pow(1 - r.up, 3), inside = floor?.rec === r; r.group.visible = !inside && r.up > 0 && camera.position.distanceToSquared(r.pos) < 2.6e7; r.group.position.y = r.ground - (1 - k) * (r.top + 30);
    }
    const soft = newOnly && !floor ? 0.8 : 0; if (uSoft.value !== soft) uSoft.value = still || Math.abs(soft - uSoft.value) < 0.02 ? soft : uSoft.value + (soft - uSoft.value) * 0.12; uGlow.value = quiet ? 0.12 : newOnly ? 0.35 : 1; shafts.visible = rings.visible = !quiet;
    { const to = quiet && box.clientWidth > 900 ? 1 : 0; if (shift !== to || slid) { shift = still || Math.abs(to - shift) < 0.004 ? to : shift + (to - shift) * Math.min(1, dt * 2.2); slid = shift !== to; aside(); } }
    raise(); light(); if (tick % 4 === 0) placeTags();
    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.5); const k = fly.t * fly.t * (3 - 2 * fly.t);
      controls.target.lerpVectors(fly.a[0], fly.b[0], k); camera.position.lerpVectors(fly.a[1], fly.b[1], k); if (fly.t === 1) { fly = null; survey(); }
    } else if (round) turnRound(dt); else if (sway) swayOn(dt); if (held.size) press(dt);
    if (floor) {
      const f = floor, c = Math.cos(f.pitch); camera.position.set(f.rec.pos.x, f.rec.ground + f.h, f.rec.pos.z); dir.set(-Math.sin(f.yaw) * c, Math.sin(f.pitch), Math.cos(f.yaw) * c); camera.lookAt(dir.add(camera.position));
    } else {
      controls.target.y = Math.max(GROUND, Math.min(320, controls.target.y)); controls.update(); if (camera.position.y < GROUND + 12) camera.position.y = GROUND + 12;
      if (tick % 40 === 0) { survey(); stockPins(); if (Math.hypot(controls.target.x, controls.target.z) > 9000) { const g: any = {}; (tiles.ellipsoid as any).getPositionToCartographic(controls.target.clone().applyMatrix4(toTiles), g); rebase(g.lat / DEG, g.lon / DEG); } }
    }
    camera.updateMatrixWorld(); if (scouting && !fly) { scout.position.copy(camera.position); scout.quaternion.copy(camera.quaternion); scout.updateMatrixWorld(); }
    tiles.update(); renderer.render(scene, camera);
    // speed: what lies well behind the thing being looked at may stay softer
    tiles.errorFalloffDensity = Math.max(4e-4, Math.min(1.4e-3, 0.65 / camera.position.distanceTo(controls.target)));
    progress();
    {
      const idle = calm > 0;
      if (tick % 30 === 0) {
        // still full, with everything in use: settle for evenly softer pieces instead of sharp ones beside missing ones
        const full = store.cachedBytes / ROOF;
        if (full > 0.97 && SHARP < 40) { if (scouting) { scouting = false; tiles.deleteCamera(scout); } else SHARP *= 1.25; tiles.errorTarget = SHARP; }
        else if (full < 0.5 && SHARP > BEST) { SHARP = Math.max(BEST, SHARP / 1.25); tiles.errorTarget = SHARP; }
        overlay.dataset.info = `${Math.round(store.cachedBytes / 1e6)}MB of ${Math.round(ROOF / 1e6)}, detail ${tiles.errorTarget.toFixed(0)}, shown ${tiles.visibleTiles.size}`;
        const c = tiles.getAttributions().filter((a: any) => a.type === 'string').map((a: any) => a.value).join('; '); if (c !== credits) { credits = c; o.onCredits(c); }
        if (idle) { const n = [...recs.values()].filter((r) => !r.fixed && r.up === 1 && camera.position.distanceTo(r.pos) < 2600)[0]; if (n) { settle(n); n.fixed = camera.position.distanceTo(n.pos) < 1400; } }
        if (idle && !fly) { let n: Rec | null = chosen?.up === 1 ? chosen : null, d = 1200; if (!n) for (const r of recs.values()) { const q = camera.position.distanceTo(r.pos); if (r.ok && r.up === 1 && q < d) { d = q; n = r; } } shadeOn(n); }
        if (idle && !o.mobile && !fly && !nextSite()) {              // the nearest few get their full detail, one at a time
          const by = [...recs.values()].filter((r) => r.up === 1).map((r) => ({ r, d: camera.position.distanceTo(r.pos) })).sort((a, b) => a.d - b.d);
          const add = by.slice(0, 7).find((x) => !x.r.full && x.d < 1300), drop = by.slice(12).find((x) => x.r.full && x.r !== chosen);
          if (add) setDetail(add.r, true); else if (drop) setDetail(drop.r, false);
        }
      }
    }
  };
  raf = requestAnimationFrame(loop);
  // for scripts/city-speed only: lets the speed test watch the loading
  overlay.classList.add('pcm-city'); if (quiet) overlay.classList.add('quiet'); (overlay as any).city = { tiles, renderer, controls, get toTiles() { return toTiles; }, get sharp() { return SHARP; }, get busy() { return busy; }, hop: (x: number, z: number) => { const d = new THREE.Vector3(x, 0, z); goTo(controls.target.clone().add(d), camera.position.clone().add(d)); } };

  const api: RealCity = {
    addSites: (list) => { for (const s of list) sites.set(s.profile.slug, s); survey();
      // speed: the code of the nearest towers comes in while the city itself is still loading
      list.map((s) => s.profile.slug as string).filter(hasHero).sort((a, b) => near.get(a)! - near.get(b)!).slice(0, 8).forEach((k) => { if (near.get(k)! < 5200) loadHero(k); }); },
    addPins: (list) => { pins.push(...list); stockPins(); }, showPins: (k) => { kinds = k; stockPins(); },
    solo: (on) => { newOnly = on; overlay.classList.toggle('solo', on); }, filter, others, select, go: (to) => { chosen = about = null; go(to); }, frame, floorView, spin, drift,
    backdrop: (on) => { quiet = on; letGo(); cv.tabIndex = on ? -1 : 0; if (!on) holdStill(); overlay.classList.toggle('quiet', on); },
    rail: (lines) => { railLines = lines; drawRail(); },
    dispose() {
      cancelAnimationFrame(raf); window.removeEventListener('blur', letGo); for (const k of STIRS) box.removeEventListener(k, wake); ro.disconnect(); io.disconnect(); controls.dispose(); tiles.dispose(); draco.dispose();
      overlay.remove(); for (const r of recs.values()) free(r.model, r.site.profile); railLines = null; drawRail(); sea.geometry.dispose(); sky.geometry.dispose(); (sky.material as THREE.Material).dispose(); shafts.dispose(); rings.dispose(); shaft.dispose(); disc.dispose(); shaftMat.dispose(); ringMat.dispose();
      finish.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
  for (const k of Object.keys(api) as (keyof RealCity)[]) if (k !== 'dispose') { const act = api[k] as (...a: any[]) => any; (api as any)[k] = (...a: any[]) => { wake(); return act(...a); }; }
  return api;
}
