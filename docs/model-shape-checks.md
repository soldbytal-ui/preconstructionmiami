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
| JEM Private Residences (second pass) | Stepped at half height, upper mass too narrow | Step at three-fifths, upper mass about 72% wide |
| HUB Miami (second pass) | No end frames | White frame with zigzag brace on each narrow end |
| 36 profiles with `setbacks` or `terraced` form | Walls leaned inward at every step (read as a mansard on low buildings) | Builder: each storey keeps its own plan, steps show as ledges |

## Flagged for a second look (one image was not enough to change the model)

- Colour: Shorecrest (white-framed in the rendering, dark glass in ours), Viceroy Residences Aventura (charcoal
  frame vs blue glass), Shoma Bay (bronze frames vs blue-grey).
- Form: Olara (two joined towers more clearly split in the rendering), Vita at Grove Isle (one even crescent vs
  three stepped pieces), Ziggurat (taller planted stepped block vs two low bars), Surf Row Residences (lower in
  the rendering), NoMad Wynwood (arched frame at the corner only, ours repeats it along the street).
- From the second pass: 38 West Eleventh (stacked white balconies on the narrow face, ours flush glass),
  Millux Place Miami (rendering is a narrow, tall tower with a planted wall; ours is a squat 8-storey box;
  the listing's floor count may also be low).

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

## Second pass (5 Dec): the 63 checked against their own galleries

Each listing's gallery (already on our storage) was searched for a full-building view. 26 of the 63 had one:
22 agree, 2 corrected (JEM, HUB Miami), 2 flagged (38 West Eleventh, Millux Place). Sheets:
`cmp/pass2-*.jpg`, gallery contact sheets `p2/p2-*.jpg`.

Still no building view anywhere in the listing (37): Cipriani, 619 Brickell by Nobu, Baccarat, Legacy, Five
Park, Viceroy Brickell, One Twenty Brickell, Cove, Icon Beach, Palm Tree Residences, District 225, The Crosby,
Continuum Club, Sage Intracoastal, Four Seasons Coconut Grove, Ritz-Carlton West Palm Beach, Midtown Park, ELLE
Residences, ONE W12, Rivage Bal Harbour, Four Seasons Fort Lauderdale, Season One Brickell, Tula Residences,
Gaia Residences Hollywood, Avenia Aventura, NoBe PARC, Bungalow East, Cassia Residences, The Avenue Coral
Gables, THE WELL Bay Harbor Islands, Ella Miami Beach, Alhambra Parc, THE WELL Coconut Grove, The Lincoln
Coconut Grove, Botanic Residences, DUOS Wynwood, Bay Villas.

Galleries that carry stock lifestyle pictures rather than the project: Viceroy Brickell, Sage Intracoastal,
Rivage Bal Harbour, THE WELL Bay Harbor Islands, THE WELL Coconut Grove. Ella Miami Beach has illustrations only.

## Lead-image swaps already possible from the gallery (needs Tal's approval: listing data)

ORA by Casa Tua (#3), The Residences at Mandarin Oriental (#1), JEM (#6), St. Regis Sunny Isles (#1), Lilli
(#1), Edge House (#1), Andare (#1), 501 First (#4), 38 West Eleventh (#1), HUB Miami (#4), 600 Miami
Worldcenter (#2), Smart Brickell III (#2), Banyan Tree West Palm Beach (#1), Shore Club Private Collection (#1),
Palma Miami Beach (#2), Cora Merrick Park (#1), Rosewood Residences Hillsboro Beach (#0), Residences at The Boca
Raton (#0), Millux Place (#0), Bay Harbor Towers (#3), Twenty Sixth & 2nd (#3), 42 Pine (#1), The Village at
Coral Gables (#1). Numbers are the image's position in the listing's gallery.

## Not in this pass

29 listings have a model but no usable main image, including the two with blank placeholder files (72 Carlyle
Miami Beach, Smart Brickell II) and the eight with none (see the 4 Dec 5:30 pm log entry).

## Everything else

Agreed with its main image in overall form at the time of the check.

## Third pass (8 Dec): official developer sites for the 37 without a building view

Official sites confirmed in the website audit were searched for a full-building rendering (viewed for comparison
only; nothing copied to our storage). 20 sites tried; only 2 show the whole building, the rest show interiors,
terraces or skyline views.

- ELLE Residences: form agrees (slender shaft on a four-level podium). Colour corrected: whiter slab bands and
  frame, paler grey-green glass, as in the official hero image.
- Cove Miami: form agrees (slender banded tower on a broad waterfront podium). The only official exterior is a
  sunset view, which tints everything rose, so colour is left as is until a daylight view appears.

Still no full-building view on the official site: Cipriani, Viceroy Brickell, Icon Beach, Alhambra Parc, Four
Seasons Coconut Grove, Baccarat (aerial only), Continuum, Four Seasons Fort Lauderdale, Gaia, Midtown Park, One
Twenty Brickell, Ritz-Carlton West Palm Beach, Season One; The Crosby, Tula and Avenia publish no share image.
