# Miami project models

The December 2026 map snapshot contains 172 active listings and 109 construction profiles. A development may have several towers. Three other archived listing profiles remain in the JSON and are deliberately excluded by the live map join. The surrounding context layer is unchanged.

## Where to edit

* Keep stable slugs in public/tower-models.json and public/construction-models.json. The original records remain intact for refreshes. The keyed changes in src/components/world/arch/revisions.js survive those refreshes. Unknown profiles use their supplied dimensions.
* The listing turntable, the construction turntable and the two map views share the same geometry. profiles.ts resolves the project and fits applicable volumes from /api/tower-detail. The model anchor is the map centre of the project or fitted tower group. It approximates the centre of a lot unless a parcel is documented.
* Use towerGeometry.js for shared construction methods. The worker runs this path with detail 1 for distant views and 2 for close views. The main thread places the returned buffers. Keep plate geometry in local metres, X east, Y north, Z up. assemble.ts converts to Three.js coordinates for previews and can apply the site bearing. The map applies that bearing itself.
* Waldorf and Faena have dedicated meshes in waldorf.js and heroModels.ts. They use Three.js axes directly. Faena faces 165 degrees. Waldorf includes its lot bearing. model.revisions should never rotate the latter a second time.
* The seven finishes in finishes.js are glass, slab, frame, accent, stone, lobby and ground. Paving, water, landscaping and lighting differences use vertex colours. Keep new geometry texture-free.

## Source quality

The existing map catalogue, project media, construction sources in data/construction.json, docs/model-shape-checks.md and the named drawing records in /api/tower-detail are the primary project index. The geometry is illustrative. The 21 matching drawing records include 19 envelope fits, the bespoke Waldorf parcel and the Midtown Park master plan. Only the Proper residence is shown at Midtown Park. The envelope fit simplifies setbacks and does not reproduce every floor plan.

Examples of design references include [Waldorf](https://www.waldorfastoriamiami.com/), [Faena](https://www.faena.com/residences/miami-river), [Ziggurat](https://allenmorris.com/portfolio/ziggurat/), [Vita](https://www.vitagroveisle.com/project), [Midtown Park](https://www.midtownparkbyproper.com/), [Ocean House](https://www.desimone.com/projects/ocean-house-surfside), [The HueHub](https://thehuehub.us/articles-pdf/08.04.2025_MFE_Online_HueHub.pdf), [ALINA](https://eladnational.com/alina/), [Okan](https://www.thorntontomasetti.com/project/okan-tower) and [888 Brickell](https://dolcegabbanaresidencemiami.com/design/).

The floor counts and heights are model inputs. Some are extrapolations, and some records use a height above sea level. Do not use these as surveyed heights. Site details, glass colours and offsets are artistic estimates unless dimensioned. Permit-only entries have no confirmed exterior. Leave them labelled as illustrative. Verify updated plans for Viceroy Aventura and the storey count at Surf Row before using their dimensions in sales material.

## Verification

Run `npm run typecheck` and `node --import tsx --test tests/*.test.ts` from the repository root. The geometry tests exercise both levels of detail, finite attributes, finish names, nominal heights and the 40,000 triangle ceiling. Inspect the construction and development routes, the two map modes, day and night, selection, low zoom fallback and a narrow viewport in a configured preview before publishing. Existing editorial and social thumbnails are separate static assets.
