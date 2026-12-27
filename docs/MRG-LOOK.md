# The MRGNYC look (branch `mrgnyc-look`)

A second design for the whole site, in the style of MRGNYC and Miami Realty Group. Page text, titles, addresses, structured data and prices are the same as on `main`.

- `src/app/mrg.css`: loaded last. It recolors and reshapes the markup that `globals`, `gpt`, `biscayne` and `next` style. Every rule starts at `.mrg` on `<body>`. Page colors are set per page class (`.p2`, `.p8`, …) near "Every page opens on its own color".
- `src/lib/place-colors.ts`: the color of each neighborhood, used for its page, its tiles and its projects.
- `src/components/place/PlaceStage.tsx`, `src/app/place.css`, `public/place/`: the 3D models on project, area and existing-building pages. Real shapes from OpenStreetMap through OpenFreeMap: no key, no cost, but the credit line must stay. Google is not used here. The code is shared with the Miami Realty Group site (`public/_mrg/place`).
- `src/lib/area-outlines.json`: the drawn outlines of the areas.
- `src/components/home/YearByYear.tsx`: the skyline that grows as you scroll. The 60 tallest towers that have a drawing and a completion year.
- `src/components/layout/`: header, footer and mark. The header takes its own space (`--head-all`), so the older `pt-14` classes on pages are switched off in `mrg.css`.
