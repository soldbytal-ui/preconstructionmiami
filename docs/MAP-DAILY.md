# Daily 3D map work

Tal, 24 Dec 2026: "set up a daily task to work on the 3D map functions, speed, etc. With of course making sure we're not using too much google api credits and will cost $$". Daily at 06:10 Toronto. The 3-hourly site rounds keep doing towers and SEO; this one is only about how the map works and how fast it is.

## Google spending rules
- One billed request = one opening of the 3D city (covers about 3 hours of tiles). Tiles themselves are not billed. 1,000 openings a month free, then about $6 per 1,000 (checked 22 Dec 2026).
- **Autopilot opens the live 3D city only through `scripts/live-map.js`**: it logs each opening in `data/google-map-openings.csv` and refuses after 3 a day or 60 a month, all rounds together. Commit the CSV. Never raise the limits, edit the CSV or go around the script without Tal's say-so. At most one opening per 15 minutes (Vercel's bot check).
- Everything else is tested on the local build with the fictional tile city, which costs nothing.
- No change may raise billed requests per visit: one per map start, no automatic start for crawlers, no start on listing pages before the visitor reaches the map, no second start when switching maps or listings. Check `realCity.ts` and `CityMap.tsx` for this in every change that touches them. If live-map.js reports more than 1 billed request in an opening, fixing that comes first; if the last deploy caused it, revert it.
- No new paid Google service, no quota or billing change, no new key: ask Tal. Street View and Places field masks stay as they are.
- The workspace cannot see Google's bill. The true count is in Google Cloud > Google Maps Platform > Metrics. Never state a visitor count or a cost that was not read there or measured.
- Google trial ends about 21 March 2027. During it nothing is charged. If Tal upgrades, the daily quota for 3D Tiles root requests should be set to about 30 the same day (30 x 31 = 930, inside the free 1,000). Remind him in early March.

## Each day
1. Reschedule tomorrow. Pull main; confirm Supabase answers; `node scripts/live-map.js --status`; read the end of docs/autopilot-log.md.
2. Pick ONE item from the list below (or something Tal has reported, which goes first). Alternate speed and functions.
3. Measure before, build, measure after with the same test. No improvement or worse: do not ship; log what was tried.
4. Check at 1440 and 390: no page errors, all three maps (3D city first, Map, Satellite), search, tower cards, switching listings, double-click move, sign-up form (leads intercepted). tsc, npm test, chk.js.
5. Push, confirm the deployment, then at most one counted live opening when the change can only be judged on Google's real tiles.
6. Log it; tell Tal in 3 to 5 lines: what changed, before and after numbers, Google openings used by us today and this month.

Never remove a map or feature without asking. This workspace draws in software, so its frame rates do not represent real devices: compare download size, request counts, time to first towers, triangles and draw calls instead.

## List
Speed
- Count map openings by visitors on our side. Looked at 27 Dec: Vercel keeps no usable logs on this plan and there is no table for it, so it needs Tal's yes to one small new table (`map_openings`: day, page, count).
- Measure loading with scripts/city-speed (fictional city, no Google cost).
- Done 29 Dec: a tower's code is fetched only when that tower is about to be shown (`arch/heroIndex.ts`). Never import `arch/heroModels.ts` (all of them at once) from a page or a map. Measure with `scripts/city-speed/start.js`. Next here: what else sits in the 445 KB before the city starts (three.js is 169 of it).
- Done 1 Jan: other pages and the footer picture no longer compete with the city at the start (`prefetch={ahead}` in Navbar.tsx, `LateImg.tsx`). New links on the map page need `prefetch={false}`.
- Towers: triangles, draw calls and memory with many hand-built models near; light versions for the first seven (Faena, Waldorf, Mercedes, Villa Miami, Aria, Casa Bella, Delano).
- Done 25 Dec: the 3D city rests when left alone (`resting` in realCity.ts). Anything new that moves on its own must call `wake()`. Done 27 Dec for Map, Satellite and Night too (`whenWatched` in map/watched.ts): anything new that moves on its own there must use it.
- Phone profile: memory, tile detail, and a speed budget later rounds must not break.
Functions
- Done 26 Dec: "Fly around" button (`spin` in realCity.ts).
- Done 31 Dec: hours of direct sun while standing on a floor (`lib/sun.ts`), by floor and direction, with shade from the towers named on the map.
- Done 2 Jan: keyboard control of the 3D city (`kd` and `press` in realCity.ts): arrows move, Shift + arrows turn and tilt, + and − zoom, Enter opens the tower nearest the middle, Esc closes it or steps back from a floor. Check with `scripts/city-speed/keys.js` (fictional city). "Circle this tower" was already there: it is the Fly around button.
- Done 28 Dec: search by street address, any word order, and one typing slip (`lib/place-search.ts`, both map screens, nothing extra downloaded). Still open: a building's registered name, which needs a file of those names first.
- Easier moving around on touch screens.
- Keyboard: Tab through the tower names on the map (they are left out of the Tab order now because there can be dozens).
- Labels: fewer overlaps in Brickell and Downtown.

### 30 December 2026: other proposed towers
112 offices, rentals and other proposals now stand in the 3D city (`RealSite.other`, `others(on)` in realCity.ts; lots in `public/construction-models.json`). Details in docs/autopilot-log.md.
