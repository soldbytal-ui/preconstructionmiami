// Which hand-built tower model belongs to which project, and in which file it lives. Only this list travels with the maps;
// the models themselves are fetched when a tower is about to be shown (`loadHero`), so a page with one tower does not
// download the code of all of them. A new batch: add its file to FILES here and to heroModels.ts, and its towers to HOME.
import type * as THREE from 'three';

type Make = (o?: { night?: boolean; site?: boolean; lite?: boolean }) => THREE.Group;
const FILES: Record<string, () => Promise<any>> = {
  heroFirst: () => import('./heroFirst'),
  heroFive: () => import('./heroFive'),
  heroBatch2: () => import('./heroBatch2'),
  heroBatch3: () => import('./heroBatch3'),
  heroBatch4: () => import('./heroBatch4'),
  heroBatch5: () => import('./heroBatch5'),
  heroBatch6: () => import('./heroBatch6'),
  heroBatch7: () => import('./heroBatch7'),
  heroBatch8: () => import('./heroBatch8'),
  heroBatch9: () => import('./heroBatch9'),
  heroBatch10: () => import('./heroBatch10'),
  heroBatch20: () => import('./heroBatch20'),
  heroBatch21: () => import('./heroBatch21'),
  heroBatch22: () => import('./heroBatch22'),
  heroBatch23: () => import('./heroBatch23'),
  heroBatch24: () => import('./heroBatch24'),
  heroBatch25: () => import('./heroBatch25'),
  heroBatch26: () => import('./heroBatch26'),
  heroBatch28: () => import('./heroBatch28'),
  heroBatch30: () => import('./heroBatch30'),
  heroBatch29: () => import('./heroBatch29'),
  heroBatch11: () => import('./heroBatch11'),
  heroBatch12: () => import('./heroBatch12'),
  heroBatch13: () => import('./heroBatch13'),
  heroBatch14: () => import('./heroBatch14'),
  heroBatch15: () => import('./heroBatch15'),
  heroBatch16: () => import('./heroBatch16'),
  heroBatch17: () => import('./heroBatch17'),
  heroBatch18: () => import('./heroBatch18'),
  heroBatch19: () => import('./heroBatch19'),
};
/** file: project address -> the function that builds its model */
export const HOME: Record<string, Record<string, string>> = {
  heroFirst: { 'faena-residences-miami': 'createFaenaModel', 'waldorf-astoria-residences-miami': 'createWaldorfModel' },
  heroFive: { 'mercedes-benz-places-miami': 'createMercedesPlaces', 'villa-miami': 'createVillaMiami', 'aria-reserve-north-tower': 'createAriaReserve', 'casa-bella': 'createCasaBella', 'delano-residences-miami': 'createDelano' },
  heroBatch2: { '888-brickell-by-dolce-gabbana': 'create888', 'ora-by-casa-tua': 'createOra', '130-biscayne-boulevard': 'create130Biscayne', 'cipriani-residences-miami': 'createCipriani', 'okan-tower': 'createOkan' },
  heroBatch3: { 'the-residences-at-1428-brickell': 'create1428', '619-brickell-by-nobu': 'create619', 'the-residences-at-mandarin-oriental': 'createMandarinSouth', 'mandarin-oriental-north-tower': 'createMandarinNorth', 'baccarat-residences-miami': 'createBaccarat', 'miami-beach-club': 'createMiamiBeachClub' },
  heroBatch4: { 'bentley-residences-sunny-isles': 'createBentley', 'the-st-regis-residences-sunny-isles': 'createStRegisSunnyIsles', 'e11even-residences-beyond': 'createE11evenBeyond', 'jem-private-residences': 'createJem', 'anantara-miami-resort-residences': 'createAnantara' },
  heroBatch5: { 'edition-residences-edgewater': 'createEditionEdgewater', 'legacy-at-miami-worldcenter': 'createLegacy', 'lilli-miami-edgewater': 'createLilli', 'edge-house-miami': 'createEdgeHouse', 'jean-georges-miami-tropic-residences': 'createMiamiTropic' },
  heroBatch6: { 'st-regis-residences-brickell': 'createStRegisBrickell', 'lofty-brickell': 'createLofty', 'andare-residences-by-pininfarina': 'createAndare', 'viceroy-residences-fort-lauderdale': 'createViceroyFortLauderdale', 'the-standard-residences-brickell': 'createStandardBrickell' },
  heroBatch7: { 'ombelle-residences': 'createOmbelle', 'natiivo-fort-lauderdale': 'createNatiivoFortLauderdale', 'hub-miami': 'createHub', 'one-twenty-brickell-signature-residences': 'createOneTwentySignature', 'palm-tree-residences-miami': 'createPalmTree' },
  heroBatch8: { 'cove-miami': 'createCove', 'icon-beach-residences': 'createIconBeach', 'hq-residences-miami': 'createHQ', 'domus-brickell-center': 'createDomusBrickellCenter', 'sage-intracoastal-residences': 'createSage' },
  heroBatch9: { 'mandarin-oriental-residences-west-palm-beach': 'createMandarinWestPalm', 'house-of-wellness': 'createHouseOfWellness', 'the-ritz-carlton-residences-pompano-beach': 'createRitzPompano', 'waldorf-astoria-pompano-beach': 'createWaldorfPompano', 'viceroy-residences-aventura': 'createViceroyAventura' },
  heroBatch10: { '600-miami-worldcenter': 'createSixHundredWorldcenter', '14roc-miami': 'create14ROC', 'banyan-tree-residences-west-palm-beach': 'createBanyanTree', 'shorecrest-west-palm-beach': 'createShorecrest', 'the-berkeley-west-palm-beach': 'createBerkeley' },
  heroBatch20: { '42-pine': 'create42Pine', 'opus-coconut-grove': 'createOpus', 'woma-wynwood': 'createWoma', 'onix-delray-beach': 'createOnix', 'surf-row-residences': 'createSurfRow' },
  heroBatch21: { '75-broadway': 'create75Broadway', '38-west-eleventh-residences': 'create38WestEleventh', 'one-twenty-brickell-residences': 'createOneTwenty', 'continuum-club-and-residences': 'createContinuum', 'midtown-park-residences-by-proper': 'createMidtownPark' },
  heroBatch22: { 'e11even-hotel-and-residences': 'createEleven', 'five-park-miami-beach': 'createFivePark', 'una-residences': 'createUna', 'viceroy-brickell-residences': 'createViceroy', '501-first-residences': 'create501First', '1250-west-avenue-miami-beach': 'create1250West' },
  heroBatch23: { 'flow-house-miami': 'createFlowHouse', 'hyde-resort-and-residences': 'createHyde', 'the-crosby-miami-worldcenter': 'createCrosby', 'elle-residences-miami': 'createElle', 'season-one-brickell': 'createSeasonOne' },
  heroBatch24: { 'four-seasons-fort-lauderdale': 'createFourSeasonsLauderdale', 'casa-cipriani-miami-beach': 'createCasaCiprianiBeach', 'gaia-residences-hollywood': 'createGaia', 'armani-casa-residences-pompano-beach': 'createArmaniPompano', '72-carlyle-miami-beach': 'create72Carlyle' },
  heroBatch30: { 'ziggurat': 'createZiggurat' },
  heroBatch29: { 'the-lincoln-coconut-grove': 'createLincoln', 'sixth-and-rio': 'createSixthRio' },
  heroBatch28: { 'vita-at-grove-isle': 'createVita', '2200-brickell': 'create2200Brickell', 'seven-park': 'createSevenPark' },
  heroBatch27: { 'alina-residences': 'createAlina' },
  heroBatch26: { 'rosewood-residences-hillsboro-beach': 'createRosewoodHillsboro', 'sereno-fort-lauderdale': 'createSereno', 'alchemy-wynwood-residences': 'createDarwyn', 'ella-miami-beach': 'createElla' },
  heroBatch25: { 'arte-surfside': 'createArte', 'villa-valencia': 'createVillaValencia', 'the-standard-residences-midtown': 'createStandardMidtown', 'nomad-wynwood': 'createNomadWynwood', 'onda-residences': 'createOnda' },
  heroBatch11: { 'olara-west-palm-beach': 'createOlara', 'oasis-hallandale': 'createOasisWest', 'oasis-hallandale-east-tower': 'createOasisEast', 'miami-design-residences': 'createMiamiDesignResidences', 'the-william-residences': 'createWilliam', 'south-flagler-house': 'createSouthFlaglerHouse' },
  heroBatch12: { 'rivage-bal-harbour': 'createRivage', 'the-ritz-carlton-residences-west-palm-beach': 'createRitzPalmBeach', 'mr-c-residences-west-palm-beach': 'createMrCPalmBeach', 'edgeworth-west-palm-beach': 'createEdgeworth', 'smart-brickell-iii': 'createSmartLuxe' },
  heroBatch13: { 'w-pompano-beach-hotel-residences': 'createWPompano', 'shoma-bay': 'createShomaBay', 'tula-residences': 'createTula', 'the-residences-at-shell-bay': 'createShellBay', 'the-st-regis-resort-residences-bahia-mar': 'createStRegisBahiaMar' },
  heroBatch14: { 'pagani-residences-miami': 'createPagani', 'riva-residenze': 'createRiva', 'four-seasons-private-residences-coconut-grove': 'createFourSeasonsGrove', 'ocean-terrace-residences': 'createOceanTerrace', 'kempinski-residences-miami': 'createKempinski' },
  heroBatch15: { 'shore-club-private-collection': 'createShoreClub', 'raleigh-at-rosewood-residences': 'createRaleigh', 'the-perigon': 'createPerigon', 'aman-residences-miami-beach': 'createAman', 'ritz-carlton-residences-south-beach': 'createRitzSouthBeach' },
  heroBatch16: { 'the-ritz-carlton-residences-fort-lauderdale-beach': 'createRitzLauderdale', 'the-delmore-surfside': 'createDelmore', 'the-rider-residences': 'createRider', 'surf-house-at-the-surf-club': 'createSurfHouse', '7200-collins': 'create7200Collins' },
  heroBatch17: { 'cora': 'createCora', 'ocean-house-surfside': 'createOceanHouse', 'la-baia-north': 'createLaBaiaNorth', 'nora-house': 'createNoraHouse', 'twenty-sixth-and-2nd-wynwood': 'createTwentySixth' },
  heroBatch18: { 'palma-miami-beach': 'createPalma', 'glass-house-boca-raton': 'createGlassHouse', 'the-residences-at-six-fisher-island': 'createSixFisher', 'cassia-residences': 'createCassia', 'bungalow-east-residences': 'createBungalowEast' },
  heroBatch19: { 'ponce-park': 'createPoncePark', 'seventeen-gables': 'createSeventeenGables', 'parkside-brickell': 'createParkside', 'bay-harbor-towers': 'createBayHarborTowers', '9900-west': 'create9900West' },
};
const FILE_OF = new Map(Object.entries(HOME).flatMap(([file, list]) => Object.keys(list).map((slug) => [slug, file] as const)));
const made = new Map<string, Make>(), asked = new Map<string, Promise<Make | null>>(), lost = new Set<string>();
/** Is there a hand-built model? No longer true once its file could not be fetched: the generated tower stands in then. */
export const hasHero = (slug: string) => FILE_OF.has(slug) && !lost.has(slug);
/** The model's function, once `loadHero` has brought it in. */
export const hero = (slug: string) => made.get(slug);
export function loadHero(slug: string): Promise<Make | null> {
  const file = FILE_OF.get(slug); if (!file || lost.has(slug)) return Promise.resolve(null);
  let p = asked.get(slug); if (p) return p;
  const take = (m: any) => { const f = m[HOME[file][slug]] as Make; made.set(slug, f); return f; };
  p = FILES[file]().catch(() => new Promise((r) => setTimeout(r, 800)).then(FILES[file])).then(take).catch((e) => { console.warn('tower model', slug, e); lost.add(slug); return null; });   // one more try after a hiccup
  asked.set(slug, p); return p;
}

// Models with a lighter version for when they are far away (`lite: true`)
export const HERO_LITE = new Set(['ziggurat', 'the-lincoln-coconut-grove', 'sixth-and-rio', 'vita-at-grove-isle', '2200-brickell', 'seven-park', 'alina-residences', 'rosewood-residences-hillsboro-beach', 'sereno-fort-lauderdale', 'alchemy-wynwood-residences', 'ella-miami-beach', 'arte-surfside', 'villa-valencia', 'the-standard-residences-midtown', 'nomad-wynwood', 'onda-residences', 'four-seasons-fort-lauderdale', 'casa-cipriani-miami-beach', 'gaia-residences-hollywood', 'armani-casa-residences-pompano-beach', '72-carlyle-miami-beach', 'flow-house-miami', 'hyde-resort-and-residences', 'the-crosby-miami-worldcenter', 'elle-residences-miami', 'season-one-brickell', 'e11even-hotel-and-residences', 'five-park-miami-beach', 'una-residences', 'viceroy-brickell-residences', '501-first-residences', '1250-west-avenue-miami-beach', '75-broadway', '38-west-eleventh-residences', 'one-twenty-brickell-residences', 'continuum-club-and-residences', 'midtown-park-residences-by-proper', '42-pine', 'opus-coconut-grove', 'woma-wynwood', 'onix-delray-beach', 'surf-row-residences', 'ponce-park', 'seventeen-gables', 'parkside-brickell', 'bay-harbor-towers', '9900-west', 'palma-miami-beach', 'glass-house-boca-raton', 'the-residences-at-six-fisher-island', 'cassia-residences', 'bungalow-east-residences', 'cora', 'ocean-house-surfside', 'la-baia-north', 'nora-house', 'twenty-sixth-and-2nd-wynwood', '888-brickell-by-dolce-gabbana', 'ora-by-casa-tua', '130-biscayne-boulevard', 'cipriani-residences-miami', 'okan-tower', 'the-residences-at-1428-brickell', '619-brickell-by-nobu', 'the-residences-at-mandarin-oriental', 'mandarin-oriental-north-tower', 'baccarat-residences-miami', 'miami-beach-club', 'bentley-residences-sunny-isles', 'the-st-regis-residences-sunny-isles', 'e11even-residences-beyond', 'jem-private-residences', 'anantara-miami-resort-residences', 'edition-residences-edgewater', 'legacy-at-miami-worldcenter', 'lilli-miami-edgewater', 'edge-house-miami', 'jean-georges-miami-tropic-residences', 'st-regis-residences-brickell', 'lofty-brickell', 'andare-residences-by-pininfarina', 'viceroy-residences-fort-lauderdale', 'the-standard-residences-brickell', 'ombelle-residences', 'natiivo-fort-lauderdale', 'hub-miami', 'one-twenty-brickell-signature-residences', 'palm-tree-residences-miami', 'cove-miami', 'icon-beach-residences', 'hq-residences-miami', 'domus-brickell-center', 'sage-intracoastal-residences', 'mandarin-oriental-residences-west-palm-beach', 'house-of-wellness', 'the-ritz-carlton-residences-pompano-beach', 'waldorf-astoria-pompano-beach', 'viceroy-residences-aventura', '600-miami-worldcenter', '14roc-miami', 'banyan-tree-residences-west-palm-beach', 'shorecrest-west-palm-beach', 'the-berkeley-west-palm-beach', 'olara-west-palm-beach', 'oasis-hallandale', 'oasis-hallandale-east-tower', 'miami-design-residences', 'the-william-residences', 'south-flagler-house', 'rivage-bal-harbour', 'the-ritz-carlton-residences-west-palm-beach', 'mr-c-residences-west-palm-beach', 'edgeworth-west-palm-beach', 'smart-brickell-iii', 'w-pompano-beach-hotel-residences', 'shoma-bay', 'tula-residences', 'the-residences-at-shell-bay', 'the-st-regis-resort-residences-bahia-mar', 'pagani-residences-miami', 'riva-residenze', 'four-seasons-private-residences-coconut-grove', 'ocean-terrace-residences', 'kempinski-residences-miami', 'shore-club-private-collection', 'raleigh-at-rosewood-residences', 'the-perigon', 'aman-residences-miami-beach', 'ritz-carlton-residences-south-beach', 'the-ritz-carlton-residences-fort-lauderdale-beach', 'the-delmore-surfside', 'the-rider-residences', 'surf-house-at-the-surf-club', '7200-collins']);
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
  // Batch 26. Rosewood: the ocean, east. Sereno: Sunrise Boulevard, north. The Darwyn: NW 23rd Street, north. Ella: its long north side.
  'ziggurat': 90, 'the-lincoln-coconut-grove': 0, 'sixth-and-rio': 270, 'vita-at-grove-isle': 45, '2200-brickell': 143, 'seven-park': 180, 'alina-residences': 290, 'rosewood-residences-hillsboro-beach': 96.4, 'sereno-fort-lauderdale': 358.6, 'alchemy-wynwood-residences': 358.6, 'ella-miami-beach': 358.8,
  // Batch 25, from aerial photos. Arte: the ocean, east. Villa Valencia: Valencia Avenue, south. The Standard: NE 1st Avenue, which leans 11 degrees. NoMad: NW 27th Street, south. Onda: the bay, north-east.
  'arte-surfside': 92.8, 'villa-valencia': 177, 'the-standard-residences-midtown': 100.8, 'nomad-wynwood': 178.6, 'onda-residences': 29.6,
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
