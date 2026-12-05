# 3D model shape checks: results of the first full pass

3 to 5 Dec 2026. Every project that has both a model and a main image (146) was rendered beside its main image
and compared for overall form, by height, in batches of 12 (`/home/claude/work/i2t/cmp/run.py`, sheets in
`cmp/sheet-<offset>-<n>.jpg`). Round-by-round notes are in `docs/autopilot-log.md`.

## Corrected

| Project | What was wrong | Fix |
|---|---|---|
| The Residences at 1428 Brickell | Waving, balconied tower; design is a straight glass shaft | Straight, flush glass, vertical fins |
| Midtown Park Residences | Same stray wave setting | Straight |
| Lofty Brickell | Large oval floating on the facade | Removed |
| Glass House Boca Raton | Punched frame grid; design has white wraparound slab bands | `grid` removed |
| Arbor Coconut Grove | Arched portals; design has square-headed bays | `portalFlat` |
| 36 profiles with `setbacks` or `terraced` form | Walls leaned inward at every step (read as a mansard on low buildings) | Builder: each storey keeps its own plan, steps show as ledges |

## Flagged for a second look (one image was not enough to change the model)

- Colour: Shorecrest (white-framed in the rendering, dark glass in ours), Viceroy Residences Aventura (charcoal
  frame vs blue glass), Shoma Bay (bronze frames vs blue-grey).
- Form: Olara (two joined towers more clearly split in the rendering), Vita at Grove Isle (one even crescent vs
  three stepped pieces), Ziggurat (taller planted stepped block vs two low bars), Surf Row Residences (lower in
  the rendering), NoMad Wynwood (arched frame at the corner only, ours repeats it along the street).

## Could not be checked: the main image is not a view of the whole building (63)

These need an official full-building image. The same image would make a better lead picture for the listing.

ORA, Cipriani, 619 Brickell by Nobu, Mandarin Oriental, Baccarat, JEM, St. Regis Sunny Isles, Legacy, Lilli,
Edge House, Andare, Five Park, Viceroy Brickell, 501 First, 38 West Eleventh, HUB Miami, One Twenty Brickell,
Cove, Icon Beach, Palm Tree Residences, District 225, The Crosby, Continuum Club, 600 Miami Worldcenter, Sage
Intracoastal, Four Seasons Coconut Grove, Edgeworth, Mr. C West Palm Beach, Ritz-Carlton West Palm Beach,
Midtown Park, ELLE Residences, Smart Brickell III, Banyan Tree West Palm Beach, ONE W12, Rivage Bal Harbour,
Four Seasons Fort Lauderdale, Season One Brickell, Tula Residences, The Residences at Shell Bay, Gaia Residences
Hollywood, Avenia Aventura, Shore Club Private Collection, Palma Miami Beach, NoBe PARC, Bungalow East
Residences, Cora Merrick Park, Cassia Residences, The Avenue Coral Gables, Rosewood Residences Hillsboro Beach,
THE WELL Bay Harbor Islands, Residences at The Boca Raton, Ella Miami Beach, Alhambra Parc, Millux Place Miami,
THE WELL Coconut Grove, The Lincoln Coconut Grove, Bay Harbor Towers, Twenty Sixth & 2nd Wynwood, 42 Pine,
Botanic Residences, DUOS Wynwood, The Village at Coral Gables, Bay Villas.

## Not in this pass

29 listings have a model but no usable main image, including the two with blank placeholder files (72 Carlyle
Miami Beach, Smart Brickell II) and the eight with none (see the 4 Dec 5:30 pm log entry).

## Everything else

Agreed with its main image in overall form at the time of the check.
