// @ts-nocheck
// Tower builder, revised by GPT (Astra 6.3) on 14 Dec 2026 from our original: adds podium screens, facade bands, terrace
// gardens, pool decks, entrances, planting and separate buildings, and builds about ten times fewer triangles.
// Input is one profile from public/tower-models.json or public/construction-models.json. Metres, z up, plain arrays out.
// Previous version: git history before this commit (branch pre-redesign-2026-12-14 has the original).
  var Lb = {
    "one-w12-residences": { screen: "#62676d", glass: "#516775" },
    "600-miami-worldcenter": {
      band: "#eeede7",
      cornerRadius: 0.115,
      shape: "rounded",
      screen: "#a4aaac",
    },
    "glass-house-boca-raton": {
      band: "#eeede7",
      screen: "#c9b89f",
      terraceGarden: !0,
    },
    "hyde-resort-and-residences": {
      screen: "#665950",
      frame: "#786550",
      verticalFins: !0,
    },
    "viceroy-residences-aventura": {
      floors: 28,
      height: 95.8,
      glass: "#7993a5",
      frame: "#eee8de",
      slab: "#ddd8d1",
      band: "#eee8de",
      form: "setbacks",
      topScale: 0.74,
    },
    "silver-sands-residences": { band: "#eeeae1", screen: "#bdab95" },
    "viceroy-residences-fort-lauderdale": { band: "#eeeae1", verticalFins: !0 },
    "elle-residences-miami": { band: "#eeede7", cornerRadius: 0.19 },
    "the-ritz-carlton-residences-pompano-beach": { band: "#eeede7" },
    "72-carlyle-miami-beach": { band: "#eeeae1", cornerRadius: 0.22 },
    "oasis-hallandale-east-tower": { band: "#eeeae1", terraceGarden: !0 },
    "casa-cipriani-miami-beach": { screen: "#c9b89f" },
    "surf-row-residences": {
      floors: 4,
      height: 14.2,
      podiumFloors: 1,
      form: "setbacks",
      topScale: 0.81,
      cornerRadius: 0.067,
      glass: "#818f91",
      balconyDepth: 1.55,
      crownRatio: 0.07,
      towers: [
        { x: 0, y: 0, widthM: 76, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      podiumWidthFactor: 1,
      podiumDepthFactor: 1,
    },
    "raffles-residences-coconut-grove": {
      verticalFins: !0,
      glass: "#9aaeb1",
      slab: "#f4f0e5",
      frame: "#b19872",
      balconyDepth: 2.5,
    },
    "casa-bella": { band: "#eeede7", cornerRadius: 0.19 },
    "mr-c-residences-west-palm-beach": {
      screen: "#c9b89f",
      verticalFins: !0,
      accent: "#b99969",
      glass: "#6c8189",
      openCrown: !0,
      crownBeamM: 1.5,
    },
    "residences-at-the-boca-raton": { band: "#eeede7", screen: "#c9b89f" },
    "sage-intracoastal-residences": { glass: "#7694a3" },
    "bentley-residences-sunny-isles": {
      cornerRadius: 0.19,
      glass: "#5a849e",
      frame: "#c1cbd0",
      slab: "#92a9ae",
    },
    "frida-kahlo-wynwood-residences": {
      floors: 14,
      height: 50,
      podiumFloors: 4,
      podiumH: 12.8,
      form: "straight",
      roof: "flat",
      crownRatio: 0.11,
      grid: 5,
      frame: "#80634f",
      towers: [
        { x: 1, y: 29, widthM: 58, depthM: 26, heightRatio: 0.67, rotation: 0 },
        { x: -5, y: -24, widthM: 45, depthM: 29, heightRatio: 1, rotation: 0 },
      ],
    },
    "one-twenty-brickell-signature-residences": { glass: "#577487" },
    "2200-brickell": { band: "#eeede7", screen: "#c9b89f", terraceGarden: !0 },
    ziggurat: {
      terraceGarden: !0,
      floors: 5,
      height: 21.5,
      glass: "#756752",
      slab: "#e6d8c5",
      frame: "#865f46",
      separate: !0,
      balconyDepth: 2.5,
      towers: [
        { x: -33, y: 0, widthM: 58, depthM: 43, heightRatio: 1, rotation: 0 },
        { x: 34, y: 4, widthM: 58, depthM: 40, heightRatio: 0.63, rotation: 0 },
      ],
      plantedSteps: !0,
    },
    "andare-residences-by-pininfarina": { band: "#eeede7", verticalFins: !0 },
    "seven-park": { terraceGarden: !0 },
    "lofty-brickell": {
      band: "#eeede7",
      cornerRadius: 0.25,
      glass: "#455f70",
      slab: "#dedfd9",
    },
    "the-crosby-miami-worldcenter": { band: "#eeeae1", glass: "#577487" },
    "the-avenue-coral-gables": { screen: "#c9b89f" },
    "una-residences": {
      band: "#eeede7",
      cornerRadius: 0.19,
      glass: "#4e8799",
      frame: "#487482",
      slab: "#b5d1d4",
    },
    "the-residences-at-shell-bay": { screen: "#c9b89f" },
    "la-baia-north": {
      band: "#eeede7",
      terraceGarden: !0,
      grid: 11,
      balconyDepth: 2.4,
    },
    "four-seasons-fort-lauderdale": { screen: "#c9b89f", glass: "#7694a3" },
    "hub-miami": { screen: "#62676d", glass: "#516775" },
    "atelier-residences-miami": { screen: "#76838a" },
    "five-park-miami-beach": { glass: "#7694a3" },
    "vita-at-grove-isle": {
      widthM: 157,
      depthM: 27,
      towers: [
        { x: 0, y: 0, widthM: 157, depthM: 27, heightRatio: 1, rotation: 0 },
      ],
      shape: "rounded",
      cornerRadius: 0.29,
      curve: 19,
      form: "straight",
      roof: "flat",
      crownRatio: 0.028,
      podiumFloors: 1,
      balconyDepth: 2.6,
      glass: "#557483",
      slab: "#f3eee3",
    },
    "shorecrest-west-palm-beach": {
      band: "#eeede7",
      cornerRadius: 0.19,
      verticalFins: !0,
      frame: "#f4f0e7",
      accent: "#eeebe4",
      glass: "#688697",
      mullionSpacing: 6,
      balconyDepth: 1.9,
    },
    "ritz-carlton-residences-south-beach": { screen: "#c9b89f" },
    "rivage-bal-harbour": { band: "#eeede7", cornerRadius: 0.19 },
    "gaia-residences-hollywood": { screen: "#c9b89f" },
    "sereno-fort-lauderdale": { band: "#eeeae1" },
    "midtown-park-residences-by-proper": {
      cornerRadius: 0.24,
      poolDeck: "podium",
      podiumShape: "rect",
      podiumDepthM: 52,
      podiumY: 7,
      frame: "#a8b2b3",
      band: "#f5f2ea",
    },
    "the-residences-at-1428-brickell": {
      band: "#eeede7",
      verticalFins: !0,
      glass: "#4e687c",
      accent: "#9cabb3",
      mullionSpacing: 2.85,
    },
    "ombelle-residences": {
      verticalFins: !0,
      screen: "#bdab95",
      cornerRadius: 0.22,
      glass: "#577487",
    },
    "palma-miami-beach": { band: "#eeede7" },
    "parkside-brickell": { screen: "#76838a" },
    "riva-residenze": { screen: "#c9b89f", cornerRadius: 0.19 },
    "the-residences-at-mandarin-oriental": { terraceGarden: !0 },
    "the-links-estates": {
      entry: !1,
      planting: !1,
      slab: "#e7e0d2",
      separate: !0,
      crownRatio: 0.035,
    },
    "e11even-hotel-and-residences": {
      screen: "#76838a",
      glass: "#3c4652",
      frame: "#54534e",
      accent: "#ab8d61",
    },
    "the-perigon": {
      band: "#eeede7",
      cornerRadius: 0.19,
      balconyDepth: 2.55,
      glass: "#9b9e93",
      accent: "#b1916e",
    },
    "sixth-and-rio": { band: "#eeede7" },
    "okan-tower": { verticalFins: !0, glass: "#577487" },
    "tula-residences": { band: "#eeede7", glass: "#7694a3" },
    "alhambra-parc": { screen: "#c9b89f", terraceGarden: !0 },
    "the-village-at-coral-gables": { terraceGarden: !0, separate: !0 },
    "palm-tree-residences-miami": {
      screen: "#c9b89f",
      cornerRadius: 0.19,
      verticalFins: !0,
    },
    "alchemy-wynwood-residences": { terraceGarden: !0 },
    "waldorf-astoria-pompano-beach": {
      band: "#eeede7",
      cornerRadius: 0.19,
      frame: "#c3b39b",
      glass: "#738b99",
      accent: "#cda265",
    },
    "mandarin-oriental-north-tower": { glass: "#7694a3" },
    "villa-valencia": { screen: "#c9b89f" },
    "38-west-eleventh-residences": {
      screen: "#b89675",
      balconyDepth: 2.1,
      chevron: !0,
      band: "#f5f4ee",
      glass: "#66808e",
    },
    "armani-casa-residences-pompano-beach": {
      band: "#eeeae1",
      cornerRadius: 0.22,
    },
    villa17: { screen: "#bdab95" },
    "continuum-club-and-residences": { glass: "#7694a3" },
    "kempinski-residences-miami": {
      band: "#eeede7",
      cornerRadius: 0.19,
      verticalFins: !0,
    },
    "w-pompano-beach-hotel-residences": {
      band: "#eeede7",
      cornerRadius: 0.19,
      planWave: 0.055,
      accent: "#baa277",
    },
    "villa-miami": { frame: "#866546", accent: "#b68756", verticalFins: !0 },
    "the-cloud-one-hotel-and-residences": { screen: "#c9b89f" },
    "opus-coconut-grove": {
      band: "#eeede7",
      terraceGarden: !0,
      frame: "#705945",
      glass: "#6d7672",
      slab: "#c9b391",
    },
    "waldorf-astoria-residences-miami": {
      height: 319.74,
      glass: "#c4d2dc",
      slab: "#e9e9e3",
    },
    "district-225": { screen: "#62676d", glass: "#516775", frame: "#9a826b" },
    "the-berkeley-west-palm-beach": {
      band: "#eeede7",
      cornerRadius: 0.19,
      poolDeck: "podium",
    },
    "faena-residences-miami": { height: 244.4 },
    "the-william-residences": {
      screen: "#c9b89f",
      terraceGarden: !0,
      verticalFins: !0,
    },
    "cassia-residences": { poolDeck: "podium" },
    "7200-collins": { glass: "#7694a3" },
    "miami-design-residences": { verticalFins: !0 },
    "14roc-miami": {
      screen: "#c9b89f",
      verticalFins: !0,
      accent: "#c5a577",
      frame: "#f5efe0",
      mullionSpacing: 4.5,
    },
    "south-flagler-house": { terraceGarden: !0, verticalFins: !0 },
    "onix-delray-beach": {
      screen: "#c9b89f",
      terraceGarden: !0,
      frame: "#ae855a",
      slab: "#eee6d9",
    },
    "shore-club-private-collection": { band: "#eeede7", cornerRadius: 0.19 },
    "woma-wynwood": { terraceGarden: !0 },
    "nomad-wynwood": { facadePortals: 1, cornerArch: !0, frame: "#8f7a64" },
    "rosewood-residences-hillsboro-beach": {
      band: "#eeede7",
      screen: "#c9b89f",
      terraceGarden: !0,
    },
    "origin-residences": { screen: "#c9b89f", verticalFins: !0 },
    "olara-west-palm-beach": {
      form: "straight",
      glass: "#78939c",
      balconyDepth: 2.25,
      towers: [
        { x: -28, y: -7, widthM: 53, depthM: 33, heightRatio: 1, rotation: 0 },
        {
          x: 29,
          y: 10,
          widthM: 51,
          depthM: 34,
          heightRatio: 0.96,
          rotation: 9,
        },
      ],
    },
    "edition-residences-edgewater": {
      band: "#eeede7",
      cornerRadius: 0.19,
      glass: "#7694a3",
      slab: "#f6f6f1",
      balconyDepth: 2.65,
    },
    "501-first-residences": {
      screen: "#76838a",
      shape: "rounded",
      cornerRadius: 0.18,
      glass: "#3f535d",
      band: "#f3f0ea",
    },
    "the-residences-at-six-fisher-island": { band: "#eeede7" },
    "mercedes-benz-places-miami": {
      screen: "#76838a",
      podiumH: 15.2,
      glass: "#334552",
      frame: "#88999d",
      slab: "#e9eceb",
      band: "#e1e6e9",
      cornerRadius: 0.16,
    },
    "aman-residences-miami-beach": { band: "#eeede7" },
    "oasis-hallandale": {
      band: "#eeede7",
      terraceGarden: !0,
      glass: "#7694a3",
    },
    cora: { screen: "#c9b89f" },
    "the-ritz-carlton-residences-fort-lauderdale-beach": {
      band: "#eeede7",
      cornerRadius: 0.19,
      verticalFins: !0,
    },
    "one-twenty-brickell-residences": { band: "#eeeae1", glass: "#577487" },
    "the-well-bay-harbor-islands": { terraceGarden: !0 },
    "jem-private-residences": {
      band: "#eeede7",
      balconyDepth: 2.2,
      frame: "#b49576",
      cornerRadius: 0.21,
    },
    "the-ritz-carlton-residences-west-palm-beach": {
      screen: "#c9b89f",
      verticalFins: !0,
    },
    "edge-house-miami": {
      verticalFins: !0,
      screen: "#967354",
      accent: "#ad8864",
    },
    "nobe-parc-miami-beach": { band: "#eeeae1", terraceGarden: !0 },
    "arbor-coconut-grove": {
      screen: "#c9b89f",
      terraceGarden: !0,
      frame: "#817964",
      slab: "#dcd6c8",
      verticalFins: !0,
    },
    "smart-brickell-ii": { screen: "#76838a" },
    "house-of-wellness": { poolDeck: "podium" },
    "anantara-miami-resort-residences": { band: "#eeeae1", verticalFins: !0 },
    "miami-beach-club": { cornerRadius: 0.22 },
    "the-st-regis-resort-residences-bahia-mar": {
      band: "#eeeae1",
      terraceGarden: !0,
    },
    "colette-residences": { screen: "#c9b89f" },
    "the-rider-residences": { band: "#eeede7", terraceGarden: !0 },
    "surf-house-at-the-surf-club": { band: "#eeede7", cornerRadius: 0.4 },
    "lilli-miami-edgewater": {
      band: "#eeede7",
      glass: "#7694a3",
      shape: "capsule",
      frame: "#c6b9a3",
    },
    "domus-brickell-park": { verticalFins: !0 },
    "619-brickell-by-nobu": {
      screen: "#76838a",
      glass: "#917869",
      band: "#e6d6bd",
      accent: "#bc8553",
      cornerRadius: 0.35,
    },
    "the-delmore-surfside": { band: "#eeede7", cornerRadius: 0.19 },
    "seventeen-gables": {
      verticalFins: !0,
      screen: "#bdab95",
      accent: "#ceb593",
    },
    "viceroy-brickell-residences": { glass: "#7694a3" },
    "jean-georges-miami-tropic-residences": {
      band: "#eeede7",
      verticalFins: !0,
      glass: "#7694a3",
      openCrown: !0,
      crownBeamM: 1.1,
      accent: "#efeee7",
    },
    "hq-residences-miami": { screen: "#76838a" },
    "banyan-tree-residences-west-palm-beach": {
      band: "#eeede7",
      screen: "#c9b89f",
      terraceGarden: !0,
    },
    "st-regis-residences-brickell": {
      verticalFins: !0,
      screen: "#bdab95",
      glass: "#577487",
    },
    "delano-residences-miami": {
      band: "#eeede7",
      cornerRadius: 0.19,
      glass: "#537183",
      accent: "#bad1d8",
    },
    "vista-harbor-residences-and-yacht-club": {
      band: "#eeeae1",
      screen: "#bdab95",
    },
    "natiivo-fort-lauderdale": { screen: "#76838a" },
    "millux-place-miami": {
      verticalFins: !0,
      widthM: 18,
      depthM: 32,
      towers: [
        { x: 0, y: 0, widthM: 18, depthM: 32, heightRatio: 1, rotation: 0 },
      ],
      glass: "#8a9094",
      frame: "#896141",
      accent: "#a57147",
      band: "#bc895e",
      balconyDepth: 1.6,
      greenEnd: !0,
    },
    "visions-at-brickell-station": {
      screen: "#62676d",
      glass: "#516775",
      grid: 4.8,
      slab: "#676967",
    },
    "four-seasons-private-residences-coconut-grove": { band: "#eeede7" },
    "ponce-park": { screen: "#c9b89f" },
    "9900-west": { band: "#eeede7", terraceGarden: !0 },
    "la-baia-bay-harbor": {
      band: "#eeede7",
      cornerRadius: 0.19,
      terraceGarden: !0,
    },
    "flow-house-miami": { verticalFins: !0 },
    "the-well-coconut-grove": {
      screen: "#bdab95",
      terraceGarden: !0,
      podiumShape: "ushape",
    },
    "shoma-bay": {
      frame: "#98785d",
      accent: "#a78662",
      slab: "#d4c3ad",
      verticalFins: !0,
    },
    "pagani-residences-miami": { screen: "#76838a" },
    "cipriani-residences-miami": { band: "#eeede7", cornerRadius: 0.19 },
    "the-lincoln-coconut-grove": { cornerRadius: 0.22 },
    "bay-harbor-towers": { band: "#eeeae1" },
    "ella-miami-beach": { band: "#eeeae1", screen: "#bdab95" },
    "aria-reserve-north-tower": {
      cornerRadius: 0.19,
      glass: "#698799",
      slab: "#d4e1e6",
    },
    "e11even-residences-beyond": {
      verticalFins: !0,
      screen: "#bdab95",
      glass: "#577487",
    },
    "alina-residences": {
      screen: "#c9b89f",
      terraceGarden: !0,
      floors: 9,
      glass: "#9dacae",
      band: "#e9e3d7",
      separate: !0,
    },
    "twenty-nine-indian-creek": { band: "#eeeae1", cornerRadius: 0.22 },
    "arte-surfside": { band: "#eeeae1" },
    "melia-residences-miami": { verticalFins: !0, grid: 5.5, slab: "#dfd4be" },
    "domus-brickell-center": { screen: "#76838a" },
    "alana-bay-harbor-islands": { band: "#eeede7", terraceGarden: !0 },
    "888-brickell-by-dolce-gabbana": {
      verticalFins: !0,
      slab: "#b7a78a",
      frame: "#4b4340",
      glass: "#414851",
      accent: "#d6af6c",
      screen: "#6c594a",
      goldCrown: !0,
    },
    "ora-by-casa-tua": {
      terraceGarden: !0,
      screen: "#728169",
      podiumShape: "rounded",
      cornerRadius: 0.17,
      greenBase: !0,
    },
    "the-standard-residences-midtown": {
      screen: "#c9b89f",
      terraceGarden: !0,
      glass: "#657682",
      accent: "#b56e40",
      grid: 6.5,
    },
    "cove-miami": { band: "#eeeae1", screen: "#bdab95" },
    "the-standard-residences-brickell": {
      screen: "#76838a",
      podiumShape: "rounded",
      cornerRadius: 0.28,
      glass: "#788188",
      waveBase: !0,
    },
    "twenty-sixth-and-2nd-wynwood": {
      screen: "#55493f",
      terraceGarden: !0,
      podiumFloors: 2,
    },
    "42-pine": { band: "#eeeae1", terraceGarden: !0 },
    "avenia-aventura-by-fendi-casa": {
      band: "#eeeae1",
      verticalFins: !0,
      cornerRadius: 0.22,
    },
    "bungalow-east-residences": {
      terraceGarden: !0,
      planWave: 0.05,
      planNotch: 0.12,
    },
    "ocean-terrace-residences": {
      band: "#eeeae1",
      terraceGarden: !0,
      cornerRadius: 0.22,
    },
    "season-one-brickell": { screen: "#c9b89f" },
    "the-st-regis-residences-sunny-isles": { band: "#eeede7" },
    "onda-residences": { cornerRadius: 0.19 },
    "icon-beach-residences": {
      band: "#eeede7",
      cornerRadius: 0.19,
      glass: "#7694a3",
    },
    "baccarat-residences-miami": {
      verticalFins: !0,
      terraceGarden: !0,
      glass: "#577487",
    },
    "botanic-residences": { terraceGarden: !0 },
    "indian-creek-residences-and-yacht-club": {
      band: "#eeeae1",
      cornerRadius: 0.22,
    },
    "smart-brickell-iii": { screen: "#c9b89f" },
    "duos-wynwood": { balconyDepth: 0.25, frame: "#3e5058" },
    "ocean-house-surfside": {
      band: "#eeede7",
      cornerRadius: 0.24,
      height: 52,
      frame: "#b89d79",
      slab: "#f1eadc",
      glass: "#7999a8",
      balconyDepth: 2.55,
      verticalFins: !0,
      mullionSpacing: 8.4,
      crownRatio: 0.016,
    },
    "legacy-at-miami-worldcenter": {
      screen: "#62676d",
      glass: "#577487",
      verticalFins: !0,
    },
    "nora-house": {
      screen: "#b2aa9c",
      terraceGarden: !0,
      grid: 7,
      balconyDepth: 1.7,
    },
    "edgeworth-west-palm-beach": { band: "#eeede7", poolDeck: "podium" },
    "bay-villas": { terraceGarden: !0 },
    "raleigh-at-rosewood-residences": { band: "#eeeae1", screen: "#bdab95" },
    "mandarin-oriental-residences-west-palm-beach": {
      terraceGarden: !0,
      planNotch: 0.28,
      balconyDepth: 2.1,
    },
    "la-mare-bay-harbor-islands": {
      band: "#eeeae1",
      screen: "#bdab95",
      cornerRadius: 0.22,
    },
    "citadel-headquarters-1201-brickell-bay": {
      verticalFins: !0,
      accent: "#a2b4c1",
      glass: "#7898a6",
    },
    "santander-tower-1401-brickell": { frame: "#c8cecf", glass: "#647f91" },
    "one-bayfront-plaza": { verticalFins: !0, mullionSpacing: 4.4 },
    "namdar-250-sw-7th-street": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 72,
      depthM: 33,
      towers: [
        { x: 0, y: 0, widthM: 72, depthM: 33, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 8,
      balconyDepth: 1.8,
    },
    "miami-starlite-128-sw-7th-street": {
      verticalFins: !0,
      roof: "flat",
      crownRatio: 0.028,
      widthM: 58,
      depthM: 24,
      towers: [
        { x: 0, y: 0, widthM: 58, depthM: 24, heightRatio: 1, rotation: 0 },
      ],
      glass: "#867b6d",
      accent: "#d0bc9b",
      screen: "#bdb7a2",
      podiumFloors: 7,
    },
    "2900-terrace": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.045,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 34,
      depthM: 26,
      towers: [
        { x: 0, y: 0, widthM: 34, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      screen: "#b48b71",
      canopy: !0,
    },
    "mohawk-at-wynwood": {
      poolDeck: "podium",
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
      terraceGarden: !0,
      podiumFloors: 3,
      frame: "#383c3e",
      slab: "#949493",
    },
    "forma-suites-200-ne-30th-street": {
      glass: "#698697",
      slab: "#e3e4df",
      widthM: 43,
      depthM: 31,
      towers: [
        { x: 0, y: 0, widthM: 43, depthM: 31, heightRatio: 1, rotation: 0 },
      ],
      screen: "#455463",
      podiumFloors: 5,
    },
    "1575-alton-road": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      widthM: 31,
      depthM: 26,
      towers: [
        { x: 0, y: 0, widthM: 31, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 6,
      accent: "#b29877",
    },
    "livwrk-wynwood": { terraceGarden: !0 },
    "1399-sw-1st-avenue-brickell": {
      glass: "#698697",
      slab: "#e3e4df",
      poolDeck: "podium",
      roof: "flat",
      crownRatio: 0.028,
      podiumFloors: 4,
    },
    "biscayne-18-melo": { podiumFloors: 8 },
    "arch-creek-2056-ne-140th-street": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      separate: !0,
      towers: [
        { x: -44, y: 0, widthM: 78, depthM: 25, heightRatio: 1, rotation: 0 },
        { x: 44, y: 0, widthM: 78, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
    },
    "flagler-house-west-palm-beach": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 37,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 37, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 2,
      accent: "#d3b584",
      balconyDepth: 2.5,
      canopy: !0,
    },
    "7737-ne-2nd-avenue": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
      slab: "#9e5e40",
      towers: [
        {
          x: -27,
          y: 0,
          widthM: 32,
          depthM: 23,
          heightRatio: 0.56,
          rotation: 0,
        },
        { x: 18, y: 0, widthM: 53, depthM: 24, heightRatio: 1, rotation: 0 },
      ],
    },
    "palm-beach-atlantic-university-residence-hall": {
      glass: "#8d9aa1",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 53,
      depthM: 18,
      towers: [
        { x: 0, y: 0, widthM: 53, depthM: 18, heightRatio: 1, rotation: 0 },
      ],
      accent: "#e0e1d9",
      balconyDepth: 0.25,
      podiumFloors: 2,
    },
    "8000-east-drive-north-bay-village": {
      cornerRadius: 0.34,
      band: "#e8e9e4",
    },
    "70-nw-36th-street": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      podiumFloors: 6,
      screen: "#676050",
      greenBase: !0,
    },
    "lofts-at-carver-theater": {
      roof: "flat",
      crownRatio: 0.028,
      widthM: 66,
      depthM: 23,
      towers: [
        { x: 0, y: 0, widthM: 66, depthM: 23, heightRatio: 1, rotation: 0 },
      ],
      shape: "lshape",
    },
    "75-broadway-brickell": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "sloped",
      crownRatio: 0.068,
      towers: [
        {
          x: -15,
          y: 0,
          widthM: 14,
          depthM: 23,
          heightRatio: 0.76,
          rotation: 0,
        },
        { x: 0, y: 0, widthM: 16, depthM: 25, heightRatio: 1, rotation: 0 },
        { x: 15, y: 0, widthM: 13, depthM: 22, heightRatio: 0.84, rotation: 0 },
      ],
      accent: "#c6ac83",
    },
    "7501-ne-2nd-avenue-little-river": {
      roof: "flat",
      crownRatio: 0.028,
      towers: [
        {
          x: -18,
          y: 0,
          widthM: 31,
          depthM: 22,
          heightRatio: 0.61,
          rotation: 0,
        },
        { x: 16, y: 0, widthM: 32, depthM: 22, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 4,
      balconyDepth: 2.15,
    },
    "rio-vista-apartments-413-nw-3rd-street": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "ushape",
      grid: 5.7,
      screen: "#9e6e56",
    },
    "gallery-at-little-havana": {
      roof: "flat",
      crownRatio: 0.028,
      widthM: 49,
      depthM: 28,
      towers: [
        { x: 0, y: 0, widthM: 49, depthM: 28, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 3,
      grid: 5.6,
      screen: "#817f7c",
      slab: "#efede6",
    },
    "3350-biscayne-boulevard": {
      glass: "#698697",
      slab: "#e3e4df",
      poolDeck: "podium",
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
    },
    "13400-sw-248th-street-homestead": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "lshape",
      grid: 7.5,
    },
    "the-huehub": {
      terraceGarden: !0,
      separate: !0,
      greenBase: !0,
      screen: "#b78965",
      towers: [
        { x: -81, y: -28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: -27, y: -28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: 27, y: -28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: 81, y: -28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: -55, y: 28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: 0, y: 28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: 55, y: 28, widthM: 44, depthM: 28, heightRatio: 1, rotation: 0 },
      ],
    },
    "2000-wynwood": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
      slab: "#5a5a55",
      frame: "#bd7943",
      podiumFloors: 3,
      balconyDepth: 0.45,
    },
    "the-aurelian-coral-gables": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      shape: "lshape",
      slab: "#e2d8c9",
      podiumFloors: 3,
    },
    "croissant-park-north-and-south": {
      poolDeck: "podium",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      separate: !0,
      towers: [
        { x: -34, y: -32, widthM: 51, depthM: 23, heightRatio: 1, rotation: 0 },
        { x: -34, y: 32, widthM: 51, depthM: 23, heightRatio: 1, rotation: 0 },
        { x: 34, y: -32, widthM: 51, depthM: 23, heightRatio: 1, rotation: 0 },
        { x: 34, y: 32, widthM: 51, depthM: 23, heightRatio: 1, rotation: 0 },
      ],
    },
    "astor-progreso-village": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      shape: "ushape",
      frame: "#50555a",
      glass: "#52616a",
    },
    "sixty-uptown-magic-city": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      terraceGarden: !0,
      widthM: 55,
      depthM: 27,
      towers: [
        { x: 0, y: 0, widthM: 55, depthM: 27, heightRatio: 1, rotation: 0 },
      ],
      grid: 6,
      form: "setbacks",
      topScale: 0.87,
      podiumFloors: 4,
    },
    "anatomia-allapattah": {
      verticalFins: !0,
      poolDeck: "podium",
      roof: "flat",
      crownRatio: 0.028,
      terraceGarden: !0,
      widthM: 34,
      depthM: 26,
      towers: [
        { x: 0, y: 0, widthM: 34, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 6,
      screen: "#988473",
      accent: "#d5bd9e",
    },
    "arthaus-fort-lauderdale": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#cea983",
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#563d30",
      accent: "#a96d4f",
      widthM: 44,
      depthM: 26,
      towers: [
        { x: 0, y: 0, widthM: 44, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 7,
      openCrown: !0,
    },
    "shelton-miami": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      widthM: 35,
      depthM: 24,
      towers: [
        { x: 0, y: 0, widthM: 35, depthM: 24, heightRatio: 1, rotation: 0 },
      ],
      accent: "#af865d",
      slab: "#f4eee1",
      balconyDepth: 2.55,
      canopy: !0,
    },
    "824-alton-road": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.36,
      widthM: 28,
      depthM: 20,
      towers: [
        { x: 0, y: 0, widthM: 28, depthM: 20, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 6,
      glass: "#687378",
      band: "#d2c1a4",
    },
    "1210-nw-2nd-avenue-overtown": { verticalFins: !0, accent: "#ab9984" },
    "opus-at-701-fort-lauderdale": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      widthM: 41,
      depthM: 27,
      towers: [
        { x: 0, y: 0, widthM: 41, depthM: 27, heightRatio: 1, rotation: 0 },
      ],
      form: "wave",
      waveAmplitude: 0.075,
      podiumFloors: 3,
      openCrown: !0,
    },
    "wyn-tower": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#7d7c7a",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 33,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 33, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 6,
      frame: "#34383e",
      accent: "#ad9274",
    },
    "the-waterway-riviera-beach": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      towers: [
        { x: -62, y: 0, widthM: 54, depthM: 30, heightRatio: 1, rotation: 0 },
        { x: 0, y: 0, widthM: 54, depthM: 30, heightRatio: 0.84, rotation: 0 },
        { x: 62, y: 0, widthM: 54, depthM: 30, heightRatio: 0.84, rotation: 0 },
      ],
      podiumFloors: 4,
    },
    "calle-8-brickell": { screen: "#b4aea1", glass: "#7792a5" },
    "namdar-towers-50-ne-3rd-street": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.39,
      balconyDepth: 0.42,
      podiumFloors: 6,
      screen: "#4f4a49",
    },
    "alton-biscayne": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "lshape",
      podiumFloors: 1,
      grid: 5,
    },
    "1725-kennedy-causeway-north-bay-village": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 63,
      depthM: 31,
      towers: [
        { x: 0, y: 0, widthM: 63, depthM: 31, heightRatio: 1, rotation: 0 },
      ],
      shape: "lshape",
      podiumFloors: 5,
    },
    "helm-design-district": { screen: "#564f48", band: "#d8d0bc" },
    "avalon-south-miami-ii": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "ushape",
      cornerRadius: 0.18,
      slab: "#d6dad8",
      balconyDepth: 2.45,
    },
    "11-north-andrews-avenue": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      widthM: 57,
      depthM: 29,
      towers: [
        { x: 0, y: 0, widthM: 57, depthM: 29, heightRatio: 1, rotation: 0 },
      ],
      accent: "#eeeadd",
      podiumFloors: 7,
      fullRibs: 5,
    },
    "nema-3180-biscayne-boulevard": { verticalFins: !0, accent: "#dfd6c1" },
    "3516-nw-7th-avenue-allapattah": {
      verticalFins: !0,
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
      podiumFloors: 3,
      slab: "#c1b8a2",
      balconyDepth: 0.62,
    },
    "nomi-7-90": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      towers: [
        { x: -18, y: 0, widthM: 33, depthM: 23, heightRatio: 1, rotation: 0 },
        { x: 19, y: 5, widthM: 31, depthM: 24, heightRatio: 0.8, rotation: 0 },
      ],
      podiumFloors: 4,
    },
    "32-hundred-coral-springs": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e0e0db",
      poolDeck: "podium",
      roof: "flat",
      crownRatio: 0.028,
      terraceGarden: !0,
      frame: "#f0ede7",
      podiumFloors: 3,
    },
    "hamilton-house-edgewater": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 47,
      depthM: 26,
      towers: [
        { x: 0, y: 0, widthM: 47, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 4,
    },
    "635-s-dixie-highway-west-palm-beach": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
    },
    "170-ne-2nd-street-boca-raton": {
      roof: "flat",
      crownRatio: 0.028,
      towers: [
        { x: -22, y: 0, widthM: 34, depthM: 22, heightRatio: 1, rotation: 0 },
        { x: 22, y: 0, widthM: 34, depthM: 22, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 2,
      separate: !1,
    },
    "1826-collins-avenue": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      widthM: 28,
      depthM: 19,
      towers: [
        { x: 0, y: 0, widthM: 28, depthM: 19, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 2,
      balconyDepth: 2.5,
      canopy: !0,
    },
    "soleste-palm-station-two": {
      verticalFins: !0,
      roof: "flat",
      crownRatio: 0.028,
      widthM: 69,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 69, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      form: "setbacks",
      topScale: 0.76,
      podiumFloors: 4,
    },
    "nexo-residences": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 71,
      depthM: 23,
      towers: [
        { x: 0, y: 0, widthM: 71, depthM: 23, heightRatio: 1, rotation: 0 },
      ],
      slab: "#f1eee3",
      balconyDepth: 2.1,
    },
    "120-s-dixie-highway-west-palm-beach": {
      verticalFins: !0,
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
      widthM: 39,
      depthM: 26,
      towers: [
        { x: 0, y: 0, widthM: 39, depthM: 26, heightRatio: 1, rotation: 0 },
      ],
      slab: "#a36e51",
      frame: "#543c34",
      balconyDepth: 0.4,
      podiumFloors: 4,
    },
    "lev-2520-ne-191st-street": {
      verticalFins: !0,
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      screen: "#976449",
      accent: "#a96d4f",
      widthM: 28,
      depthM: 24,
      towers: [
        { x: 0, y: 0, widthM: 28, depthM: 24, heightRatio: 1, rotation: 0 },
      ],
      slab: "#785339",
      glass: "#4b5255",
      balconyDepth: 2,
    },
    "the-pattah": {
      glass: "#556a79",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 46,
      depthM: 22,
      towers: [
        { x: 0, y: 0, widthM: 46, depthM: 22, heightRatio: 1, rotation: 0 },
      ],
      form: "setbacks",
      topScale: 0.86,
      grid: 5,
    },
    "alida-residences-west-palm-beach": {
      glass: "#698697",
      slab: "#e3e4df",
      poolDeck: "roof",
      roof: "flat",
      crownRatio: 0.028,
      podiumFloors: 6,
      cornerRadius: 0.24,
    },
    "gwen-cherry-residences": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      terraceGarden: !0,
      separate: !0,
      towers: [
        { x: -29, y: 0, widthM: 49, depthM: 21, heightRatio: 1, rotation: 0 },
        {
          x: 28,
          y: 0,
          widthM: 46,
          depthM: 20,
          heightRatio: 0.90909,
          rotation: 0,
        },
      ],
    },
    "grand-hyatt-miami-beach": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 105,
      depthM: 64,
      towers: [
        { x: 0, y: 0, widthM: 105, depthM: 64, heightRatio: 1, rotation: 0 },
      ],
      shape: "ushape",
      balconyDepth: 0.35,
      podiumFloors: 4,
    },
    "gateway-2-ojus": { roof: "flat", crownRatio: 0.028 },
    "66-sw-6th-street-brickell": { glass: "#698697", slab: "#e3e4df" },
    "terrasse-fort-lauderdale": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      towers: [
        { x: -51, y: 0, widthM: 43, depthM: 25, heightRatio: 1, rotation: 0 },
        {
          x: 0,
          y: 0,
          widthM: 43,
          depthM: 25,
          heightRatio: 0.52778,
          rotation: 0,
        },
        { x: 51, y: 0, widthM: 43, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 5,
    },
    "3333-biscayne-boulevard": {
      glass: "#698697",
      slab: "#e3e4df",
      poolDeck: "podium",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      terraceGarden: !0,
      skyBands: [0.31, 0.69],
      bandColor: "#425865",
      planNotch: 0.075,
    },
    "residences-at-464-fern-street": {
      verticalFins: !0,
      glass: "#657a83",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 47,
      depthM: 29,
      towers: [
        { x: 0, y: 0, widthM: 47, depthM: 29, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 5,
    },
    "7915-east-drive-north-bay-village": { roof: "flat", crownRatio: 0.028 },
    "7410-collins-avenue": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 6.5,
      widthM: 52,
      depthM: 23,
      towers: [
        { x: 0, y: 0, widthM: 52, depthM: 23, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 2,
      screen: "#705747",
      frame: "#464442",
    },
    "534-datura-street": { roof: "flat", crownRatio: 0.028 },
    "aurevia-north-miami": {
      verticalFins: !0,
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 43,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 43, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 2,
      slab: "#baa087",
      glass: "#67645d",
      accent: "#e1ddd2",
    },
    "bancroft-1501-collins-avenue": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.33,
      terraceGarden: !0,
      widthM: 43,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 43, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 3,
    },
    "1836-biscayne-boulevard": { screen: "#c8c6c0", frame: "#454950" },
    "magic-city-275-ne-60th-street": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      towers: [
        { x: -28, y: 0, widthM: 43, depthM: 24, heightRatio: 1, rotation: 0 },
        { x: 28, y: 0, widthM: 43, depthM: 24, heightRatio: 0.8, rotation: 0 },
      ],
      podiumFloors: 6,
      grid: 11,
    },
    "109-ne-2nd-street-fort-lauderdale": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
    },
    "1680-alton-road": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
    },
    "150-sw-7th-street": {
      glass: "#698697",
      slab: "#e3e4df",
      poolDeck: "roof",
      roof: "flat",
      crownRatio: 0.028,
      podiumFloors: 6,
    },
    "125-n-birch-road-fort-lauderdale": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      widthM: 35,
      depthM: 21,
      towers: [
        { x: 0, y: 0, widthM: 35, depthM: 21, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 2,
      slab: "#e3d3c0",
    },
    "1008-east-ponce-coral-gables": {
      roof: "hipped",
      crownRatio: 0.07,
      grid: 6.5,
      slab: "#d8c8b0",
      shape: "lshape",
    },
    "namdar-101": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      terraceGarden: !0,
      towers: [
        { x: -25, y: 0, widthM: 40, depthM: 28, heightRatio: 1, rotation: 0 },
        { x: 25, y: 0, widthM: 40, depthM: 28, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 7,
      separate: !1,
    },
    "720-ne-27th-street-edgewater": { screen: "#bec2bd" },
    "283-catalonia-avenue-coral-gables": { screen: "#807365", band: "#ede9df" },
    "215-5th-street-west-palm-beach": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 34,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 34, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 1,
    },
    "1775-biscayne": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      widthM: 52,
      depthM: 25,
      towers: [
        { x: 0, y: 0, widthM: 52, depthM: 25, heightRatio: 1, rotation: 0 },
      ],
      podiumFloors: 6,
      podiumShape: "rounded",
      cornerRadius: 0.18,
    },
    "spoke-aventura": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      poolDeck: "podium",
    },
    "12350-biscayne-boulevard": {
      roof: "flat",
      crownRatio: 0.028,
      shape: "ushape",
    },
    "20-west-las-olas-boulevard": {
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
    },
    "246-ne-26th-terrace": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "601-ne-1st-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "650-ne-2nd-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "230-sw-3rd-st": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "unidos-1445-north-miami-avenue": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      grid: 7,
      shape: "lshape",
      frame: "#4d5056",
    },
    "soleste-on-the-bay-16375-biscayne-boulevard": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      shape: "rounded",
      cornerRadius: 0.18,
      podiumFloors: 6,
      screen: "#93928f",
      balconyDepth: 2.25,
    },
    "3055-ne-4th-avenue": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 7,
      frame: "#875643",
      slab: "#cfb69d",
    },
    "1428-nw-14th-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "10710-sw-5th-st": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "5225-nw-85th-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "16300-ne-19th-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "1810-ne-146th-st": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "tower-91-91-ne-36th-street": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      greenBase: !0,
    },
    "1251-sw-7th-st": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "800-nw-15th-st": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "850-nw-13th-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "2901-nw-2nd-ave": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "hotel-at-6747-collins-avenue": { roof: "flat", crownRatio: 0.028 },
    "3180-nw-79th-st": {
      roof: "flat",
      crownRatio: 0.018,
      planting: !1,
      entry: !1,
      glass: "#899ca3",
      slab: "#d4d9d7",
      screen: "#a8b0ad",
    },
    "urbania-nomi-6-ave-12830-ne-6th-avenue": {
      verticalFins: !0,
      glass: "#698697",
      slab: "#e3e4df",
      roof: "flat",
      crownRatio: 0.028,
      grid: 8,
      accent: "#797e79",
      screen: "#857264",
    },
    "dolphin-square-1556-nw-110th-avenue": {
      roof: "flat",
      crownRatio: 0.028,
      grid: 7,
      slab: "#efeeeb",
      podiumFloors: 1,
    },
    "edge-at-somi-6075-sunset-drive": {
      roof: "flat",
      crownRatio: 0.028,
      slab: "#e4e1de",
      frame: "#777570",
    },
  };
  function U0(i) {
    return i; // GPT's per-tower overrides are already merged into public/tower-models.json
    let t = Lb[i.slug];
    if (!t) return i;
    let e = { ...i, ...t };
    if (i.filed)
      for (let n of [
        "widthM",
        "depthM",
        "podiumX",
        "podiumY",
        "podiumWidthM",
        "podiumDepthM",
        "podiumH",
        "towers",
      ])
        i[n] !== void 0 && (e[n] = i[n]);
    return e;
  }
  function ff(i, t, e = 2) {
    let n = t && t.length,
      s = n ? t[0] * e : i.length,
      r = F0(i, 0, s, e, !0),
      o = [];
    if (!r || r.next === r.prev) return o;
    let a, c, l;
    if ((n && (r = Bb(i, t, r, e)), i.length > 80 * e)) {
      (a = i[0]), (c = i[1]);
      let h = a,
        d = c;
      for (let f = e; f < s; f += e) {
        let u = i[f],
          p = i[f + 1];
        u < a && (a = u), p < c && (c = p), u > h && (h = u), p > d && (d = p);
      }
      (l = Math.max(h - a, d - c)), (l = l !== 0 ? 32767 / l : 0);
    }
    return sa(r, o, e, a, c, l, 0), o;
  }
  function F0(i, t, e, n, s) {
    let r;
    if (s === Kb(i, t, e, n) > 0)
      for (let o = t; o < e; o += n) r = N0((o / n) | 0, i[o], i[o + 1], r);
    else
      for (let o = e - n; o >= t; o -= n)
        r = N0((o / n) | 0, i[o], i[o + 1], r);
    return r && Ur(r, r.next) && (oa(r), (r = r.next)), r;
  }
  function Bs(i, t) {
    if (!i) return i;
    t || (t = i);
    let e = i,
      n;
    do
      if (
        ((n = !1), !e.steiner && (Ur(e, e.next) || _e(e.prev, e, e.next) === 0))
      ) {
        if ((oa(e), (e = t = e.prev), e === e.next)) break;
        n = !0;
      } else e = e.next;
    while (n || e !== t);
    return t;
  }
  function sa(i, t, e, n, s, r, o) {
    if (!i) return;
    !o && r && Gb(i, n, s, r);
    let a = i;
    for (; i.prev !== i.next; ) {
      let c = i.prev,
        l = i.next;
      if (r ? Nb(i, n, s, r) : Ub(i)) {
        t.push(c.i, i.i, l.i), oa(i), (i = l.next), (a = l.next);
        continue;
      }
      if (((i = l), i === a)) {
        o
          ? o === 1
            ? ((i = Fb(Bs(i), t)), sa(i, t, e, n, s, r, 2))
            : o === 2 && Ob(i, t, e, n, s, r)
          : sa(Bs(i), t, e, n, s, r, 1);
        break;
      }
    }
  }
  function Ub(i) {
    let t = i.prev,
      e = i,
      n = i.next;
    if (_e(t, e, n) >= 0) return !1;
    let s = t.x,
      r = e.x,
      o = n.x,
      a = t.y,
      c = e.y,
      l = n.y,
      h = Math.min(s, r, o),
      d = Math.min(a, c, l),
      f = Math.max(s, r, o),
      u = Math.max(a, c, l),
      p = n.next;
    for (; p !== t; ) {
      if (
        p.x >= h &&
        p.x <= f &&
        p.y >= d &&
        p.y <= u &&
        ia(s, a, r, c, o, l, p.x, p.y) &&
        _e(p.prev, p, p.next) >= 0
      )
        return !1;
      p = p.next;
    }
    return !0;
  }
  function Nb(i, t, e, n) {
    let s = i.prev,
      r = i,
      o = i.next;
    if (_e(s, r, o) >= 0) return !1;
    let a = s.x,
      c = r.x,
      l = o.x,
      h = s.y,
      d = r.y,
      f = o.y,
      u = Math.min(a, c, l),
      p = Math.min(h, d, f),
      x = Math.max(a, c, l),
      m = Math.max(h, d, f),
      g = uf(u, p, t, e, n),
      v = uf(x, m, t, e, n),
      _ = i.prevZ,
      y = i.nextZ;
    for (; _ && _.z >= g && y && y.z <= v; ) {
      if (
        (_.x >= u &&
          _.x <= x &&
          _.y >= p &&
          _.y <= m &&
          _ !== s &&
          _ !== o &&
          ia(a, h, c, d, l, f, _.x, _.y) &&
          _e(_.prev, _, _.next) >= 0) ||
        ((_ = _.prevZ),
        y.x >= u &&
          y.x <= x &&
          y.y >= p &&
          y.y <= m &&
          y !== s &&
          y !== o &&
          ia(a, h, c, d, l, f, y.x, y.y) &&
          _e(y.prev, y, y.next) >= 0)
      )
        return !1;
      y = y.nextZ;
    }
    for (; _ && _.z >= g; ) {
      if (
        _.x >= u &&
        _.x <= x &&
        _.y >= p &&
        _.y <= m &&
        _ !== s &&
        _ !== o &&
        ia(a, h, c, d, l, f, _.x, _.y) &&
        _e(_.prev, _, _.next) >= 0
      )
        return !1;
      _ = _.prevZ;
    }
    for (; y && y.z <= v; ) {
      if (
        y.x >= u &&
        y.x <= x &&
        y.y >= p &&
        y.y <= m &&
        y !== s &&
        y !== o &&
        ia(a, h, c, d, l, f, y.x, y.y) &&
        _e(y.prev, y, y.next) >= 0
      )
        return !1;
      y = y.nextZ;
    }
    return !0;
  }
  function Fb(i, t) {
    let e = i;
    do {
      let n = e.prev,
        s = e.next.next;
      !Ur(n, s) &&
        B0(n, e, e.next, s) &&
        ra(n, s) &&
        ra(s, n) &&
        (t.push(n.i, e.i, s.i), oa(e), oa(e.next), (e = i = s)),
        (e = e.next);
    } while (e !== i);
    return Bs(e);
  }
  function Ob(i, t, e, n, s, r) {
    let o = i;
    do {
      let a = o.next.next;
      for (; a !== o.prev; ) {
        if (o.i !== a.i && qb(o, a)) {
          let c = z0(o, a);
          (o = Bs(o, o.next)),
            (c = Bs(c, c.next)),
            sa(o, t, e, n, s, r, 0),
            sa(c, t, e, n, s, r, 0);
          return;
        }
        a = a.next;
      }
      o = o.next;
    } while (o !== i);
  }
  function Bb(i, t, e, n) {
    let s = [];
    for (let r = 0, o = t.length; r < o; r++) {
      let a = t[r] * n,
        c = r < o - 1 ? t[r + 1] * n : i.length,
        l = F0(i, a, c, n, !1);
      l === l.next && (l.steiner = !0), s.push(Xb(l));
    }
    s.sort(zb);
    for (let r = 0; r < s.length; r++) e = kb(s[r], e);
    return e;
  }
  function zb(i, t) {
    let e = i.x - t.x;
    if (e === 0 && ((e = i.y - t.y), e === 0)) {
      let n = (i.next.y - i.y) / (i.next.x - i.x),
        s = (t.next.y - t.y) / (t.next.x - t.x);
      e = n - s;
    }
    return e;
  }
  function kb(i, t) {
    let e = Hb(i, t);
    if (!e) return t;
    let n = z0(e, i);
    return Bs(n, n.next), Bs(e, e.next);
  }
  function Hb(i, t) {
    let e = t,
      n = i.x,
      s = i.y,
      r = -1 / 0,
      o;
    if (Ur(i, e)) return e;
    do {
      if (Ur(i, e.next)) return e.next;
      if (s <= e.y && s >= e.next.y && e.next.y !== e.y) {
        let d = e.x + ((s - e.y) * (e.next.x - e.x)) / (e.next.y - e.y);
        if (
          d <= n &&
          d > r &&
          ((r = d), (o = e.x < e.next.x ? e : e.next), d === n)
        )
          return o;
      }
      e = e.next;
    } while (e !== t);
    if (!o) return null;
    let a = o,
      c = o.x,
      l = o.y,
      h = 1 / 0;
    e = o;
    do {
      if (
        n >= e.x &&
        e.x >= c &&
        n !== e.x &&
        O0(s < l ? n : r, s, c, l, s < l ? r : n, s, e.x, e.y)
      ) {
        let d = Math.abs(s - e.y) / (n - e.x);
        ra(e, i) &&
          (d < h || (d === h && (e.x > o.x || (e.x === o.x && Vb(o, e))))) &&
          ((o = e), (h = d));
      }
      e = e.next;
    } while (e !== a);
    return o;
  }
  function Vb(i, t) {
    return _e(i.prev, i, t.prev) < 0 && _e(t.next, i, i.next) < 0;
  }
  function Gb(i, t, e, n) {
    let s = i;
    do
      s.z === 0 && (s.z = uf(s.x, s.y, t, e, n)),
        (s.prevZ = s.prev),
        (s.nextZ = s.next),
        (s = s.next);
    while (s !== i);
    (s.prevZ.nextZ = null), (s.prevZ = null), Wb(s);
  }
  function Wb(i) {
    let t,
      e = 1;
    do {
      let n = i,
        s;
      i = null;
      let r = null;
      for (t = 0; n; ) {
        t++;
        let o = n,
          a = 0;
        for (let l = 0; l < e && (a++, (o = o.nextZ), !!o); l++);
        let c = e;
        for (; a > 0 || (c > 0 && o); )
          a !== 0 && (c === 0 || !o || n.z <= o.z)
            ? ((s = n), (n = n.nextZ), a--)
            : ((s = o), (o = o.nextZ), c--),
            r ? (r.nextZ = s) : (i = s),
            (s.prevZ = r),
            (r = s);
        n = o;
      }
      (r.nextZ = null), (e *= 2);
    } while (t > 1);
    return i;
  }
  function uf(i, t, e, n, s) {
    return (
      (i = ((i - e) * s) | 0),
      (t = ((t - n) * s) | 0),
      (i = (i | (i << 8)) & 16711935),
      (i = (i | (i << 4)) & 252645135),
      (i = (i | (i << 2)) & 858993459),
      (i = (i | (i << 1)) & 1431655765),
      (t = (t | (t << 8)) & 16711935),
      (t = (t | (t << 4)) & 252645135),
      (t = (t | (t << 2)) & 858993459),
      (t = (t | (t << 1)) & 1431655765),
      i | (t << 1)
    );
  }
  function Xb(i) {
    let t = i,
      e = i;
    do (t.x < e.x || (t.x === e.x && t.y < e.y)) && (e = t), (t = t.next);
    while (t !== i);
    return e;
  }
  function O0(i, t, e, n, s, r, o, a) {
    return (
      (s - o) * (t - a) >= (i - o) * (r - a) &&
      (i - o) * (n - a) >= (e - o) * (t - a) &&
      (e - o) * (r - a) >= (s - o) * (n - a)
    );
  }
  function ia(i, t, e, n, s, r, o, a) {
    return !(i === o && t === a) && O0(i, t, e, n, s, r, o, a);
  }
  function qb(i, t) {
    return (
      i.next.i !== t.i &&
      i.prev.i !== t.i &&
      !Yb(i, t) &&
      ((ra(i, t) &&
        ra(t, i) &&
        Zb(i, t) &&
        (_e(i.prev, i, t.prev) || _e(i, t.prev, t))) ||
        (Ur(i, t) && _e(i.prev, i, i.next) > 0 && _e(t.prev, t, t.next) > 0))
    );
  }
  function _e(i, t, e) {
    return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
  }
  function Ur(i, t) {
    return i.x === t.x && i.y === t.y;
  }
  function B0(i, t, e, n) {
    let s = fh(_e(i, t, e)),
      r = fh(_e(i, t, n)),
      o = fh(_e(e, n, i)),
      a = fh(_e(e, n, t));
    return !!(
      (s !== r && o !== a) ||
      (s === 0 && dh(i, e, t)) ||
      (r === 0 && dh(i, n, t)) ||
      (o === 0 && dh(e, i, n)) ||
      (a === 0 && dh(e, t, n))
    );
  }
  function dh(i, t, e) {
    return (
      t.x <= Math.max(i.x, e.x) &&
      t.x >= Math.min(i.x, e.x) &&
      t.y <= Math.max(i.y, e.y) &&
      t.y >= Math.min(i.y, e.y)
    );
  }
  function fh(i) {
    return i > 0 ? 1 : i < 0 ? -1 : 0;
  }
  function Yb(i, t) {
    let e = i;
    do {
      if (
        e.i !== i.i &&
        e.next.i !== i.i &&
        e.i !== t.i &&
        e.next.i !== t.i &&
        B0(e, e.next, i, t)
      )
        return !0;
      e = e.next;
    } while (e !== i);
    return !1;
  }
  function ra(i, t) {
    return _e(i.prev, i, i.next) < 0
      ? _e(i, t, i.next) >= 0 && _e(i, i.prev, t) >= 0
      : _e(i, t, i.prev) < 0 || _e(i, i.next, t) < 0;
  }
  function Zb(i, t) {
    let e = i,
      n = !1,
      s = (i.x + t.x) / 2,
      r = (i.y + t.y) / 2;
    do
      e.y > r != e.next.y > r &&
        e.next.y !== e.y &&
        s < ((e.next.x - e.x) * (r - e.y)) / (e.next.y - e.y) + e.x &&
        (n = !n),
        (e = e.next);
    while (e !== i);
    return n;
  }
  function z0(i, t) {
    let e = df(i.i, i.x, i.y),
      n = df(t.i, t.x, t.y),
      s = i.next,
      r = t.prev;
    return (
      (i.next = t),
      (t.prev = i),
      (e.next = s),
      (s.prev = e),
      (n.next = e),
      (e.prev = n),
      (r.next = n),
      (n.prev = r),
      n
    );
  }
  function N0(i, t, e, n) {
    let s = df(i, t, e);
    return (
      n
        ? ((s.next = n.next), (s.prev = n), (n.next.prev = s), (n.next = s))
        : ((s.prev = s), (s.next = s)),
      s
    );
  }
  function oa(i) {
    (i.next.prev = i.prev),
      (i.prev.next = i.next),
      i.prevZ && (i.prevZ.nextZ = i.nextZ),
      i.nextZ && (i.nextZ.prevZ = i.prevZ);
  }
  function df(i, t, e) {
    return {
      i,
      x: t,
      y: e,
      prev: null,
      next: null,
      z: 0,
      prevZ: null,
      nextZ: null,
      steiner: !1,
    };
  }
  function Kb(i, t, e, n) {
    let s = 0;
    for (let r = t, o = e - n; r < e; r += n)
      (s += (i[o] - i[r]) * (i[r + 1] + i[o + 1])), (o = r);
    return s;
  }
  var me = Math.PI,
    Nr = me * 2,
    tn = (i, t, e) => Math.max(t, Math.min(e, i)),
    pe = (i, t, e) => i + (t - i) * e,
    Ot = (i) => (
      (i = (i || "#b9c4c8").replace("#", "")),
      i.length === 3 && (i = [...i].map((t) => t + t).join("")),
      [0, 2, 4].map((t) => parseInt(i.slice(t, t + 2), 16) / 255)
    ),
    fe = (i, t) => i.map((e) => tn(e * t, 0, 1)),
    V0 = (i) => {
      let t = 2166136261;
      for (let e of String(i)) t = Math.imul(t ^ e.charCodeAt(0), 16777619);
      return t >>> 0;
    },
    ca = (i) => (
      (i = Math.imul(i ^ (i >>> 16), 73244475)),
      (i = Math.imul(i ^ (i >>> 16), 73244475)),
      ((i ^ (i >>> 16)) >>> 0) / 4294967295
    ),
    pf = (i, t) => [
      i[1] * t[2] - i[2] * t[1],
      i[2] * t[0] - i[0] * t[2],
      i[0] * t[1] - i[1] * t[0],
    ],
    mf = (i, t) => i.map((e, n) => e - t[n]);
  function Fr(i, t, e, n = 0.13, s = 1) {
    let r = [],
      o = s > 1 ? 20 : 10;
    if (i === "ellipse" || i === "lens")
      for (let a = 0; a < o; a++) {
        let c = (Nr * a) / o;
        r.push([
          (Math.cos(c) * t) / 2,
          ((Math.sin(c) * e) / 2) *
            (i === "lens" ? 0.72 + 0.28 * Math.abs(Math.sin(c)) : 1),
        ]);
      }
    else if (i === "triangle") {
      let a = [
        [0, e * 0.58],
        [-t / 2, -e * 0.42],
        [t / 2, -e * 0.42],
      ];
      for (let c = 0; c < 3; c++) {
        let l = a[(c + 2) % 3],
          h = a[c],
          d = a[(c + 1) % 3];
        for (let f = 0; f <= 5; f++) {
          let u = f / 5,
            p = tn(n, 0.06, 0.24),
            x = [pe(h[0], l[0], p), pe(h[1], l[1], p)],
            m = [pe(h[0], d[0], p), pe(h[1], d[1], p)];
          r.push([
            pe(pe(x[0], h[0], u), pe(h[0], m[0], u), u),
            pe(pe(x[1], h[1], u), pe(h[1], m[1], u), u),
          ]);
        }
      }
    } else if (i === "lshape")
      r = [
        [-t / 2, -e / 2],
        [t / 2, -e / 2],
        [t / 2, -e * 0.14],
        [-t * 0.12, -e * 0.14],
        [-t * 0.12, e / 2],
        [-t / 2, e / 2],
      ];
    else if (i === "ushape")
      r = [
        [-t / 2, -e / 2],
        [t / 2, -e / 2],
        [t / 2, e / 2],
        [t * 0.22, e / 2],
        [t * 0.22, -e * 0.12],
        [-t * 0.22, -e * 0.12],
        [-t * 0.22, e / 2],
        [-t / 2, e / 2],
      ];
    else if (i === "rect")
      r = [
        [-t / 2, -e / 2],
        [t / 2, -e / 2],
        [t / 2, e / 2],
        [-t / 2, e / 2],
      ];
    else {
      let a =
          i === "capsule"
            ? Math.min(t, e) / 2
            : Math.min(t, e) * tn(n, 0, 0.48),
        c = s > 1 ? 3 : 1,
        l = [
          [t / 2 - a, e / 2 - a],
          [-t / 2 + a, e / 2 - a],
          [-t / 2 + a, -e / 2 + a],
          [t / 2 - a, -e / 2 + a],
        ];
      for (let h = 0; h < 4; h++)
        for (let d = 0; d <= c; d++) {
          let f = ((h + d / c) * me) / 2;
          r.push([l[h][0] + a * Math.cos(f), l[h][1] + a * Math.sin(f)]);
        }
    }
    return r;
  }
  function Jb(i, t = 5) {
    let e = [];
    for (let n = 0; n < i.length; n++) {
      let s = i[n],
        r = i[(n + 1) % i.length],
        o = Math.hypot(r[0] - s[0], r[1] - s[1]),
        a = Math.max(1, Math.ceil(o / t));
      for (let c = 0; c < a; c++)
        e.push([pe(s[0], r[0], c / a), pe(s[1], r[1], c / a)]);
    }
    return e;
  }
  function Te(
    i,
    t,
    e,
    n,
    { x: s = 0, y: r = 0, rotation: o = 0, detail: a = 1 } = {},
  ) {
    let c = Math.cos(o),
      l = Math.sin(o),
      h = i.widthM || e,
      d = i.depthM || n,
      f = Fr(i.shape, h, d, i.cornerRadius, a);
    return (
      i.planWave ||
      i.form === "wave" ||
      i.sawtooth ||
      i.planNotch ||
      i.curve ||
      i.chevron ||
      i.diagrid
        ? Jb(f, a > 1 ? 6 : 12)
        : f
    ).map(([u, p]) => {
      let x = (u * e) / h,
        m = (p * n) / d;
      return (
        i.planNotch &&
          (m *= 1 - i.planNotch * Math.exp(-Math.pow(x / (e * 0.19), 2))),
        i.curve && (m += Math.pow(x / e, 2) * i.curve * 4),
        i.chevron && (m += Math.abs(x / e) * n * 0.32),
        i.planWave && (m += Math.sin((x / e) * me * 3) * n * i.planWave),
        [x * c - m * l + s, x * l + m * c + r, t]
      );
    });
  }
  var ph = class {
    constructor(t) {
      (this.groups = {}), (this.profile = t), (this.proxy = []);
    }
    tri(t, e, n, s, r) {
      let o = pf(mf(n, e), mf(s, e)),
        a = Math.hypot(...o);
      if (a < 1e-7) return;
      let c =
        this.groups[t] ||
        (this.groups[t] = { positions: [], normals: [], colors: [] });
      for (let l of [e, n, s])
        c.positions.push(...l),
          c.normals.push(...o.map((h) => h / a)),
          c.colors.push(...r);
    }
    quad(t, e, n, s, r, o) {
      this.tri(t, e, n, s, o), this.tri(t, e, s, r, o);
    }
    cap(t, e, n, s = !1) {
      let r = e.flatMap((a) => a.slice(0, 2)),
        o = ff(r);
      for (let a = 0; a < o.length; a += 3) {
        let c = [e[o[a]], e[o[a + 1]], e[o[a + 2]]];
        s && c.reverse(), this.tri(t, ...c, n);
      }
    }
    loft(t, e, n, s, r = !0, o = 0) {
      if (e.length !== n.length) throw Error("Ring vertex count mismatch");
      for (let a = 0; a < e.length; a++) {
        let c = (a + 1) % e.length;
        this.quad(
          t,
          e[a],
          e[c],
          n[c],
          n[a],
          o ? fe(s, 1 + (ca(a * 1237 + o) - 0.5) * 0.16) : s,
        );
      }
      r && (this.cap(t, e, s, !0), this.cap(t, n, s));
    }
    prism(t, e, n, s, r) {
      this.loft(
        t,
        e.map((o) => [...o.slice(0, 2), n]),
        e.map((o) => [...o.slice(0, 2), s]),
        r,
      );
    }
    box(t, e, n, s, r, o, a, c, l = 0) {
      let h = Fr("rect", r, o).map(([d, f]) => [
        d * Math.cos(l) - f * Math.sin(l) + e,
        d * Math.sin(l) + f * Math.cos(l) + n,
      ]);
      this.prism(t, h, s, s + a, c);
    }
    beam(t, e, n, s, r) {
      let o = mf(n, e),
        a = Math.hypot(...o);
      if (a < 0.001) return;
      let c = pf(o, Math.abs(o[2]) / a < 0.95 ? [0, 0, 1] : [0, 1, 0]);
      c = c.map((u) => ((u / Math.hypot(...c)) * s) / 2);
      let l = pf(o, c);
      l = l.map((u) => ((u / Math.hypot(...l)) * s) / 2);
      let h = [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ].map(([u, p]) => c.map((x, m) => x * u + l[m] * p)),
        d = h.map((u) => e.map((p, x) => p + u[x])),
        f = h.map((u) => n.map((p, x) => p + u[x]));
      for (let u = 0; u < 4; u++) {
        let p = (u + 1) % 4;
        this.quad(t, d[u], d[p], f[p], f[u], r);
      }
      this.cap(t, d, r, !0), this.cap(t, f, r);
    }
    shaded(t, e, n, s, r, o, a) {
      let c = this.groups[t],
        l = c?.colors.length || 0;
      this.quad(t, e, n, s, r, o);
      let h = this.groups[t]?.colors;
      if (h?.length === l + 18)
        for (let d of [2, 4, 5])
          for (let f = 0; f < 3; f++) h[l + 3 * d + f] = a[f];
    }
    proxyPart(t, e, n, s) {
      this.proxy.push({
        ring: t.map((r) => r.slice(0, 2)),
        base: e,
        height: n,
        color: s,
      });
    }
  };
  function aa(i, t, e, n) {
    let s = 1,
      r = 1,
      o = 0,
      a = 0,
      c = 0,
      l = i.form,
      h = i.taperStart ?? 0.1,
      d = tn((t - h) / (1 - h), 0, 1),
      f = i.topScale ?? 0.8;
    if (
      (l === "taper" && (s = r = pe(1, f, d)),
      l === "flare" &&
        ((s = pe(1, i.topScale > 1 ? i.topScale : 1.2, Math.sin((d * me) / 2))),
        (r = pe(1, 1.05, d))),
      l === "wave" && ((s = 1), (r = 1)),
      l === "twist" &&
        (c =
          (((i.twistDegrees || 18) * me) / 180) *
          (i.slug === "619-brickell-by-nobu"
            ? Math.min(4, Math.floor(t * 5)) / 4
            : t)),
      l === "setbacks")
    ) {
      let u = t > 0.9 ? 3 : t > 0.72 ? 2 : t > 0.43 ? 1 : 0;
      (s = 1 - (u * (1 - f)) / 3),
        (r = 1 - (u * (1 - f) * 0.7) / 3),
        (a = u * n * 0.018);
    }
    if (l === "terraced") {
      let u = Math.floor(t * Math.min(7, i.floors || 7)),
        p = u / Math.min(7, i.floors || 7);
      (r = 1 - p * 0.48), (s = 1 - p * 0.17), (a = -n * p * 0.24);
    }
    if (
      (l === "sail" &&
        ((s = 0.82 + 0.33 * Math.sin(t * me * 0.8)),
        (r = 0.88 + 0.16 * Math.sin(t * me * 0.72)),
        (o = e * 0.1 * t * t)),
      i.slug === "una-residences" &&
        ((s = 0.85 + 0.27 * Math.sin(t * me * 0.63)),
        (r = 0.9 + 0.1 * t),
        (o = e * 0.06 * t * t)),
      i.slug === "okan-tower" &&
        ((s = 0.94 + 0.06 * Math.sin(t * me)), (r = 1), (o = 0)),
      i.slug === "st-regis-residences-brickell" &&
        ((s = 0.89 + 0.12 * Math.sin(t * me * 0.8)),
        (a = n * 0.08 * Math.sin(t * me))),
      i.slug === "jem-private-residences")
    ) {
      let u = tn((t - 0.6) / 0.06, 0, 1);
      (s = 1 - u * 0.28), (o = -e * u * 0.11), (r = 1 - u * 0.1);
    }
    if (i.slug === "miami-beach-club") {
      let u = Math.floor(tn((t - 0.78) / 0.22, 0, 1) * 7);
      (s = 1 - u * 0.065), (r = 1 - u * 0.065);
    }
    if (i.slug === "e11even-hotel-and-residences" && t < 0.22) {
      let u = 1 - t / 0.22;
      (s = 1 - u * 0.26), (o = e * u * 0.13);
    }
    if (i.slug === "the-st-regis-residences-sunny-isles") {
      let u = tn((t - 0.78) / 0.22, 0, 1);
      (s = 0.87 + 0.13 * Math.sin(t * me * 0.8) - u * 0.35),
        (r = 1 - u * 0.3),
        (o = 0);
    }
    if (
      (i.slug === "four-seasons-fort-lauderdale" && ((s = r = 1), (o = a = 0)),
      i.form === "wedge")
    ) {
      let u = tn(t, 0, 1);
      (s = 1 - (1 - (i.topScale || 0.35)) * u),
        (r = 1),
        (o = (((1 - s) * e) / 2) * (i.wedgeSide || 1));
    }
    if (i.form === "vase") {
      let u = tn(t, 0, 1),
        p = tn((u - 0.92) / 0.08, 0, 1);
      s = r = 0.64 + 0.36 * Math.pow(u, 2) - 0.1 * p * p;
    }
    if (i.slug === "ziggurat") {
      let u = Math.floor(t * 4);
      (s = 1 - u * 0.055), (r = 1 - u * 0.075), (a = 0);
    }
    return { w: e * s, d: n * r, x: o, y: a, rotation: c };
  }
  function M_(t) {
    return Ot(t.band || t.slab);
  }
  function la(i, t, e, n) {
    let s = Math.max(
        2,
        Math.round(
          (t.floors || Math.round(t.height / 3.5)) * (e.heightRatio || 1),
        ),
      ),
      r = t.height * (e.heightRatio || 1),
      o = e.widthM || t.widthM,
      a = e.depthM || t.depthM,
      c = Math.min(r * 0.78, mh(t)),
      l = Math.max(0, r * (t.crownRatio ?? 0.025)),
      h = r - c - l,
      d = Math.max(1, s - (t.podiumFloors || 0)),
      f = h / d,
      u = { x: e.x || 0, y: e.y || 0 },
      p = ((e.rotation || 0) * me) / 180,
      x = Ot(t.glass),
      m = Ot(t.slab),
      g = Ot(t.frame),
      v = Ot(t.accent),
      _ = V0(t.slug),
      yy = (i.storey ||= { base: c, height: f, band: M_(t) }),   // floor levels, for the window shader
      y = (T, k = 0, V = T) => {
        let H = tn(T / d, 0, 1),
          W = aa(t, H, o, a);
        return (
          t.slug === "ombelle-residences" &&
            (W.x += Math.sign(u.x) * o * 0.15 * H * H),
          Te(t, c + V * f, Math.max(2, W.w - k * 2), Math.max(2, W.d - k * 2), {
            detail: t.economy ? 1 : n,
          }).map(([q, X, B]) => {
            let A = q,
              j = X;
            if (k === 0 && t.form === "wave") {
              let it = (t.waveAmplitude || 0.035) * a,
                J =
                  t.slug === "the-residences-at-1428-brickell"
                    ? 0.5 + H * 1.3
                    : 1;
              j +=
                it *
                J *
                Math.sin((q / o) * me * 3.5 + H * me * 2.3) *
                Math.min(1, Math.abs(X) / (a * 0.28));
            }
            if (t.slug === "four-seasons-fort-lauderdale") {
              let it =
                Math.floor(tn(H - 0.28 - (q / o + 0.5) * 0.65, 0, 0.8) * 10) /
                10;
              j += a * 0.7 * it * Math.max(0, (-X / a) * 2);
            }
            t.sawtooth &&
              k === 0 &&
              (j += (Math.abs(((A / o) * 8) % 1) - 0.5) * 1.8 * Math.sign(j));
            let rt = p + W.rotation;
            return [
              A * Math.cos(rt) -
                j * Math.sin(rt) +
                u.x +
                W.x * Math.cos(p) -
                W.y * Math.sin(p),
              A * Math.sin(rt) +
                j * Math.cos(rt) +
                u.y +
                W.x * Math.sin(p) +
                W.y * Math.cos(p),
              B,
            ];
          })
        );
      },
      I = tn(t.balconyDepth ?? 1.2, 0, Math.min(5, a * 0.19, o * 0.19)),
      w =
        ["setbacks", "terraced"].includes(t.form) ||
        t.slug === "619-brickell-by-nobu",
      S = n === 2,
      C = S && !t.economy,
      D = t.band && I > 0.45 ? tn(f * 0.2, 0.3, 0.8) : tn(f * (I > 0.45 ? 0.105 : 0.048), 0.115, 0.42),   // sculpted white bands are deep on the towers known for them
      M = t.band ? Ot(t.band) : m,
      b = !!t.verticalFins,
      P = S ? 1 : Math.max(1, Math.ceil(d / (t.economy ? 10 : 22))),
      R =
        ["taper", "flare", "sail", "vase", "wedge", "twist"].includes(t.form) ||
        [
          "jem-private-residences",
          "una-residences",
          "ombelle-residences",
          "st-regis-residences-brickell",
          "miami-beach-club",
          "four-seasons-fort-lauderdale",
        ].includes(t.slug),
      O = (T, k, V = 0) => y(T, (S ? I : I * 0.35) + V, k),   // light models: flat walls near the balcony line, floors drawn by the shader
      Y = (T, k, V, H) => {
        for (let W = 0; W < k.length; W++) {
          let nt = (W + 1) % k.length;
          i.quad(T, k[W], k[nt], V[nt], V[W], H);
        }
      },
      G = (T, k) => T.map(([V, H, W]) => [V, H, W + k]),
      at = (T, k, V) => {
        let H = 0.76 + (0.36 * (V + 0.5)) / d;
        for (let W = 0; W < T.length; W++) {
          let nt = (W + 1) % T.length,
            q =
              (T[nt][1] - T[W][1]) /
              Math.max(
                0.01,
                Math.hypot(T[nt][0] - T[W][0], T[nt][1] - T[W][1]),
              ),
            X = H * (0.98 - 0.135 * q + 0.043 * Math.cos(W * 1.95 + _)),
            B = fe(x, X),
            A = fe(B, S ? (I > 0.5 ? 0.71 : 0.88) : 1);
          i.shaded("glass", T[W], T[nt], k[nt], k[W], B, A);
        }
      };
    function N(T, k) {
      if (!S && !b) return;
      let V = (t.mullionSpacing || 3.8) * (S ? (t.economy ? 2.2 : 1) : 3.8);
      for (let H = 0; H < T.length; H++) {
        let W = (H + 1) % T.length,
          nt = T[H],
          q = T[W],
          X = Math.hypot(q[0] - nt[0], q[1] - nt[1]);
        if (X < 0.85) continue;
        let B = Math.max(1, Math.round(X / V)),
          A = (q[1] - nt[1]) / X,
          j = (nt[0] - q[0]) / X,
          rt = (it, J, ft) => [
            pe(it[H][0], it[W][0], J) + A * ft,
            pe(it[H][1], it[W][1], J) + j * ft,
            it[H][2],
          ];
        for (let it = 0; it < B; it++) {
          let J = (it + 0.5) / B,
            ft = (b ? 0.145 : 0.058) / X,
            pt = b ? 0.27 : 0.046,
            L = rt(T, J - ft, pt),
            E = rt(T, J + ft, pt),
            $ = rt(k, J + ft, pt),
            lt = rt(k, J - ft, pt);
          i.quad(b ? "accent" : "metal", L, E, $, lt, b ? v : g),
            b &&
              C &&
              (i.quad("metal", rt(T, J - ft, 0), L, lt, rt(k, J - ft, 0), g),
              i.quad("metal", E, rt(T, J + ft, 0), rt(k, J + ft, 0), $, g));
        }
      }
    }
    let K = 0;
    for (let T = 0; T < d; ) {
      let k = Math.min(d, T + P),
        V = (B) => {
          if (!w || B <= 0 || B >= d) return !1;
          let A = aa(t, (B - 1) / d, o, a),
            j = aa(t, B / d, o, a);
          return (
            A.w !== j.w ||
            A.d !== j.d ||
            A.rotation !== j.rotation ||
            A.x !== j.x ||
            A.y !== j.y
          );
        };
      for (let B = T + 1; B < k; B++)
        if (V(B)) {
          k = B;
          break;
        }
      let H = y(T),
        W = O(T, T),
        nt = O(w ? T : k, k),
        q = (t.skyBands || []).some((B) => B * d >= T - 0.5 && B * d < k - 0.5);
      if (q) {
        let B = O(T, T, 1.15),
          A = O(T, k, 1.15);
        if (
          (Y("glass", B, A, Ot(t.bandColor || "#394954")),
          i.cap("metal", A, g, !0),
          !t.bandColor)
        )
          for (
            let j = 0;
            j < W.length;
            j += Math.max(1, Math.floor(W.length / 9))
          )
            i.beam("stone", W[j], nt[j], 0.52, m);
      } else at(W, nt, T), T === 0 && i.cap("metal", W, fe(g, 0.6), !0);
      let X = V(k);
      if (
        ((X || k === d || (R && k - K >= Math.max(2, Math.ceil(d / 9))) || q) &&
          (q || N(O(K, K), nt), (K = k)),
        (S && T % Math.max(1, t.slabEvery || 1) === 0) || (T > 0 && V(T)))
      ) {
        let B = G(H, D);
        if (
          (Y("slab", H, B, fe(M, S ? 1 : 0.95)),
          T > 0 && V(T)
            ? (i.cap("slab", H, M, !0), i.cap("slab", B, M))
            : I > 0.05 &&
              (S && Y("slab", W, H, fe(m, 0.56)),
              Y("slab", B, G(W, D), fe(m, 0.87))),
          S && I > 0.45)
        ) {
          let A = G(H, D + 0.045),
            j = G(H, D + Math.min(1.03, f * 0.31));
          Y("railing", A, j, fe(x, 0.87 + (0.21 * T) / d)),
            C && Y("metal", j, G(j, 0.062), fe(g, 1.08));
        }
      }
      X && i.cap("slab", y(T, 0, k), fe(m, 0.85)),
        i.proxyPart(H, c + T * f, c + k * f, t.glass),
        (T = k);
    }
    let Q = y(w ? d - 1 : d, 0, d);
    if ((i.loft("accent", G(Q, -0.26), Q, m), t.plantedSteps && n === 2))
      for (let T = 1; T < d; T++) {
        let k = y(T - 1, 0, T);
        for (let V = 0; V < k.length; V++) {
          let H = k[V],
            W = k[(V + 1) % k.length],
            nt = Math.floor(Math.hypot(H[0] - W[0], H[1] - W[1]) / 3.8);
          for (let q = 0; q < nt; q++) {
            let X = (q + 0.5) / nt;
            i.box(
              "landscape",
              pe(H[0], W[0], X),
              pe(H[1], W[1], X),
              H[2],
              2.2,
              1.65,
              0.72,
              Ot("#547454"),
              Math.atan2(W[1] - H[1], W[0] - H[0]),
            );
          }
        }
      }
    if (
      (t.greenEnd &&
        i.box(
          "landscape",
          u.x - o * 0.49,
          u.y,
          c,
          0.65,
          a * 0.91,
          h,
          Ot("#425d43"),
        ),
      t.goldCrown)
    )
      for (let k of [-1, 1])
        for (let V = -o * 0.415; V < o * 0.425; V += 1.7)
          i.box("accent", V, (k * a * 0.86) / 2, c + h, 0.32, 0.48, l, v);
    if (t.diagrid) {
      let T = t.diagrid,
        k = Math.max(1, Math.round(d / (T.floors || 6))),
        V = 1.012,
        H = (W) => {
          let nt = W.reduce((X, B) => X + B[0], 0) / W.length,
            q = W.reduce((X, B) => X + B[1], 0) / W.length;
          return W.map((X) => [nt + (X[0] - nt) * V, q + (X[1] - q) * V, X[2]]);
        };
      for (let W = 0; W < k; W++) {
        let nt = H(y(Math.round((W * d) / k))),
          q = H(y(Math.round(((W + 1) * d) / k))),
          X = nt.length,
          B = Math.max(1, Math.round(X / (T.bays || 14)));
        for (let A = 0; A < X; A += B)
          i.beam(
            "accent",
            nt[A],
            q[(A + B) % X],
            T.width || 0.55,
            Ot(T.color || "#f2f2ef"),
          ),
            i.beam(
              "accent",
              nt[A],
              q[(A - B + X) % X],
              T.width || 0.55,
              Ot(T.color || "#f2f2ef"),
            );
      }
    }
    let z = aa(t, 1, o, a),
      et = c + h,
      tt = { ...t, shape: t.shape };
    if (l > 0.3 && !t.openCrown && !t.canopy)
      if (t.slug === "okan-tower") {
        for (let T = 0; T < 16; T++) {
          let k = T / 16,
            V = (T + 1) / 16,
            H = z.w * Math.max(0.025, Math.sqrt(1 - k * k)),
            W = z.w * Math.max(0.025, Math.sqrt(1 - V * V)),
            nt = Te(t, et + l * k, H, z.d * 0.98, {
              ...u,
              rotation: p,
              detail: n,
            }),
            q = Te(t, et + l * V, W, z.d * 0.98, {
              ...u,
              rotation: p,
              detail: n,
            });
          i.loft("glass", nt, q, x, T === 15);
        }
        for (let T of [-a * 0.325, a * 0.325])
          for (let k = 0; k < 32; k++) {
            let V = (me * k) / 32,
              H = (me * (k + 1)) / 32;
            i.beam(
              "metal",
              [u.x + z.w * 0.354 * Math.cos(V), u.y + T, et + l * Math.sin(V)],
              [u.x + z.w * 0.354 * Math.cos(H), u.y + T, et + l * Math.sin(H)],
              0.7,
              g,
            );
          }
      } else if (t.roof === "hipped") {
        let T = Te({ ...t, shape: "rect" }, et, z.w * 1.04, z.d * 1.04, {
            ...u,
            rotation: p,
            detail: n,
          }),
          k = Te(
            { ...t, shape: "rect" },
            r,
            z.w * 0.63,
            Math.max(1, z.d * 0.09),
            { ...u, rotation: p, detail: n },
          );
        i.loft("accent", T, k, Ot("#a56b46"));
      } else if (
        t.roof === "sloped" ||
        t.roof === "sail" ||
        t.form === "sail"
      ) {
        let T = Te(tt, et, z.w * 0.99, z.d * 0.99, {
            x: u.x + z.x,
            y: u.y + z.y,
            rotation: p + z.rotation,
            detail: n,
          }),
          k = T.map(([V, H, W]) => [
            V,
            H,
            W +
              l *
                (0.12 +
                  0.88 *
                    tn(
                      t.crownSlopeAxis === "y"
                        ? (H - u.y) / Math.max(1, z.d) + 0.5
                        : (V - u.x) / Math.max(1, z.w) + 0.5,
                      0,
                      1,
                    )),
          ]);
        if (
          (i.loft("glass", T, k, x),
          i.cap("metal", k, g),
          t.slug === "hub-miami")
        )
          for (let V = 0; V < k.length; V++)
            i.beam("stone", k[V], k[(V + 1) % k.length], 0.75, m);
        if (n > 1)
          for (let V = 0; V < T.length; V++)
            i.beam("metal", T[V], k[V], 0.12, g);
      } else if (t.roof === "disc") {
        let T = {
            x: u.x + z.x,
            y: u.y + z.y,
            rotation: p + z.rotation,
            detail: n,
          },
          k = t.discScale || 1.3,
          V = Te(t, et, z.w * 0.82, z.d * 0.82, T),
          H = Te(t, et + l * 0.3, z.w * 0.82, z.d * 0.82, T),
          W = Te(t, et + l * 0.62, z.w * k, z.d * k, T),
          nt = Te(t, r, z.w * k * 0.97, z.d * k * 0.97, T);
        i.loft("glass", V, H, x, !1),
          i.loft("accent", H, W, v, !1),
          i.loft("stone", W, nt, m, !1),
          i.cap("stone", nt, m);
      } else if (t.roof === "band") {
        let T = {
            x: u.x + z.x,
            y: u.y + z.y,
            rotation: p + z.rotation,
            detail: n,
          },
          k = Te(t, et, z.w * 1.01, z.d * 1.01, T),
          V = Te(t, et + l * 0.28, z.w * 1.01, z.d * 1.01, T),
          H = Te(t, r, z.w * 1.01, z.d * 1.01, T);
        i.loft("accent", k, V, v, !1),
          i.loft("stone", V, H, m, !1),
          i.cap("stone", H, m);
      } else if (t.roof === "spire") {
        let T = Te(t, et, z.w * 0.7, z.d * 0.7, {
            ...u,
            rotation: p,
            detail: n,
          }),
          k = Te(t, et + l * 0.58, z.w * 0.45, z.d * 0.45, {
            ...u,
            rotation: p,
            detail: n,
          });
        i.loft("glass", T, k, x),
          i.beam("metal", [u.x, u.y, et + l * 0.5], [u.x, u.y, r], 0.5, g);
      } else {
        let T = t.roof === "stepped" ? 3 : 1;
        for (let k = 0; k < T; k++) {
          let V = 1 - (k + 1) * 0.15,
            H = et + (l * k) / T,
            W = et + (l * (k + 1)) / T,
            nt = Te(t, H, z.w * V, z.d * V, {
              x: u.x + z.x,
              y: u.y + z.y,
              rotation: p + z.rotation,
              detail: n,
            });
          if (t.roof !== "lantern" && (T === 1 || k === T - 1) && W - H > 2.2) {
            let X = Ot(t.screen || t.frame),
              B = fe(m, 0.74),
              A = W - 0.24,
              j = nt.map((J) => [J[0], J[1], H]),
              rt = nt.map((J) => [J[0], J[1], A]);
            Y("metal", j, rt, fe(X, 0.82));
            let it = S ? Math.min(12, Math.ceil((W - H) / 0.72)) : 2;
            for (let J = 1; J < it; J++) {
              let ft = nt.map(([pt, L]) => [pt, L, H + ((A - H) * J) / it]);
              Y("slab", ft, G(ft, 0.1), B);
            }
            if (
              (i.loft("slab", rt, G(rt, 0.24), B),
              t.terraceGarden &&
                S &&
                t.shape !== "ushape" &&
                t.shape !== "lshape" &&
                !t.poolDeck &&
                Math.min(o, a) > 14)
            ) {
              let J = (ft) =>
                i.box(
                  "landscape",
                  u.x + z.x + ft,
                  u.y + z.y,
                  W,
                  Math.min(5, o * 0.13),
                  Math.min(a * 0.32, 8),
                  0.64,
                  Ot("#506b4b"),
                  p + z.rotation,
                );
              J(-o * 0.17), J(o * 0.17);
            }
            if (
              t.poolDeck === "roof" &&
              Math.min(z.w, z.d) > 12 &&
              t.shape !== "ushape"
            ) {
              let J = Math.min(20, z.w * 0.48),
                ft = Math.min(6, z.d * 0.26),
                pt = u.x + z.x,
                L = u.y + z.y;
              i.box(
                "stone",
                pt,
                L,
                W,
                J + 1.6,
                ft + 1.6,
                0.09,
                Ot("#d3c9b7"),
                p + z.rotation,
              ),
                i.box(
                  "pool",
                  pt,
                  L,
                  W + 0.09,
                  J,
                  ft,
                  0.06,
                  Ot("#48b0c5"),
                  p + z.rotation,
                );
            }
            continue;
          }
          if (
            (i.loft(
              t.roof === "lantern" ? "glass" : "stone",
              nt,
              nt.map((X) => [X[0], X[1], W]),
              t.roof === "lantern" ? fe(x, 1.25) : m,
            ),
            t.roof === "lantern" && n > 1)
          )
            for (let X = 0; X < nt.length; X += 2)
              i.beam("accent", nt[X], [nt[X][0], nt[X][1], W], 0.15, v);
        }
      }
    if (
      (t.terraceGarden &&
        t.openCrown &&
        n > 1 &&
        G0(i, u.x, u.y, et + 0.03, z.w * 0.59, z.d * 0.48, _),
      $b(
        i,
        t,
        e,
        {
          w: o,
          d: a,
          h: r,
          podiumH: c,
          bodyH: h,
          roofZ: et,
          crownH: l,
          rot: p,
          origin: u,
          level: y,
          bodyFloors: d,
        },
        n,
      ),
      t.slug === "bentley-residences-sunny-isles" && n > 1)
    )
      for (let V = 0; V < 8; V++)
        for (let H = 0; H < 12; H++) {
          let W = (Nr * H) / 12,
            nt = W + me / 12,
            q = c + (h * V) / 8,
            X = c + (h * (V + 0.5)) / 8,
            B = c + (h * (V + 1)) / 8,
            A = (j, rt) => {
              let it = aa(t, (rt - c) / h, o, a);
              return [
                u.x + Math.cos(j) * it.w * 0.51,
                u.y + Math.sin(j) * it.d * 0.51,
              ];
            };
          for (let j of [-1, 1]) {
            let rt = W + (j * me) / 12;
            i.beam("metal", [...A(W, q), q], [...A(rt, X), X], 0.36, g),
              i.beam(
                "metal",
                [...A(rt, X), X],
                [...A(W + (j * Nr) / 12, B), B],
                0.36,
                g,
              );
          }
        }
    if (t.slug === "hub-miami") {
      let T = et + l * 0.5,
        k = c + h * 0.45,
        V = Ot("#eef0ea");
      for (let H of [-1, 1]) {
        let W = u.x + H * o * 0.512,
          nt = u.y - a * 0.5,
          q = u.y + a * 0.5;
        i.beam("stone", [W, nt, c], [W, nt, T], 0.9, V),
          i.beam("stone", [W, q, c], [W, q, T], 0.9, V),
          i.beam("stone", [W, nt, c], [W, q, k], 0.8, V),
          i.beam("stone", [W, q, k], [W, nt, T], 0.8, V);
      }
    }
    if (t.slug === "villa-miami") {
      for (let k = 0; k < 6; k++) {
        let V = (k * Nr) / 6,
          H = y(0),
          W = y(d);
        i.beam(
          "accent",
          [u.x + Math.cos(V) * o * 0.51, u.y + Math.sin(V) * a * 0.51, c],
          [
            u.x + Math.cos(V) * z.w * 0.51,
            u.y + Math.sin(V) * z.d * 0.51,
            et + l,
          ],
          0.5,
          v,
        );
      }
      let T = Fr("ellipse", o * 0.72, o * 0.72, 0.1, 2).map(([k, V]) => [
        k + u.x,
        V + u.y,
      ]);
      i.prism("metal", T, r - 0.4, r, Ot("#a1adae"));
    }
    if (t.slug === "888-brickell-by-dolce-gabbana") {
      for (let T = 0; T < 4; T++) {
        let k = u.x + (-0.45 + 0.3 * T) * o;
        i.beam(
          "accent",
          [k, u.y - a * 0.51, c],
          [k, u.y - a * 0.51, et + l],
          0.35,
          v,
        );
      }
      for (let T = 0; T < 5; T++)
        i.box(
          "accent",
          u.x,
          u.y,
          et + (l * T) / 5,
          o * 1.04,
          a * 1.04,
          0.25,
          v,
          p,
        );
    }
  }
  function $b(i, t, e, n, s) {
    let {
        w: r,
        d: o,
        h: a,
        podiumH: c,
        bodyH: l,
        roofZ: h,
        crownH: d,
        rot: f,
        origin: u,
        level: p,
        bodyFloors: x,
      } = n,
      m = Ot(t.slab),
      g = Ot(t.frame),
      v = Ot(t.accent),
      _ = (w, S, C) => [
        u.x + w * Math.cos(f) - S * Math.sin(f),
        u.y + w * Math.sin(f) + S * Math.cos(f),
        C,
      ],
      y = (w, S, C, D, M, b, P, R = m, O = "stone") =>
        i.beam(O, _(w, S, C), _(D, M, b), P, R),
      I = (w, S, C, D, M, b, P = m, R = "stone") => {
        let O = _(w, S, C);
        i.box(R, O[0], O[1], C, D, M, b, P, f);
      };
    if (t.openCrown || t.canopy) {
      let w = h,
        S = a,
        C = r * (t.crownOverhang || 1.02),
        D = o * (t.crownOverhang || 1.02),
        M = t.canopy ? g : m,
        b = Te(
          {
            ...t,
            shape:
              t.crownShape || (t.shape === "ellipse" ? "ellipse" : "rounded"),
          },
          w,
          C,
          D,
          { ...u, rotation: f, detail: s },
        );
      for (let R = 0; R < b.length; R += Math.max(1, Math.floor(b.length / 8)))
        { let q = t.canopy ? 0.9 : 0.94, X = u.x + (b[R][0] - u.x) * q, Y = u.y + (b[R][1] - u.y) * q; i.beam("stone", [X, Y, b[R][2]], [X, Y, S], t.canopy ? 0.45 : 0.9, M); }
      let P = b.map((R) => [R[0], R[1], S]);
      for (let R = 0; R < P.length; R++)
        i.beam(
          "stone",
          P[R],
          P[(R + 1) % P.length],
          t.crownBeamM || (t.canopy ? 0.5 : 1.2),
          M,
        );
      if (
        (t.canopy &&
          i.loft(
            "metal",
            P,
            P.map((R) => [R[0], R[1], R[2] + 0.35]),
            M,
          ),
        t.pergola && s > 1)
      )
        for (let R = -C * 0.36; R < C * 0.37; R += 3)
          y(R, -D / 2, S, R, D / 2, S, 0.22, v, "accent");
    }
    if ((t.grid || t.masonry) && (!t.economy || t.masonry) && s === 2) {
      let w = t.grid || 5.5,
        S = t.masonry ? Math.min(1.7, w * 0.26) : 0.6,
        C = c;
      if (["setbacks", "terraced"].includes(t.form))
        for (let D = 0; D < x; D++) {
          let M = p(D, 0.1),
            b = p(D, 0.1, D + 1),
            P = Math.max(
              1,
              Math.round(M.length / Math.max(8, ((r + o) / w) * 2)),
            );
          for (let R = 0; R < M.length; R += P)
            i.beam("stone", M[R], b[R], S, m);
          if (!t.economy)
            for (let R = 0; R < M.length; R++)
              i.beam(
                "stone",
                M[R],
                M[(R + 1) % M.length],
                t.masonry ? 0.75 : 0.32,
                m,
              );
        }
      else
        for (let D of [-1, 1]) {
          for (let M = -r / 2 + 0.5; M < r / 2; M += w)
            y(M, D * o * 0.502, C, M, D * o * 0.502, h, S);
          for (let M = -o / 2 + 0.5; M < o / 2; M += w)
            y(D * r * 0.502, M, C, D * r * 0.502, M, h, S);
          for (let M = 0; M <= x; M++) {
            let b = C + (l * M) / x;
            y(
              -r / 2,
              D * o * 0.502,
              b,
              r / 2,
              D * o * 0.502,
              b,
              t.masonry ? 0.85 : 0.32,
            ),
              y(
                D * r * 0.502,
                -o / 2,
                b,
                D * r * 0.502,
                o / 2,
                b,
                t.masonry ? 0.85 : 0.32,
              );
          }
        }
    }
    if (t.fullRibs) {
      // ribs stand on the tower itself, whose size can differ from the overall one
      let z0 = t.form === 'setbacks' ? t.topScale || 1 : 1, r0 = (t.towers?.length === 1 ? t.towers[0].widthM : r) * z0, o0 = (t.towers?.length === 1 ? t.towers[0].depthM : o) * z0;
      for (let w = 0; w <= t.fullRibs; w++) {
        let k = Math.min(0.48, 0.5 - (t.cornerRadius || 0) * 0.9), S = -r0 * k + (r0 * 2 * k * w) / t.fullRibs;
        for (let C of [-1, 1])
          y(
            S,
            C * o0 * 0.49,
            c,
            S,
            C * o0 * 0.49,
            a,
            0.75,
            t.ribColor ? Ot(t.ribColor) : m,
          );
      } }
    if (t.facadePortals) {
      let w = t.facadePortals,
        k = t.portalFlat || t.cornerArch ? 1 : 1 - (t.cornerRadius || 0) * 1.5,
        S = t.cornerArch ? r * 0.22 : (r * k) / w,
        C = t.portalBase ?? c,
        D = t.portalTop ?? h;
      for (let M = 0; M < w; M++) {
        let b = (-r * k) / 2 + S * (M + 0.5),
          P = S * 0.85,
          R = P * 0.2;
        for (let O of t.cornerArch ? [-1] : [-1, 1]) {
          if (t.portalFlat) {
            y(b - P / 2, O * o * 0.51, C, b - P / 2, O * o * 0.51, D, 0.8),
              y(b + P / 2, O * o * 0.51, C, b + P / 2, O * o * 0.51, D, 0.8),
              y(b - P / 2, O * o * 0.51, D, b + P / 2, O * o * 0.51, D, 0.8);
            continue;
          }
          y(b - P / 2, O * o * 0.51, C, b - P / 2, O * o * 0.51, D - R, 0.8),
            y(b + P / 2, O * o * 0.51, C, b + P / 2, O * o * 0.51, D - R, 0.8);
          for (let Y = 0; Y < 8; Y++) {
            let G = (me * Y) / 8,
              at = (me * (Y + 1)) / 8;
            y(
              b + (P / 2) * Math.cos(G),
              O * o * 0.51,
              D - R + R * Math.sin(G),
              b + (P / 2) * Math.cos(at),
              O * o * 0.51,
              D - R + R * Math.sin(at),
              0.8,
            );
          }
        }
      }
    }
    if (t.slug === "hq-residences-miami") {
      let w = Math.max(3, Math.round(x / 7)),
        S = 8;
      for (let C = 0; C < w; C++)
        for (let D = 0; D < S; D++)
          for (let M of [-1, 1]) {
            let b = (Nr * D) / S,
              P = b + (M * Nr) / S,
              R = c + (l * C) / w,
              O = c + (l * (C + 1)) / w,
              Y = (G, at) =>
                _(Math.cos(G) * r * 0.54, Math.sin(G) * o * 0.54, at);
            i.beam("stone", Y(b, R), Y(P, O), 1.05, m);
          }
    }
    if (t.slug === "hub-miami") {
      let w = r * 0.515;
      y(w, -o * 0.47, c, w, o * 0.47, a * 0.55, 1.5),
        y(w, o * 0.47, a * 0.55, w, -o * 0.47, a * 0.92, 1.5);
    }
    if (t.slug === "villa-miami") {
      for (let S of [-1, 1])
        y(
          -r * 0.48,
          S * o * 0.48,
          c,
          -r * 0.3,
          S * o * 0.3,
          a * 0.18,
          1,
          v,
          "accent",
        ),
          y(
            r * 0.48,
            S * o * 0.48,
            c,
            r * 0.3,
            S * o * 0.3,
            a * 0.18,
            1,
            v,
            "accent",
          );
      let w = Te(t, a - 0.7, r * 1.04, o * 1.04, {
        ...u,
        rotation: f,
        detail: s,
      });
      for (let S = 0; S < w.length; S++)
        i.beam("accent", w[S], w[(S + 1) % w.length], 1.8, v);
    }
    if (
      (t.slug === "st-regis-residences-brickell" &&
        y(r * 0.25, 0, a * 0.95, r * 0.25, 0, a * 1.045, 0.35, g, "metal"),
      t.slug === "e11even-residences-beyond")
    ) {
      let w = Te({ shape: "ellipse" }, a + 0.3, r * 0.6, r * 0.6, {
        ...u,
        detail: s,
      });
      i.loft(
        "metal",
        w,
        w.map((S) => [S[0], S[1], S[2] + 0.3]),
        g,
      );
    }
    if (t.slug === "duos-wynwood" && s > 1) {
      let w = r / 5,
        S = l / x;
      for (let C = 0; C < 5; C++)
        for (let D = C % 3; D < x; D += 3) {
          let M = -r / 2 + w * C,
            b = -o * 0.53,
            P = c + D * S,
            R = Math.min(h, P + S * (2 + (C % 2)));
          y(M, b, P, M, b, R, 0.65),
            y(M + w, b, P, M + w, b, R, 0.65),
            y(M, b, P, M + w, b, P, 0.65),
            y(M, b, R, M + w, b, R, 0.65);
        }
    }
    if (t.slug === "619-brickell-by-nobu")
      for (let w = 1; w < 5; w++) {
        let S = c + (l * w) / 5;
        G0(i, u.x, u.y, S, r * 0.28, o * 0.25, V0(t.slug) + w);
      }
    d > 0.3 && !t.openCrown && !t.canopy && i.proxyPart(p(x), h, a, t.slab);
  }
  function jb(i, t, e) {
    let n = t.slug === "bay-villas" ? 10 : 5;
    for (let s of t.towers) {
      let r = t.slug === "bay-villas",
        o = (r ? s.depthM : s.widthM) / n;
      for (let a = 0; a < n; a++) {
        let c = s.x + (r ? 0 : -s.widthM / 2 + o * (a + 0.5)),
          l = s.y + (r ? -s.depthM / 2 + o * (a + 0.5) : 0),
          h = r ? s.widthM : o - 0.18,
          d = r ? o - 0.18 : s.depthM,
          f = {
            ...t,
            shape: "rect",
            form: "straight",
            podiumFloors: 1,
            widthM: h,
            depthM: d,
            grid: 3.5,
            openCrown: !0,
            canopy: !1,
            pergola: !0,
            crownRatio: 0.17,
            roof: "flat",
            masonry: !0,
            balconyDepth: 0.4,
            fullRibs: 0,
          };
        zs(
          i,
          {
            ...f,
            podiumX: c,
            podiumY: l,
            podiumShape: "rect",
            podiumWidthM: h,
            podiumDepthM: d,
            entry: !1,
            planting: !1,
          },
          e,
        ),
          la(i, f, { x: c, y: l, widthM: h, depthM: d, heightRatio: 1 }, e);
        let u = Math.sign(r ? s.x : s.y);
        r
          ? i.box(
              "accent",
              c + u * h * 0.505,
              l - d * 0.25,
              0.2,
              0.2,
              d * 0.35,
              t.height * 0.79,
              Ot(t.accent),
            )
          : i.box(
              "accent",
              c - h * 0.25,
              l + u * d * 0.505,
              0.2,
              h * 0.35,
              0.2,
              t.height * 0.79,
              Ot(t.accent),
            );
      }
    }
  }
  function Qb(i, t, e) {
    zs(i, t, e);
    let n = {
      ...t,
      height: t.height * 0.825,
      floors: Math.round(t.floors * 0.825),
      roof: "flat",
      crownRatio: 0,
      form: "sail",
    };
    la(i, n, { x: 0, y: 0, widthM: t.widthM, depthM: t.depthM }, e);
    let s = 16,
      r = (o, a) => {
        let c = o / s,
          l = a < 0 ? 0.175 : 0.113,
          h = t.widthM * (0.52 - 0.28 * c * c),
          d = t.widthM * (a * (0.235 + 0.035 * c) + 0.096 - 0.092 * c);
        return Te(
          t,
          t.height * (0.825 + l * c),
          h,
          t.depthM * (0.92 - 0.62 * c),
          { x: d, detail: e },
        );
      };
    for (let o of [-1, 1])
      for (let a = 0; a < s; a++) {
        let c = r(a, o),
          l = r(a + 1, o);
        i.loft("glass", c, l, Ot(t.glass), !1),
          (e === 2 || a % 2 === 0) &&
            i.loft(
              "slab",
              c,
              c.map(([h, d, f]) => [h, d, f + 0.14]),
              Ot(t.slab),
              !1,
            ),
          a === s - 1 && i.cap("accent", l, Ot(t.accent));
      }
    i.box(
      "glass",
      t.widthM * 0.08,
      0,
      t.height * 0.855,
      t.widthM * 0.45,
      t.depthM * 0.55,
      t.height * 0.021,
      Ot(t.glass),
    );
  }
  function tw(i, t, e) {
    zs(i, { ...t, podiumWidthM: 105, podiumDepthM: 55 }, e);
    let n = [
      [-24, 0, 0, 50, 36, 0.43],
      [28, 0, 0, 37, 36, 0.43],
      [0, 0, 0.43, 100, 37, 0.22],
      [-23, 0, 0.65, 51, 36, 0.3],
      [29, 0, 0.65, 37, 32, 0.35],
    ];
    for (let [s, r, o, a, c, l] of n) {
      let h = {
          ...t,
          form: "straight",
          roof: "flat",
          crownRatio: 0,
          height: t.height * l,
          floors: Math.max(3, Math.round(t.floors * l)),
          podiumFloors: o === 0 ? t.podiumFloors : 0,
          podiumH: o === 0 ? mh(t) : 0,
          widthM: a,
          depthM: c,
        },
        d = new ph(h);
      la(d, h, { x: s, y: r, widthM: a, depthM: c }, e), ew(i, d, t.height * o);
    }
  }
  function ew(i, t, e = 0) {
    for (let [n, s] of Object.entries(t.groups)) {
      let r =
        i.groups[n] ||
        (i.groups[n] = { positions: [], normals: [], colors: [] });
      for (let o = 0; o < s.positions.length; o++)
        r.positions.push(s.positions[o] + (o % 3 === 2 ? e : 0));
      for (let o of s.normals) r.normals.push(o);
      for (let o of s.colors) r.colors.push(o);
    }
    for (let n of t.proxy)
      i.proxy.push({ ...n, base: n.base + e, height: n.height + e });
  }
  function nw(i, t, e) {
    let n = t.slug === "42-pine" ? 4 : 3,
      s = t.widthM / n,
      r = t.height / Math.max(2, t.floors);
    for (let o = 0; o < n; o++) {
      let a = {
          x: -t.widthM / 2 + s * (o + 0.5),
          y: (o % 2 ? 1 : -1) * t.depthM * 0.07,
          widthM: s * 1.05,
          depthM: t.depthM * (o % 2 ? 0.9 : 1),
          heightRatio: o % 2 ? 0.9 : 1,
        },
        c = t.slug === "42-pine" ? 1 : Math.max(t.podiumFloors, 1);
      o || zs(i, { ...t, podiumFloors: c }, e),
        la(
          i,
          {
            ...t,
            form: "setbacks",
            podiumFloors: c,
            masonry: !1,
            grid: s * 0.5,
            balconyDepth: 2.2,
            roof: "flat",
          },
          a,
          e,
        );
    }
  }
  function iw(i, t, e) {
    let n = t.towers || [],
      s = Ot(t.slab),
      r = Ot(t.glass),
      o = Ot(t.accent);
    if (
      ["the-delmore-surfside", "la-baia-bay-harbor"].includes(t.slug) &&
      n.length > 1
    ) {
      let a = n[0],
        c = n[1],
        l = t.height * 0.94,
        h = (a.x + c.x) / 2,
        d = (a.y + c.y) / 2,
        f = Math.abs(c.x - a.x),
        u = 6;
      i.box("glass", h, d, l, f, u, 2, Ot("#4c9eae")),
        i.box("stone", h, d, l - 0.35, f, u, 0.35, s);
    }
    if (t.slug === "the-residences-at-1428-brickell" && e > 1) {
      let a = (t.podiumFloors * t.height) / t.floors,
        c = t.podiumWidthM || t.widthM * t.podiumWidthFactor,
        l = t.podiumDepthM || t.depthM * t.podiumDepthFactor;
      for (let h = -c / 2; h < c / 2; h += 1.2)
        for (let d of [-1, 1])
          i.beam(
            "stone",
            [h, d * l * 0.505, 0],
            [h, d * l * 0.505, a],
            0.45,
            s,
          );
    }
    if (t.slug === "888-brickell-by-dolce-gabbana") {
      let a = Math.min(mh(t), (t.podiumFloors * t.height) / t.floors),
        c = t.widthM * t.podiumWidthFactor,
        l = t.depthM * t.podiumDepthFactor;
      for (let h = -c / 2 + 1; h < c / 2; h += 5)
        for (let d of [-1, 1])
          i.box("accent", h, d * l * 0.505, 0, 1.7, 0.8, a * 0.95, o);
      for (let h = -t.widthM * 0.5; h <= t.widthM * 0.51; h += 3)
        for (let d of [-1, 1])
          i.beam(
            "metal",
            [h, d * t.depthM * 0.5, t.height * 0.975],
            [h, d * t.depthM * 0.5, t.height],
            0.38,
            Ot("#343a39"),
          );
    }
    if (t.slug === "natiivo-fort-lauderdale") {
      let a = (t.podiumFloors * t.height) / t.floors,
        c = t.widthM * t.podiumWidthFactor,
        l = t.depthM * t.podiumDepthFactor,
        h = 7;
      for (let d = -c / 2 + h / 2; d < c / 2; d += h)
        for (let f of [-1, 1]) {
          let u = f * l * 0.506;
          for (let p of [d - h * 0.4, d + h * 0.4])
            i.beam("stone", [p, u, 0], [p, u, a * 0.7], 0.8, s);
          for (let p = 0; p < 16; p++) {
            let x = (me * p) / 16,
              m = (me * (p + 1)) / 16;
            i.beam(
              "stone",
              [d + h * 0.4 * Math.cos(x), u, a * 0.7 + h * 0.4 * Math.sin(x)],
              [d + h * 0.4 * Math.cos(m), u, a * 0.7 + h * 0.4 * Math.sin(m)],
              0.8,
              s,
            );
          }
        }
    }
    if (
      (t.slug === "ponce-park" &&
        i.box(
          "stone",
          0,
          0,
          t.height,
          t.widthM * 0.1,
          t.depthM * 0.16,
          t.height * 0.12,
          s,
        ),
      t.slug === "anantara-miami-resort-residences")
    ) {
      let a = (t.podiumFloors * t.height) / t.floors,
        c = t.widthM * t.podiumWidthFactor,
        l = t.depthM * t.podiumDepthFactor;
      for (let d = -c / 2; d < c / 2; d += 6)
        for (let f of [-1, 1])
          i.beam(
            "accent",
            [d, -l * 0.51, 0],
            [tn(d + f * 12, -c / 2, c / 2), -l * 0.51, a],
            0.35,
            o,
          );
      let h = Te(
        { shape: "ellipse" },
        t.height,
        t.widthM * 0.6,
        t.widthM * 0.6,
        { detail: e },
      );
      i.loft(
        "metal",
        h,
        h.map((d) => [d[0], d[1], d[2] + 0.3]),
        o,
      );
    }
    if (t.slug === "the-perigon")
      for (let a of n)
        for (let c of [-0.3, 0.3])
          for (let l of [-0.3, 0.3])
            i.beam(
              "stone",
              [a.x + c * a.widthM, a.y + l * a.depthM, 0],
              [a.x + c * a.widthM, a.y + l * a.depthM, 5],
              0.55,
              s,
            );
  }
  function G0(i, t, e, n, s, r, o) {
    i.box("landscape", t, e, n, s, r, 0.18, Ot("#5b7562"));
    for (let a = 0; a < 8; a++) {
      let c = t + (ca(o + a * 93) - 0.5) * s * 0.85,
        l = e + (ca(o + a * 97) - 0.5) * r * 0.85,
        h = 0.7 + ca(o + a * 111) * 0.7;
      i.box("stone", c, l, n, h * 2.2, h * 2.2, 0.6, Ot("#b7b7a5"));
      let d = Fr("ellipse", h * 2, h * 2, 0.1, 0);
      i.loft(
        "landscape",
        d.map((f) => [f[0] + c, f[1] + l, n + 0.6]),
        d.map((f) => [f[0] * 0.45 + c, f[1] * 0.45 + l, n + 2.2]),
        Ot("#456c52"),
      );
    }
  }
  function k0(i, t, e, n, s, r) {
    let o = t + 0.19,
      a = e + 0.25;
    i.beam("stone", [t, e, n], [o, a, n + s], 0.23, Ot("#836e58"));
    for (let c = 0; c < 8; c++) {
      let l = c * 2.399 + r,
        h = s * (0.28 + 0.17 * ca(r + c)),
        d = Math.cos(l),
        f = Math.sin(l),
        u = [o + d * h, a + f * h, n + s - 0.16 * h],
        p = [o, a, n + s],
        x = 0.54 * h,
        m = (v) => [o + d * x - f * v, a + f * x + d * v, n + s + h * 0.22],
        g = Ot(c % 2 ? "#4c7350" : "#638759");
      for (let v of [-0.15, 0.15]) {
        let _ = m(v * h),
          y = m(0);
        y[2] += 0.13;
        let I = (w, S, C) =>
          v < 0
            ? i.tri("landscape", w, S, C, g)
            : i.tri("landscape", w, C, S, g);
        I(p, _, y), I(y, _, u);
      }
    }
  }
  function mh(i) {
    let t = i.floors || Math.round(i.height / 3.5);
    return Math.max(
      i.openGround || 0,
      Math.min(
        0.48 * i.height,
        i.podiumH ?? ((i.podiumFloors || 0) * i.height) / Math.max(t, 2),
      ),
    );
  }
  function zs(i, t, e) {
    let n = mh(t);
    if (n < 1) return;
    if (t.curve) {
      let C = (D, M) => Te(t, M, t.widthM * D, t.depthM * D, { detail: e });
      i.cap("landscape", C(1.022, 0.035), Ot("#c5bfb1")),
        i.loft("lit", C(0.978, 0), C(0.978, n - 0.3), Ot("#d0b590")),
        i.loft("stone", C(1, n - 0.3), C(1, n), Ot(t.slab));
      return;
    }
    let s = t.podiumWidthM || t.widthM * (t.podiumWidthFactor || 1.35),
      r = t.podiumDepthM || t.depthM * (t.podiumDepthFactor || 1.3),
      o = t.podiumX || 0,
      a = t.podiumY || 0,
      c = Ot(t.slab),
      l = Ot(t.frame),
      h =
        t.podiumShape ||
        (t.shape === "ushape"
          ? "ushape"
          : t.shape === "ellipse"
            ? "ellipse"
            : "rounded"),
      d = Fr(h, s, r, Math.min(t.cornerRadius || 0.06, 0.095), e),
      f = (C, D) =>
        d.map(([M, b]) => [
          o + M * (1 + (2 * C) / s),
          a + b * (1 + (2 * C) / r),
          D,
        ]),
      u = Math.max(1, t.podiumFloors || 1),
      p = Math.min(n, Math.max(3.45, Math.min(6.2, (n / u) * 1.45))),
      x = Math.min(1.85, Math.min(s, r) * 0.075),
      m = fe(c, 0.85),
      g = (C, D, M, b, P, R = !1) => {
        b - M > 0.001 && i.loft(C, f(D, M), f(D, b), P, R);
      };
    if (
      (i.proxyPart(f(0, 0), 0, n, t.slab),
      t.annex ||
        (i.cap("landscape", f(0.95, 0.03), Ot("#c5bfb1")),
        i.cap("landscape", f(0.26, 0.06), Ot("#8a857a")),
        i.cap("landscape", f(-0.44, 0.08), Ot("#66635f"))),
      g("stone", -x + 0.12, 0.07, 0.37, fe(m, 0.71), !0),
      g("lit", -x, 0.36, p - 0.36, Ot(t.lobbyTone || "#d9bb95")),
      g("metal", -x, p - 0.36, p - 0.25, fe(l, 0.5)),
      g("stone", 0.13, p - 0.25, p, c, !0),
      e === 2)
    ) {
      let C = f(-0.25, 0),
        D = f(-x + 0.05, 0),
        M = null;
      for (let b = 0; b < d.length; b++) {
        let P = C[b],
          R = (b + 1) % d.length,
          O = C[R],
          Y = Math.hypot(P[0] - O[0], P[1] - O[1]);
        if (Y < 2.9) continue;
        let G = Math.max(1, Math.round(Y / 6.2)),
          at = Math.atan2(O[1] - P[1], O[0] - P[0]);
        for (let N = 0; N < G; N++) {
          let K = (N + 0.5) / G;
          if (
            (i.box(
              "stone",
              pe(P[0], O[0], K),
              pe(P[1], O[1], K),
              0.08,
              0.48,
              0.49,
              p - 0.31,
              m,
              at,
            ),
            !t.economy)
          )
            for (let Q = 0; Q < 2; Q++) {
              let z = (N + Q * 0.5) / G;
              i.box(
                "metal",
                pe(D[b][0], D[R][0], z),
                pe(D[b][1], D[R][1], z),
                0.35,
                0.1,
                0.13,
                p - 0.65,
                fe(l, 0.64),
                at,
              );
            }
        }
        (!M || P[1] + O[1] - Y * 0.17 < M.sy - M.len * 0.17) &&
          (M = { a: P, c: O, angle: at, len: Y, sy: P[1] + O[1] });
      }
      if (M && !t.annex && Math.min(s, r) > 10) {
        let { a: b, c: P, angle: R, len: O } = M,
          Y = (b[0] + P[0]) / 2,
          G = (b[1] + P[1]) / 2,
          at = Math.min(11, O * 0.67);
        if (
          (O > 7 &&
            t.entry !== !1 &&
            (i.box("metal", Y, G, p - 0.94, at, 3, 0.16, fe(l, 0.65), R),
            i.box("stone", Y, G, p - 0.78, at, 3, 0.12, c, R)),
          O > 13 && t.planting !== !1)
        )
          for (let N of [-1, 1]) {
            let K = Y + N * O * 0.365,
              Q = G - 0.45;
            i.box("stone", K, Q, 0.06, 3.8, 1.35, 0.46, m, R),
              i.box(
                "landscape",
                K,
                Q,
                0.52,
                3.64,
                1.19,
                0.38,
                Ot("#527254"),
                R,
              ),
              t.economy ||
                k0(i, K, Q, 0.8, Math.min(7.1, n * 0.52 + 3.6), N * 3);
          }
      }
    }
    if (n > p + 0.05) {
      let C = Ot(t.screen || t.slab),
        D = fe(C, 0.43),
        M = Math.max(1, u - 1),
        b = (n - p) / M;
      for (let P = 0; P < M; P++) {
        let R = p + b * P,
          O = P === M - 1 && u >= 5 && !t.annex;
        if (
          (g(
            O ? "glass" : "stone",
            -0.11,
            R,
            R + b * 0.84,
            O ? Ot(t.glass) : fe(C, 0.81),
          ),
          g("metal", -0.11, R + b * 0.84, R + b * 0.91, D),
          g(
            "slab",
            t.waveBase ? 0.24 * Math.sin(P) : 0,
            R + b * 0.91,
            R + b,
            c,
          ),
          t.greenBase &&
            g(
              "landscape",
              0.06,
              R + 0.25,
              R + Math.min(1.22, b * 0.56),
              Ot("#546d4c"),
            ),
          !O && e === 2 && !t.economy)
        )
          for (let Y of [0.22, 0.45, 0.68])
            g("stone", -0.072, R + Y * b, R + Y * b + 0.095, fe(C, 0.96));
      }
      if (e === 2) {
        let P = f(0.015, p),
          R = n - p;
        for (let O = 0; O < P.length; O++) {
          let [Y, G] = P[O],
            [at, N] = P[(O + 1) % P.length],
            K = Math.hypot(Y - at, G - N);
          if (K < 1) continue;
          let Q = Math.ceil(K / (t.economy ? 5.5 : 2.35));
          for (let z = 0; z < Q; z++) {
            let et = z % 4 === 0;
            i.box(
              "stone",
              pe(Y, at, z / Q),
              pe(G, N, z / Q),
              p,
              et ? 0.46 : 0.18,
              et ? 0.48 : 0.3,
              R,
              et ? c : fe(m, 0.86),
              Math.atan2(N - G, at - Y),
            );
          }
        }
      }
    }
    if (
      (g("slab", 0.18, n - 0.18, n, c, !0),
      i.cap("landscape", f(-0.2, n + 0.035), Ot("#bcb7ac")),
      t.annex || h === "ushape")
    )
      return;
    e === 2 &&
      u > 1 &&
      (g("glass", -0.19, n + 0.04, n + 0.85, fe(Ot(t.glass), 1.02)),
      g("metal", -0.19, n + 0.85, n + 0.93, fe(l, 0.94)));
    let v = t.towers?.length
        ? t.towers
        : [{ x: 0, y: 0, widthM: t.widthM, depthM: t.depthM }],
      _ = [];
    for (let C of [0, 1])
      for (let D of [-1, 1]) {
        let M = Math.max(
            ...v.map((P) => {
              let R = ((P.rotation || 0) * me) / 180,
                O = C ? P.depthM : P.widthM,
                Y = C ? P.widthM : P.depthM;
              return (
                D * (C ? P.y : P.x) +
                0.5 * (Math.abs(O * Math.cos(R)) + Math.abs(Y * Math.sin(R)))
              );
            }),
          ),
          b = D * (C ? a : o) + (C ? r : s) / 2 - M;
        _.push({ axis: C, room: b, mid: D * (M + 0.5 * b), span: C ? s : r });
      }
    let {
      room: y,
      mid: I,
      axis: w,
      span: S,
    } = _.sort((C, D) => D.room - C.room)[0];
    if (y > 5 && S > 10 && h !== "ellipse") {
      let C = w ? o : I,
        D = w ? I : a,
        M = Math.min(S * 0.42, 26),
        b = Math.min(7, y * 0.45);
      if (
        (t.poolDeck === "podium" &&
          y > 7 &&
          (i.box(
            "stone",
            C,
            D,
            n + 0.055,
            w ? M + 1 : b + 1,
            w ? b + 1 : M + 1,
            0.12,
            c,
          ),
          i.box(
            "pool",
            C,
            D,
            n + 0.18,
            w ? M : b,
            w ? b : M,
            0.08,
            Ot("#3aabc4"),
          )),
        e === 2 && (t.terraceGarden || t.poolDeck === "podium"))
      )
        for (let P of [-1, 1]) {
          let R = C + (w ? P * 0.32 * S : 0),
            O = D + (w ? 0 : P * 0.32 * S);
          i.box("landscape", R, O, n + 0.05, 3, 3, 0.55, Ot("#547854")),
            k0(i, R, O, n + 0.52, 4.5, P + 8);
        }
    }
  }
  function sw(i, t, e) {
    let n = t.widthM,
      s = t.depthM,
      r = Ot(t.glass),
      o = Ot(t.frame),
      a = Ot(t.slab),
      c = t.slug === "waldorf-astoria-residences-miami" ? 9 : 5,
      l = t.height / c,
      h =
        t.slug === "waldorf-astoria-residences-miami"
          ? [
              [0, 0],
              [-0.1, 0.03],
              [0.05, 0.04],
              [-0.12, 0],
              [0.08, -0.04],
              [0.18, 0.01],
              [0.04, 0.08],
              [0.16, 0.1],
              [0.01, 0.05],
            ]
          : [
              [0, 0],
              [0.12, 0.02],
              [-0.08, -0.05],
              [0.05, 0.06],
              [-0.12, 0],
            ];
    for (let d = 0; d < c; d++) {
      let [f, u] = h[d],
        p = n * f,
        x = s * u,
        m = n * (d < 2 ? 1.08 : 1),
        g = s * (d < 2 ? 1.05 : 1),
        v = d * l;
      i.box("glass", p, x, v + 0.35, m, g, l - 0.7, r),
        i.box("metal", p, x, v, m + 0.3, g + 0.3, 0.35, o),
        i.box("metal", p, x, v + l - 0.35, m + 0.3, g + 0.3, 0.35, o);
      let _ = Math.max(3, Math.round((t.floors || 90) / c)),
        y = (l - 0.7) / _;
      for (let I = 1; I < _; I++)
        i.box(
          "metal",
          p,
          x,
          v + 0.35 + I * y,
          m + 0.12,
          g + 0.12,
          0.12,
          fe(o, 0.8),
        );
      if (e > 1) {
        for (let I = 0; I <= Math.round(m / 3); I++) {
          let w = p - m / 2 + (I * m) / Math.round(m / 3);
          for (let S of [x - g / 2, x + g / 2])
            i.beam("metal", [w, S, v + 0.35], [w, S, v + l - 0.35], 0.09, o);
        }
        for (let I = 0; I <= Math.round(g / 3); I++) {
          let w = x - g / 2 + (I * g) / Math.round(g / 3);
          for (let S of [p - m / 2, p + m / 2])
            i.beam("metal", [S, w, v + 0.35], [S, w, v + l - 0.35], 0.09, o);
        }
      }
      i.proxyPart(
        Fr("rect", m, g).map(([I, w]) => [I + p, w + x]),
        v,
        v + l,
        t.glass,
      );
    }
  }
  function H0(i, t, e) {
    let n = {
      shape: "rounded",
      form: "straight",
      widthM: 36,
      depthM: 30,
      height: 100,
      floors: 28,
      cornerRadius: 0.14,
      glass: "#779ca8",
      slab: "#e8e7e0",
      frame: "#bcc6c8",
      accent: "#b1a28a",
      ...i,
      economy: e,
    };
    if (
      (!n.podiumFloors &&
        !n.openGround &&
        !["bay-villas", "villa17", "42-pine"].includes(n.slug) &&
        ((n.podiumFloors = 1),
        (n.podiumWidthFactor = n.podiumDepthFactor = 1),
        (n.podiumShape = n.shape)),
      n.towers?.length > 1 && !n.filed && !n.noBase && !n.podiumWidthM)
    ) {
      let f = (g) => {
          let v = n.towers.flatMap((_) => {
            let y = (_.rotation * me) / 180 || 0,
              I =
                (Math.abs(Math.cos(y)) * (g ? _.depthM : _.widthM) +
                  Math.abs(Math.sin(y)) * (g ? _.widthM : _.depthM)) *
                0.5,
              w = (g ? _.y : _.x) || 0;
            return [w - I, w + I];
          });
          return [
            (Math.max(...v) + Math.min(...v)) / 2,
            Math.max(...v) - Math.min(...v),
          ];
        },
        [u, p] = f(0),
        [x, m] = f(1);
      (n.podiumX = u),
        (n.podiumY = x),
        (n.podiumWidthM = Math.max(
          p + 0.7,
          n.widthM * (n.podiumWidthFactor || 1),
        )),
        (n.podiumDepthM = Math.max(
          m + 0.7,
          n.depthM * (n.podiumDepthFactor || 1),
        ));
    }
    let s = new ph(n);
    if (n.slug === "waldorf-astoria-residences-miami") sw(s, n, t);
    else if (["bay-villas", "villa17"].includes(n.slug)) jb(s, n, t);
    else if (n.slug === "delano-residences-miami") Qb(s, n, t);
    else if (n.slug === "mercedes-benz-places-miami") tw(s, n, t);
    else if (["42-pine", "alchemy-wynwood-residences"].includes(n.slug))
      nw(s, n, t);
    else {
      !n.noBase && !n.separate && zs(s, n, t);
      for (let u of n.annexes || [])
        zs(
          s,
          {
            ...n,
            widthM: u.w,
            depthM: u.d,
            annex: !0,
            podiumH: u.h,
            terraceGarden: !1,
            podiumShape: "rounded",
            podiumFloors: Math.max(
              1,
              Math.round(
                u.h /
                  (n.height /
                    Math.max(2, n.floors || Math.round(n.height / 3.5))),
              ),
            ),
            podiumWidthM: u.w,
            podiumDepthM: u.d,
            podiumX: u.x,
            podiumY: u.y,
          },
          t,
        );
      let f = n.towers?.length
        ? n.towers
        : [{ x: 0, y: 0, widthM: n.widthM, depthM: n.depthM, heightRatio: 1 }];
      n.form === "pinwheel" &&
        f.length === 1 &&
        (f = [
          {
            x: -n.widthM * 0.35,
            y: -n.depthM * 0.25,
            widthM: n.widthM * 0.58,
            depthM: n.depthM * 0.6,
            heightRatio: 0.82,
            rotation: -25,
          },
          {
            x: n.widthM * 0.28,
            y: -n.depthM * 0.1,
            widthM: n.widthM * 0.6,
            depthM: n.depthM * 0.6,
            heightRatio: 1,
            rotation: 25,
          },
          {
            x: 0,
            y: n.depthM * 0.36,
            widthM: n.widthM * 0.58,
            depthM: n.depthM * 0.6,
            heightRatio: 0.9,
            rotation: -25,
          },
        ]);
      for (let u = 0; u < f.length; u++) {
        let p = f[u],
          x = { ...(p.profile || {}) };
        n.separate &&
          zs(
            s,
            {
              ...n,
              podiumX: p.x,
              podiumY: p.y,
              podiumWidthM: p.widthM + 1,
              podiumDepthM: p.depthM + 1,
            },
            t,
          ),
          n.slug === "woma-wynwood" &&
            ((x.slab = ["#b8543e", "#243b49", "#bb8a36"][u]),
            (x.frame = x.slab),
            (x.masonry = !0),
            (x.grid = 4),
            (x.form = "straight")),
          la(s, { ...n, ...x }, p, t);
      }
      if (n.slug === "faena-residences-miami" && f.length > 1) {
        let u = f[0],
          p = f[1],
          x = n.height * 0.86,
          m = Math.abs(p.x - u.x) + (u.widthM + p.widthM) * 0.38;
        for (let g = 0; g < 3; g++)
          s.box(
            g === 1 ? "glass" : "accent",
            (u.x + p.x) / 2,
            (u.y + p.y) / 2,
            x + g * n.height * 0.018,
            m,
            Math.min(u.depthM, p.depthM) * 0.7,
            n.height * 0.018,
            Ot(g === 1 ? n.glass : n.accent),
          );
      }
    }
    iw(s, n, t);
    let r = 0;
    for (let { positions: f } of Object.values(s.groups))
      for (let u = 2; u < f.length; u += 3) r = Math.max(r, f[u]);
    if (r > 0 && Math.abs(n.height - r) > 0.001) {
      let f = n.height / r;
      for (let { positions: u, normals: p } of Object.values(s.groups))
        for (let x = 2; x < u.length; x += 3) {
          (u[x] *= f), (p[x] /= f);
          let m = Math.hypot(p[x - 2], p[x - 1], p[x]);
          for (let g = x - 2; g <= x; g++) p[g] /= m;
        }
      for (let u of s.proxy) (u.base *= f), (u.height *= f);
      s.storey && (s.storey = { ...s.storey, base: s.storey.base * f, height: s.storey.height * f });
    }
    let o = {
        metal: "frame",
        // railings and pools keep their own materials (Dec 2026): merged into the window glass they hid the balconies
        lit: "lobby",
        landscape: "ground",
      },
      a = {};
    for (let [f, u] of Object.entries(s.groups)) {
      let p = o[f] || f;
      if (!a[p]) {
        a[p] = u;
        continue;
      }
      for (let x of ["positions", "normals", "colors"])
        for (let m of u[x]) a[p][x].push(m);
    }
    let c = Object.fromEntries(
        Object.entries(a).map(([f, u]) => [
          f,
          {
            positions: new Float32Array(u.positions),
            normals: new Float32Array(u.normals),
            colors: new Float32Array(u.colors),
          },
        ]),
      ),
      l = 0,
      h = [1 / 0, 1 / 0, 1 / 0],
      d = [-1 / 0, -1 / 0, -1 / 0];
    for (let f of Object.values(c)) {
      l += f.positions.length / 9;
      for (let u = 0; u < f.positions.length; u++) {
        let p = u % 3;
        (h[p] = Math.min(h[p], f.positions[u])),
          (d[p] = Math.max(d[p], f.positions[u]));
      }
    }
    return {
      groups: c,
      storey: s.storey || { base: 0, height: 3.4, band: [0.9, 0.9, 0.88] },
      triangles: l,
      bounds: { min: h, max: d },
      proxy: s.proxy,
    };
  }
  function W0(i, { detail: t = 2 } = {}) {
    i = U0(i);
    let e = (i.towers?.length || 1) * i.floors,
      n = t === 1 || e > 105 || i.slug === "mercedes-benz-places-miami",
      s = H0(i, t, n);
    return t === 2 && s.triangles >= 4e4 && !n ? H0(i, 2, !0) : s;
  }

export const buildTower = W0;
export function serializeTower(model){return {...model,groups:Object.fromEntries(Object.entries(model.groups).map(([key,g])=>[key,Object.fromEntries(Object.entries(g).map(([k,a])=>[k,Array.from(a)]))]))}}
