// @ts-nocheck
// Hand-built "hero" tower models, made with the parts in heroKit.ts. Each is worked out from the developer's
// rendering and published descriptions, then checked against the rendering from a matched camera.
// Metres, y up, front facing +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { createMercedesPlaces, createVillaMiami, createAriaReserve, createCasaBella, createDelano } from './heroFive';
import { create888, createOra, create130Biscayne, createCipriani, createOkan } from './heroBatch2';
import { create1428, create619, createMandarinSouth, createMandarinNorth, createBaccarat, createMiamiBeachClub } from './heroBatch3';
import { createBentley, createStRegisSunnyIsles, createE11evenBeyond, createJem, createAnantara } from './heroBatch4';
import { createEdgeHouse, createLegacy, createLilli, createEditionEdgewater, createMiamiTropic } from './heroBatch5';
import { createStRegisBrickell, createLofty, createAndare, createViceroyFortLauderdale, createStandardBrickell } from './heroBatch6';
import { createOmbelle, createNatiivoFortLauderdale, createHub, createOneTwentySignature, createPalmTree } from './heroBatch7';
import { createCove, createIconBeach, createHQ, createDomusBrickellCenter, createSage } from './heroBatch8';
import { createMandarinWestPalm, createHouseOfWellness, createRitzPompano, createWaldorfPompano, createViceroyAventura } from './heroBatch9';
import { createSixHundredWorldcenter, create14ROC, createBanyanTree, createShorecrest, createBerkeley } from './heroBatch10';
import { create42Pine, createOpus, createWoma, createOnix, createSurfRow } from './heroBatch20';
import { create75Broadway, create38WestEleventh, createOneTwenty, createContinuum, createMidtownPark } from './heroBatch21';
import { createEleven, createFivePark, createUna, createViceroy, create501First, create1250West } from './heroBatch22';
import { createFlowHouse, createHyde, createCrosby, createElle, createSeasonOne } from './heroBatch23';
import { createFourSeasonsLauderdale, createCasaCiprianiBeach, createGaia, createArmaniPompano, create72Carlyle } from './heroBatch24';
import { createOlara, createOasisWest, createOasisEast, createMiamiDesignResidences, createWilliam, createSouthFlaglerHouse } from './heroBatch11';
import { createRivage, createRitzPalmBeach, createMrCPalmBeach, createEdgeworth, createSmartLuxe } from './heroBatch12';
import { createWPompano, createShomaBay, createTula, createShellBay, createStRegisBahiaMar } from './heroBatch13';
import { createPagani, createRiva, createFourSeasonsGrove, createOceanTerrace, createKempinski } from './heroBatch14';
import { createShoreClub, createRaleigh, createPerigon, createAman, createRitzSouthBeach } from './heroBatch15';
import { createRitzLauderdale, createDelmore, createRider, createSurfHouse, create7200Collins } from './heroBatch16';
import { createCora, createOceanHouse, createLaBaiaNorth, createNoraHouse, createTwentySixth } from './heroBatch17';
import { createPalma, createGlassHouse, createSixFisher, createCassia, createBungalowEast } from './heroBatch18';
import { createPoncePark, createSeventeenGables, createParkside, createBayHarborTowers, create9900West } from './heroBatch19';
import { createWaldorfAstra } from './waldorfAstra';
import { roundCorners, mirrorX, offsetPlan, walls, cap, slab, newBuf, toGeometry, facadeTexture } from './heroKit';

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
function createWaldorfModel({ night = false } = {}) {
  const g = createWaldorfAstra(THREE);
  if (night) g.traverse((o: any) => { if (o.material?.name === 'lobby') o.material.emissiveIntensity = 1.65; });
  return g;
}

export const HERO_MODELS: Record<string, (o?: { night?: boolean; site?: boolean; lite?: boolean }) => THREE.Group> = { 'faena-residences-miami': createFaenaModel, 'waldorf-astoria-residences-miami': createWaldorfModel,
  'mercedes-benz-places-miami': createMercedesPlaces, 'villa-miami': createVillaMiami, 'aria-reserve-north-tower': createAriaReserve, 'casa-bella': createCasaBella, 'delano-residences-miami': createDelano,
  '888-brickell-by-dolce-gabbana': create888, 'ora-by-casa-tua': createOra, '130-biscayne-boulevard': create130Biscayne, 'cipriani-residences-miami': createCipriani, 'okan-tower': createOkan,
  'the-residences-at-1428-brickell': create1428, '619-brickell-by-nobu': create619, 'the-residences-at-mandarin-oriental': createMandarinSouth, 'mandarin-oriental-north-tower': createMandarinNorth, 'baccarat-residences-miami': createBaccarat, 'miami-beach-club': createMiamiBeachClub,
  'bentley-residences-sunny-isles': createBentley, 'the-st-regis-residences-sunny-isles': createStRegisSunnyIsles, 'e11even-residences-beyond': createE11evenBeyond, 'jem-private-residences': createJem, 'anantara-miami-resort-residences': createAnantara,
  'edition-residences-edgewater': createEditionEdgewater, 'legacy-at-miami-worldcenter': createLegacy, 'lilli-miami-edgewater': createLilli, 'edge-house-miami': createEdgeHouse, 'jean-georges-miami-tropic-residences': createMiamiTropic,
  'st-regis-residences-brickell': createStRegisBrickell, 'lofty-brickell': createLofty, 'andare-residences-by-pininfarina': createAndare, 'viceroy-residences-fort-lauderdale': createViceroyFortLauderdale, 'the-standard-residences-brickell': createStandardBrickell,
  'four-seasons-fort-lauderdale': createFourSeasonsLauderdale, 'casa-cipriani-miami-beach': createCasaCiprianiBeach, 'gaia-residences-hollywood': createGaia, 'armani-casa-residences-pompano-beach': createArmaniPompano, '72-carlyle-miami-beach': create72Carlyle,
  'flow-house-miami': createFlowHouse, 'hyde-resort-and-residences': createHyde, 'the-crosby-miami-worldcenter': createCrosby, 'elle-residences-miami': createElle, 'season-one-brickell': createSeasonOne,
  'e11even-hotel-and-residences': createEleven, 'five-park-miami-beach': createFivePark, 'una-residences': createUna, 'viceroy-brickell-residences': createViceroy, '501-first-residences': create501First, '1250-west-avenue-miami-beach': create1250West,
  '75-broadway': create75Broadway, '38-west-eleventh-residences': create38WestEleventh, 'one-twenty-brickell-residences': createOneTwenty, 'continuum-club-and-residences': createContinuum, 'midtown-park-residences-by-proper': createMidtownPark,
  'ombelle-residences': createOmbelle, 'natiivo-fort-lauderdale': createNatiivoFortLauderdale, 'hub-miami': createHub, 'one-twenty-brickell-signature-residences': createOneTwentySignature, 'palm-tree-residences-miami': createPalmTree,
  'cove-miami': createCove, 'icon-beach-residences': createIconBeach, 'hq-residences-miami': createHQ, 'domus-brickell-center': createDomusBrickellCenter, 'sage-intracoastal-residences': createSage,
  'mandarin-oriental-residences-west-palm-beach': createMandarinWestPalm, 'house-of-wellness': createHouseOfWellness, 'the-ritz-carlton-residences-pompano-beach': createRitzPompano, 'waldorf-astoria-pompano-beach': createWaldorfPompano, 'viceroy-residences-aventura': createViceroyAventura,
  '600-miami-worldcenter': createSixHundredWorldcenter, '14roc-miami': create14ROC, 'banyan-tree-residences-west-palm-beach': createBanyanTree, 'shorecrest-west-palm-beach': createShorecrest, 'the-berkeley-west-palm-beach': createBerkeley,
  'olara-west-palm-beach': createOlara, 'oasis-hallandale': createOasisWest, 'oasis-hallandale-east-tower': createOasisEast, 'miami-design-residences': createMiamiDesignResidences, 'the-william-residences': createWilliam, 'south-flagler-house': createSouthFlaglerHouse, 'rivage-bal-harbour': createRivage, 'the-ritz-carlton-residences-west-palm-beach': createRitzPalmBeach, 'mr-c-residences-west-palm-beach': createMrCPalmBeach, 'edgeworth-west-palm-beach': createEdgeworth, 'smart-brickell-iii': createSmartLuxe,
  'w-pompano-beach-hotel-residences': createWPompano, 'shoma-bay': createShomaBay, 'tula-residences': createTula, 'the-residences-at-shell-bay': createShellBay, 'the-st-regis-resort-residences-bahia-mar': createStRegisBahiaMar,
  'pagani-residences-miami': createPagani, 'riva-residenze': createRiva, 'four-seasons-private-residences-coconut-grove': createFourSeasonsGrove, 'ocean-terrace-residences': createOceanTerrace, 'kempinski-residences-miami': createKempinski,
  'shore-club-private-collection': createShoreClub, 'raleigh-at-rosewood-residences': createRaleigh, 'the-perigon': createPerigon, 'aman-residences-miami-beach': createAman, 'ritz-carlton-residences-south-beach': createRitzSouthBeach,
  'the-ritz-carlton-residences-fort-lauderdale-beach': createRitzLauderdale, 'the-delmore-surfside': createDelmore, 'the-rider-residences': createRider, 'surf-house-at-the-surf-club': createSurfHouse, '7200-collins': create7200Collins,
  'cora': createCora, 'ocean-house-surfside': createOceanHouse, 'la-baia-north': createLaBaiaNorth, 'nora-house': createNoraHouse, 'twenty-sixth-and-2nd-wynwood': createTwentySixth,
  'palma-miami-beach': createPalma, 'glass-house-boca-raton': createGlassHouse, 'the-residences-at-six-fisher-island': createSixFisher, 'cassia-residences': createCassia, 'bungalow-east-residences': createBungalowEast,
  'ponce-park': createPoncePark, 'seventeen-gables': createSeventeenGables, 'parkside-brickell': createParkside, 'bay-harbor-towers': createBayHarborTowers, '9900-west': create9900West,
  '42-pine': create42Pine, 'opus-coconut-grove': createOpus, 'woma-wynwood': createWoma, 'onix-delray-beach': createOnix, 'surf-row-residences': createSurfRow };
// Models with a lighter version for when they are far away (`lite: true`)
export const HERO_LITE = new Set(['four-seasons-fort-lauderdale', 'casa-cipriani-miami-beach', 'gaia-residences-hollywood', 'armani-casa-residences-pompano-beach', '72-carlyle-miami-beach', 'flow-house-miami', 'hyde-resort-and-residences', 'the-crosby-miami-worldcenter', 'elle-residences-miami', 'season-one-brickell', 'e11even-hotel-and-residences', 'five-park-miami-beach', 'una-residences', 'viceroy-brickell-residences', '501-first-residences', '1250-west-avenue-miami-beach', '75-broadway', '38-west-eleventh-residences', 'one-twenty-brickell-residences', 'continuum-club-and-residences', 'midtown-park-residences-by-proper', '42-pine', 'opus-coconut-grove', 'woma-wynwood', 'onix-delray-beach', 'surf-row-residences', 'ponce-park', 'seventeen-gables', 'parkside-brickell', 'bay-harbor-towers', '9900-west', 'palma-miami-beach', 'glass-house-boca-raton', 'the-residences-at-six-fisher-island', 'cassia-residences', 'bungalow-east-residences', 'cora', 'ocean-house-surfside', 'la-baia-north', 'nora-house', 'twenty-sixth-and-2nd-wynwood', '888-brickell-by-dolce-gabbana', 'ora-by-casa-tua', '130-biscayne-boulevard', 'cipriani-residences-miami', 'okan-tower', 'the-residences-at-1428-brickell', '619-brickell-by-nobu', 'the-residences-at-mandarin-oriental', 'mandarin-oriental-north-tower', 'baccarat-residences-miami', 'miami-beach-club', 'bentley-residences-sunny-isles', 'the-st-regis-residences-sunny-isles', 'e11even-residences-beyond', 'jem-private-residences', 'anantara-miami-resort-residences', 'edition-residences-edgewater', 'legacy-at-miami-worldcenter', 'lilli-miami-edgewater', 'edge-house-miami', 'jean-georges-miami-tropic-residences', 'st-regis-residences-brickell', 'lofty-brickell', 'andare-residences-by-pininfarina', 'viceroy-residences-fort-lauderdale', 'the-standard-residences-brickell', 'ombelle-residences', 'natiivo-fort-lauderdale', 'hub-miami', 'one-twenty-brickell-signature-residences', 'palm-tree-residences-miami', 'cove-miami', 'icon-beach-residences', 'hq-residences-miami', 'domus-brickell-center', 'sage-intracoastal-residences', 'mandarin-oriental-residences-west-palm-beach', 'house-of-wellness', 'the-ritz-carlton-residences-pompano-beach', 'waldorf-astoria-pompano-beach', 'viceroy-residences-aventura', '600-miami-worldcenter', '14roc-miami', 'banyan-tree-residences-west-palm-beach', 'shorecrest-west-palm-beach', 'the-berkeley-west-palm-beach', 'olara-west-palm-beach', 'oasis-hallandale', 'oasis-hallandale-east-tower', 'miami-design-residences', 'the-william-residences', 'south-flagler-house', 'rivage-bal-harbour', 'the-ritz-carlton-residences-west-palm-beach', 'mr-c-residences-west-palm-beach', 'edgeworth-west-palm-beach', 'smart-brickell-iii', 'w-pompano-beach-hotel-residences', 'shoma-bay', 'tula-residences', 'the-residences-at-shell-bay', 'the-st-regis-resort-residences-bahia-mar', 'pagani-residences-miami', 'riva-residenze', 'four-seasons-private-residences-coconut-grove', 'ocean-terrace-residences', 'kempinski-residences-miami', 'shore-club-private-collection', 'raleigh-at-rosewood-residences', 'the-perigon', 'aman-residences-miami-beach', 'ritz-carlton-residences-south-beach', 'the-ritz-carlton-residences-fort-lauderdale-beach', 'the-delmore-surfside', 'the-rider-residences', 'surf-house-at-the-surf-club', '7200-collins']);
// Models whose metal and glass need a sky with contrast to mirror (heroSurface.cityEnvironment)
export const HERO_REFLECT = new Set([...HERO_LITE, 'mercedes-benz-places-miami', 'villa-miami', 'aria-reserve-north-tower', 'casa-bella', 'delano-residences-miami']);
// Compass bearing each model's front looks toward. Faena's V opens onto the Miami River, to the south-south-east of the site.
export const HERO_FACING: Record<string, number> = { 'faena-residences-miami': 142, 'waldorf-astoria-residences-miami': 180,
  // Aria Reserve's broad sides look at the bay (east) and the city: flow-through homes, bay views east and sunset views west
  // (developer fact sheet). Mercedes-Benz Places has a north and a south tower whose homes face east and west (its floor
  // plans); the front rendering looks east over it to the bay, so that side is the west one. Villa's long side runs along
  // 29th Street on the filed drawings. Casa Bella and Delano: front side not confirmed, so they keep the street-grid angle.
  'mercedes-benz-places-miami': 271.4, 'villa-miami': 181.72, 'aria-reserve-north-tower': 91.63, 'casa-bella': 181.42, 'delano-residences-miami': 181.33,
  // 888 looks at Brickell Avenue. ORA's open sides look at the bay and away from it (renderings from the water and from the
  // west). 130 Biscayne reads from the water as one plane, so it faces east. Cipriani's terraces step back on the bay side.
  // Okan's arches are on the long faces; the published view has the port behind it to the left, so one of them faces north.
  '888-brickell-by-dolce-gabbana': 103.24, 'ora-by-casa-tua': 103.68, '130-biscayne-boulevard': 90, 'cipriani-residences-miami': 178.2, 'okan-tower': 357.64,
  // 1428's rippled side looks over Brickell Avenue (the published front view has One Broadway, to the west, behind it).
  // 619's pavilions and turning terraces are on the bay. The Mandarin pair's broad sides look west to Brickell and east to the
  // bay (view from the bridge). Baccarat's tallest bay stands toward the river. Miami Beach Club's broad side is the ocean one.
  'the-residences-at-1428-brickell': 103.41, '619-brickell-by-nobu': 192.34, 'the-residences-at-mandarin-oriental': 262, 'mandarin-oriental-north-tower': 262, 'baccarat-residences-miami': 101.3, 'miami-beach-club': 88.33,
  // Bentley's shields face along the beach (view north up the sand), its balconies the ocean and the city. The St. Regis pair looks
  // at the ocean. E11EVEN Beyond's balcony ladder is on the north side (its sister tower stands to the right in that view).
  // Anantara's ribbon is on the west side (view along 36th Street toward the causeway). JEM: front side not confirmed, kept to the
  // lot's long side, toward the bay.
  'bentley-residences-sunny-isles': 178, 'the-st-regis-residences-sunny-isles': 89, 'e11even-residences-beyond': 358, 'jem-private-residences': 88, 'anantara-miami-resort-residences': 271,
  // EDITION's straight side is on the bay (site plan). Miami Tropic's twin frames look west over Biscayne Boulevard (the Julia
  // Tuttle Causeway and the bay are behind them in the published view). Edge House's bite faces west-south-west (view from the
  // south-west with the bay behind). LILLI's narrow side is on the water. Legacy: worked out from the aerial view and the filed
  // outline (blade on the north, pool deck to the south), less certain than the others.
  'edition-residences-edgewater': 88.42, 'legacy-at-miami-worldcenter': 87.88, 'lilli-miami-edgewater': 88.97, 'edge-house-miami': 254.34, 'jean-georges-miami-tropic-residences': 265.8,
  // St. Regis Brickell from the bay (skyline to its right). LOFTY's leaning terrace is on the river, to the north, its base runs south
  // to 7th Street. The Standard shares LOFTY's site, to the south. Its published key plan puts the long side on 1st Avenue (east) and the round corner at 7th Street.
  // Andare: broad side taken as east, with the entrance corner toward Las Olas. Viceroy: taken to face Federal Highway, not confirmed.
  'st-regis-residences-brickell': 142.72, 'lofty-brickell': 2.66, 'the-standard-residences-brickell': 85, 'andare-residences-by-pininfarina': 89, 'viceroy-residences-fort-lauderdale': 88.38,
  // Batch 24. Four Seasons, Casa Cipriani and Armani: the ocean. Gaia: the pool side, taken as south. 72 Carlyle: 72nd Street, taken as the front.
  'four-seasons-fort-lauderdale': 90, 'casa-cipriani-miami-beach': 97.6, 'gaia-residences-hollywood': 180, 'armani-casa-residences-pompano-beach': 90, '72-carlyle-miami-beach': 358.2,
  // Batch 23. Flow House and The Crosby: North Miami Avenue. Hyde: the pool side. ELLE: NE 36th Street. Season One: SW 12th Street.
  'flow-house-miami': 268.1, 'hyde-resort-and-residences': 177.5, 'the-crosby-miami-worldcenter': 268.2, 'elle-residences-miami': 178.4, 'season-one-brickell': 358.7,
  // Batch 22, from photographs and an aerial photo. E11EVEN: its sister tower stands to the north, left of the end with the name. Five Park:
  // across the oval's long axis, over the pools. Una: the bay. Viceroy: SE 5th Street. 501 First: NE 5th Street. 1250 West: the bay.
  'e11even-hotel-and-residences': 268.2, 'five-park-miami-beach': 231, 'una-residences': 142.8, 'viceroy-brickell-residences': 194, '501-first-residences': 178, '1250-west-avenue-miami-beach': 270,
  // Batch 21, read from the renderings and an aerial photo. 75 Broadway stands square to SW 15th Road. 38 West Eleventh: the filed low
  // pavilion lies east of the podium. One Twenty: the published view looks west along SW 7th Street past its round corner. Continuum:
  // long side on the bay, round end to the west (causeway bridge behind to the left). Midtown Park: seen across the park from the east.
  '75-broadway': 212, '38-west-eleventh-residences': 88.2, 'one-twenty-brickell-residences': 88.06, 'continuum-club-and-residences': 358.1, 'midtown-park-residences-by-proper': 88.08,
  // Batch 7 sits square to each lot; which side is the front is a reading of the views, not confirmed. HUB: from the view with the
  // federal courthouse behind it to the left. One Twenty Signature: the first tower stands behind it, to the north.
  'ombelle-residences': 88.47, 'natiivo-fort-lauderdale': 178.41, 'hub-miami': 357.67, 'one-twenty-brickell-signature-residences': 178.39, 'palm-tree-residences-miami': 178.09,
  // Cove's long side and Sage's twin stacks look east over the water (views from the bay and the Intracoastal). HQ from the north-west
  // with the bay to the left; its box reaches south, as filed. Icon Beach: the townhouses are on the Intracoastal side, to the west.
  // Domus Brickell Center has no clear front, kept square to its street.
  'cove-miami': 88.24, 'icon-beach-residences': 267.35, 'hq-residences-miami': 358.55, 'domus-brickell-center': 88.49, 'sage-intracoastal-residences': 101.83,
  // Mandarin Oriental West Palm faces the lagoon and Waldorf Pompano the ocean, both east (views from the water). Ritz-Carlton Pompano:
  // seen from the south, with the marina building to the west. House of Wellness: arches to the north, the bay behind them in the
  // published roof views. Viceroy Aventura is a reading, not confirmed.
  'mandarin-oriental-residences-west-palm-beach': 91.7, 'waldorf-astoria-pompano-beach': 100.94, 'the-ritz-carlton-residences-pompano-beach': 179.36, 'house-of-wellness': 358.28, 'viceroy-residences-aventura': 175.2,
  // Batch 10. 600 Worldcenter: rounded corner north-west; 14ROC: balcony side north, bridge behind; Shorecrest: lagoon, east; Berkeley: Clear Lake, west. Banyan Tree faces Hibiscus St (side unconfirmed).
  '600-miami-worldcenter': 358.11, '14roc-miami': 357.44, 'banyan-tree-residences-west-palm-beach': 1.27, 'shorecrest-west-palm-beach': 106.9, 'the-berkeley-west-palm-beach': 272.54,
  // Batch 11. Olara: lagoon, east. Oasis: broad side north to the boulevard (aerial with the racetrack behind). Miami Design
  // Residences: 40th Street, north (downtown behind the published view). The William: pool side south, 162nd Street (aerial toward
  // the ocean). South Flagler House: long lot running west from the lagoon, so its long side faces south.
  'olara-west-palm-beach': 88.3, 'oasis-hallandale': 358.6, 'oasis-hallandale-east-tower': 358.62, 'miami-design-residences': 357, 'the-william-residences': 178.34, 'south-flagler-house': 181.58, 'rivage-bal-harbour': 177.6, 'the-ritz-carlton-residences-west-palm-beach': 91.5, 'mr-c-residences-west-palm-beach': 271.29, 'edgeworth-west-palm-beach': 91.35, 'smart-brickell-iii': 178.3,
  'w-pompano-beach-hotel-residences': 180, 'shoma-bay': 16, 'tula-residences': 267.85, 'the-residences-at-shell-bay': 0, 'the-st-regis-resort-residences-bahia-mar': 180,
  // Batch 14. Pagani: bay, west (its key plan). Riva: the water, north, its lot turned 6 degrees. Four Seasons: South Bayshore Drive and the
  // park, south-east. Ocean Terrace: the ocean, east. Kempinski: Biscayne Boulevard, west, with the drive between the towers.
  'pagani-residences-miami': 268, 'riva-residenze': 6.4, 'four-seasons-private-residences-coconut-grove': 131.5, 'ocean-terrace-residences': 87.5, 'kempinski-residences-miami': 270,
  // Batch 15, all on the Miami Beach sand. Raleigh's balconies face the ocean, east (its old hotel stands to the right in the beach view).
  // The others are long buildings running back from the ocean, modelled from the long side their rendering shows: Shore Club, Perigon and
  // Ritz-Carlton south, Aman north. Perigon's and Aman's lots are turned about 7 degrees.
  'shore-club-private-collection': 180, 'raleigh-at-rosewood-residences': 88.5, 'the-perigon': 186.7, 'aman-residences-miami-beach': 7.3, 'ritz-carlton-residences-south-beach': 178.5,
  // Batch 16. Fort Lauderdale's twins face the Intracoastal, west. The Delmore is modelled from the ocean, east. The Rider faces
  // NE 29th Street, north, with the railway to its left. Surf House from its long south side. 7200 Collins from 72nd Street, north.
  'the-ritz-carlton-residences-fort-lauderdale-beach': 270, 'the-delmore-surfside': 88, 'the-rider-residences': 0, 'surf-house-at-the-surf-club': 177.5, '7200-collins': 0,
  // batch 17: CORA's short street face to the south; Ocean House and La Baia North to the water; Nora House to Dixie Highway; Twenty Sixth & 2nd to NW 2nd Avenue
  'cora': 177.4, 'ocean-house-surfside': 88.2, 'la-baia-north': 85, 'nora-house': 91.6, 'twenty-sixth-and-2nd-wynwood': 88.2,
  'palma-miami-beach': 359, 'glass-house-boca-raton': 359.3, 'the-residences-at-six-fisher-island': 0.5, 'cassia-residences': 177.2, 'bungalow-east-residences': 269.5,
  // From the county's lot lines: Ponce Park bends along University Drive to the south-east; Seventeen Gables fronts Douglas Avenue, west;
  // Parkside fronts SW 2nd Avenue, north-west; Bay Harbor Towers looks east and 9900 West looks west over the water
  'ponce-park': 147.6, 'seventeen-gables': 268.2, 'parkside-brickell': 322, 'bay-harbor-towers': 78.6, '9900-west': 267.4,
  // Batch 20. 42 Pine: West 42nd Street, north, its lot turned 8.6 degrees. OPUS and WOMA front avenues to the west; Onix SE 5th Avenue, east; Surf Row 88th Street, south
  '42-pine': 8.6, 'opus-coconut-grove': 268, 'woma-wynwood': 268.5, 'onix-delray-beach': 88.9, 'surf-row-residences': 176.7 };
