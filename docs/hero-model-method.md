# Hand-built tower models: the method

Worked out on Faena Residences Miami (branch `hero-faena`). Use it for any tower that deserves more than the
generated model. All models are illustrations, not surveyed geometry, and are labelled that way on the site.

## Steps

1. **Read before measuring.** Find the architect's or developer's description of the form (plan shape, how many
   towers, how they relate, what joins them). A single rendering misleads: Faena's "sloping roofs" were
   perspective, and the design only made sense once the published description said two angled towers and a
   wedge-shaped bridge. Use public pages only.
2. **Measure the rendering.** Fix a scale from the known height, then take widths, the gap, podium height, lit
   levels and bridge levels in metres. Sample real colours from the picture: cool glass, warm glass, slab edge,
   soffit, accents.
3. **Draw the floor plan, not the elevation.** One plan per tower as a list of points in metres. Everything else
   (slabs, glass, rails, roof) comes from that plan through `heroKit.ts`.
4. **Build with the kit** (`src/components/world/arch/heroKit.ts`):
   - `roundCorners`, `offsetPlan`, `mirrorX` for plans;
   - `walls` for glass (metric UVs, pick faces by direction so warm and cool glass share a plan);
   - `slab` with a separate shaded underside; glass set 2.4 m behind the slab edge so floors read at map distance;
   - `facadeTexture` for glazing with floors, mullions, blinds and lit panes (`even` for calm, evenly lit faces);
   - `toGeometry(buf, shade)` to lighten glass with height.
5. **Check against the rendering from a matched camera** (river level, looking up) and from the side and above,
   in the standalone renderer, before touching the map. Fix shape first, then colour, then detail.
6. **Place it.** Add the model to `HERO_MODELS` and its compass bearing to `HERO_FACING`. Confirm on the map that
   it faces the right way and does not stand inside a neighbouring building.

## What made the biggest difference

- Getting the plan right mattered more than any surface detail.
- Dark, saturated glass against light slab edges; pale glass looks washed out on the map.
- Shaded slab undersides, which give depth from below.
- A warm face and a cool face, and one or two lit amenity levels.
- On the map, hand-built geometry must have its triangle winding reversed (done in `archLayer.ts`); before that
  fix the first trial was drawn inside out.

## Carrying it to the generated models

Done on 21 Dec 2026: `arch/towerFinish.ts` holds the one set of materials every generated model wears. Improve the look
there once and it reaches the map, the project pages and the skyline pictures. Curved plates, rounded slab edges, palms
and reflections for hand-built towers are in `arch/heroSurface.ts`; add such models to `HERO_REFLECT`.
Shape errors still need per-project work, following steps 1 to 3. Confirm which side is the front from floor plans or
a dated description before setting `HERO_FACING`.
