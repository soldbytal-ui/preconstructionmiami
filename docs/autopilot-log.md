# Autopilot log

Short entries, newest last. The backlog and rules are in the project doc "3D map autopilot - backlog and log".

## 28 Nov 2026 (evening)
- Rounds moved from daily to every 3 hours after Tal objected to the gap.
- Lead form: time limits on database steps, email copy when a lead cannot be saved, honest message to the visitor; then a ready-written email link as the no-cost fallback (Resend quota is full). Contact address corrected to contact@ in three places.
- Building profiles: 139 added from the state condo registry and county footprints, then 205 more through county condo address records. 382 in total. County heights not published (some are podiums).

## 29 Nov 2026, 12:20 am round
- Shipped: /buildings now has search, an area filter with counts and a sort (most residences, A to Z, tallest). Intro and page title rewritten to match what the profiles actually hold. Checked at 1440 and 390: 382 rows, search and filter work, no errors, no sideways scroll.
- Idea from research (competitor building directories lead with price per square foot history and side-by-side building comparison): add "compare buildings" and a price history per building once IDX sold data flows. Added to backlog.
- Next: verified heights and year built for the new profiles; "finished buildings nearby" on each new-project page.

## 29 Nov 2026, 3:20 am round
- Facts added to 15 building profiles (height, storeys, year built) from Wikipedia's list of tallest buildings in Miami and from Wikidata, each matched by position and name; only empty fields were filled, source link added, backup kept. Marquis now shows 214 m, not the county's podium figure.
- Yield was low: those two sources cover about 120 Miami buildings and most of ours are not in them. The county parcel record has no year built for condo towers. A broader source is needed for the other ~330 (candidates: CTBUH Skyscraper Center pages, individual Wikipedia articles, city building permits).
- Idea: Wikidata also has coordinates for towers we have no profile for; use it to find gaps in Brickell and Downtown.
- Next: tower realism on the 3D map (slab towers), then "finished buildings nearby" on project pages.

## 29 Nov 2026, 6:20 am round
- Shipped: a project that has since been built was being swallowed by the base map's own plain block on the same spot (Aria Reserve North showed only its roof). The map now hides a tall base-map building wherever it contains a project's position, on every 3D view, automatically.
- Recipes from official renderings: Aria Reserve North (rounded ends, white balcony bands, grey-blue glass; was tan and square) and Faena Residences Miami (dark blue glass, pale balcony bands). Backup in work/backup_massing_20261129.json.
- Looked at the main image of the eight tallest slab towers: only two show the tower. ORA, 1428 Brickell, JEM, Viceroy Brickell, HUB and One Twenty show interiors, views or the podium, so their recipes need a gallery image that shows the whole building. 106 slab towers remain.
- Not possible with the current tower generator: Faena's bridge between the two towers, Aria's slanted top.
- Idea: several "new projects" are finished (Aria Reserve, per Wikipedia's 2025 completion). Audit statuses against completion sources and move finished ones to building profiles.
- Next: "finished buildings nearby" on project pages; status audit.

## 29 Nov 2026, 9:20 am round
- Shipped: every new-project page now has "Finished condo buildings near <project>": up to six building profiles within a ten-minute walk, nearest first, with year built, storeys, residences, walking minutes and street address, each linking to its profile. Shown only when at least two are nearby. Checked on ORA, Waldorf Astoria, Bentley Residences and Villa17 at 1440 and 390: six cards each, no errors, no sideways scroll.
- Why: it links the 100-odd project pages to the 382 building profiles (which had few inbound links), and it is the slot where resale prices will sit once IDX arrives.
- Idea (own, not from outside research this round): once IDX sold data flows, show each nearby building's recent price per square foot beside the new project's asking price per square foot.
- Next: status audit of "new projects" that are already finished (report to Tal before changing listings); then facts for the remaining ~330 profiles.

## 29 Nov 2026, 12:26 pm round
- Status audit (read only, nothing changed in the database). 175 projects: 19 already marked completed and handled correctly across the site. Five are marked "near completion" with a 2025 date that has passed: The Crosby, La Baia Bay Harbor, District 225, 42 Pine, Indian Creek Residences.
  - The Crosby: finished. Several third-party sources (rehubmiami guide citing MLS year built 2025 and resales through 2026; a broker page citing a certificate dated 20 March 2026).
  - E11EVEN Hotel & Residences (ours: near completion, 2026): rehubmiami cites a City of Miami temporary certificate of occupancy of 7 May 2026 and closings from March 2026.
  - 42 Pine: sources disagree (one says delivered 2024, one says under construction in Nov 2026). Indian Creek Residences: one source says sold out, no closings as of Oct 2026, so not finished. District 225 and La Baia: nothing conclusive found.
  - Statuses left as they are; reported to Tal. A city permit record would be the clear source.
- Shipped: a completion date that has already passed is no longer shown as an estimate. On an unfinished project with a past year, the project page, listing cards, map card and 3D map card now say "Originally due 2025" / "Was due 2025"; completed projects say "Completed" instead of an estimated year; the "also due in 2025" comparison line is dropped for past years. One helper (completionInfo in src/lib/utils.ts). Checked at 1440 and 390 on Crosby, Aria Reserve North and ORA, /new-condos and the 3D map: no errors, no sideways scroll, tests pass.
- Idea from research: competitor guides answer "is X finished?" with the city's temporary certificate of occupancy date and recorded deed counts. City of Miami and county permit data are public; a periodic check could flag projects whose certificate has been issued so statuses stop going stale.
- Next: facts for the remaining ~330 building profiles (broader source), or tower recipes from gallery images.

## 29 Nov 2026, 3:28 pm round
- Building facts, dead end recorded: the county parcel layer has no unit records for condo towers (only the reference folio, year built 0), and the county property-search lookup sits behind a bot check, which we do not work around. Year built for the ~330 profiles needs another source (city certificate-of-occupancy records, or IDX year built when it arrives).
- Shipped: the chat "Connect me with an agent" form and the floor-plan gate no longer report success when the lead was not saved. Both now check the answer; on failure the chat shows "We could not record your details just now" with a ready-written email to contact@, and the floor plans still open but with the same note. Tested with the save call mocked to fail and to succeed (no test leads written), 1440 and 390: correct message each way, no errors, no sideways scroll.
- Found, not yet fixed: floor plans on 30 projects are PDF links on a third-party broker site (e.g. miamiresidential.com) placed in image tags, so they show as broken images, and they are not on our storage. Next round: show PDFs as "open floor plan" links instead of broken images; the source question goes to Tal.
- Idea: IDX records carry year built, storeys and unit counts per listing; when the feed arrives, fill empty building-profile facts from the most common value across a building's listings.
- Next: floor-plan PDF display fix.

## 29 Nov 2026, 6:29 pm round
- Shipped: floor plans that are PDFs (or other non-image links) are no longer put in image tags. They now show as a list of "Floor Plan N, PDF, opens in a new tab" links; only real pictures go in the grid and lightbox. 54 of the 99 floor-plan entries are not pictures. Checked on 600 Miami Worldcenter (5 PDF links, no broken images) and 72 Carlyle (1 PDF link + 1 picture) at 1440 and 390: no errors, no sideways scroll.
- Source audit of floor plans, for Tal: 99 entries on 30 projects. Only 8 are on our own storage (1 project). 2 are on developer sites (casabellaresidences.com, covemia.com). The rest are hotlinked from broker and listing sites: miamiresidential.com (43), condoblackbook (14), miamiresidence.com (7), miamicondoinvestments.com (7), condosandcondos.com (8), others (10). These do not meet the "official source, own storage" rule. Left in place pending his decision.
- Idea from research: Mapbox announced modular rendering for GL JS with a smaller download (their blog claims up to 27%). We are on mapbox-gl 3.20.0; check whether an upgrade applies to our react-map-gl setup and measure the 3D map's load before and after.
- Next: tower recipes from gallery images, or the Mapbox upgrade test on a branch.

## 29 Nov 2026, 8:51 pm: GPT's tower models merged into the 3D map (Tal's request)
- Tal sent the ChatGPT Sites export (separate Vinext/MapLibre app, 175 "rendering-informed" tower profiles + a geometry builder). Not merged wholesale; taken from it:
  - `src/components/world/arch/towerGeometry.js` (their builder, unchanged apart from the earcut import), `arch/earcut.js` + licence, `public/tower-models.json` (profiles, trimmed of fields we do not use).
  - New `src/components/world/archLayer.ts`: our own Mapbox custom layer for them. Their renderer was written for MapLibre and never run with WebGL; ported with fixes: the map mirror handled per model (faces and lighting the right way round), real eye position for reflections, sky picture the right way up, sun tied to the Sun study, one model built per frame, fine models only for the selected tower and the nearest few, bounded cache, fewer on phones.
- Behaviour: from zoom 12.2 each project in view is drawn as its model and its plain block is hidden; below that the blocks remain. Towers with a model from filed drawings (Waldorf etc.) keep ours. Clicking and hovering a model works (ray test), stage filter, window view, Satellite and Night all follow. Card shows "As drawn: ..." and the legend says shapes are illustrations, not measured drawings.
- This relaxes the earlier "shapes from data and filed drawings only" rule at Tal's direction; the map now says so.
- Checked (software WebGL): opening view, Brickell, Edgewater, Sunny Isles; Faena, Bentley, Mercedes, ORA, Villa17 selected; click-to-select; Completed filter; Satellite; Night; phone. No page errors. Opening unchanged (layer is added after the first draw): towers ready ~1.06 s desktop and phone.
- Not taken yet, worth doing next: Waldorf Astoria Miami gallery fix (their `content/waldorf-imagery-provenance.json` lists developer PMG and designer BAMO image sources); the model viewer beside the rendering on project pages; ideas from their ocean-blue redesign.
- Known: Villa17's rows sit just off its lot outline; some far towers read pale. Frame rate on real phones not measurable here.

## 29 Nov 2026, 9:30 pm round
- Shipped (data): Waldorf Astoria Residences Miami gallery replaced. The old eight images were hotlinked from another broker's site (newconstructioncondomiami.com). Now four images on our storage: the stacked-cube exterior from developer PMG (propertymg.com) and three interiors from interior designer BAMO (bamo.com), each with its source URL recorded. Image files taken from the ChatGPT export's local copies; its provenance file lists the sources. Old links backed up at /home/claude/work/backup_waldorf_images_20261129.json. The official project site returned a challenge page to GPT, so nothing was taken from it.
- Idea from the export: its catalogue marks six projects without trustworthy photography with an explicit "photography on request" placeholder instead of a doubtful image. Worth doing for ours after an audit of where every main image is hosted.
- Next: audit main images and galleries by host (how many are hotlinked from other brokers), then the model viewer on project pages.

## 30 Nov 2026, 12:32 am round
- Image host audit (read only). Main images: 139 of 175 projects on our storage; 28 hotlinked from other brokers' sites (miamicondoinvestments.com 10, newconstructioncondomiami.com 9, miamiresidential.com 3, condoblackbook 4, condohotelcenter 1, manhattanmiami 1); 8 projects have no main image. Galleries: 700 images on our storage (139 projects), about 240 hotlinked across roughly 28 projects, including junk entries (logos, arrow icons). Cards and heroes already fall back gracefully when an image fails (SafeImage).
- Shipped (data): Millux Place Miami now has 8 images from the official site (milluxplacebrickell.com) on our storage: street view as main, restaurant, lounge, lobby, fitness centre, living room, bedroom, bathroom. Replaces a hotlinked broker main image and a "gallery" of two arrow icons. Official images are only 744 px wide. Old links backed up (/home/claude/work/backup_millux_images_20261130.json).
- Not done: Onda Residences (official site ondaresidences.com has a broken certificate, not bypassed; its existing hotlinked official images are probably failing too). Atelier Residences (official site says "Launching soon", no images).
- Idea: a small admin report page listing projects whose main image is missing or hosted off our storage, so the list shrinks visibly; pairs with the "photography on request" placeholder.
- Next: continue re-hosting from official sites, 2 to 3 projects per round (33 left), starting with those under construction.

## 30 Nov 2026, 3:34 am round
- Shipped (map): each architectural model now stands on the centre of the footprint we already draw for its project, when that is within 150 m of the listing's point (Faena moves about 51 m, ORA about 18 m, most others under 2 m). Added a small diagnostic (`window.__pcmArch.state()`) listing which models are drawn, at which level, and how many are queued.
- Checked: Villa17, Bentley, ORA selected at 1440 and Villa17 at 390; no page errors; ORA confirmed drawn at the fine level on its lot.
- Observed, not fixed: Villa17's rows still sit at the back edge of its lot (the model itself is off-centre, its seat is within 1 m). In the software test browser the models fill in at about one every two seconds; on a real graphics card that is one per frame, but it is not measurable here.
- Idea (from watching the fill-in): build the nearest models in a web worker so even the first neighbourhood appears without any main-thread work; the geometry builder is plain JavaScript with typed arrays, so it can move as is.
- Next: re-host images for 2 to 3 more projects from official sites; then the model viewer on project pages.

## 30 Nov 2026, 6:36 am round
- Shipped (data): two more listings moved from broker-hotlinked images to official ones on our storage, each image with its source URL.
  - Ocean House Surfside: 8 renderings from oceanhouseresidences.com (oceanfront exterior as main). Replaced a screenshot and three images from newconstructioncondomiami.com, one of them a form background.
  - Viceroy Residences Aventura: 6 renderings from developer Related Group's page (relatedgroup.com/properties/viceroy-aventura), tower exterior as main. Replaced 8 hotlinked images.
  - Old links backed up at /home/claude/work/backup_images_20261130b.json.
- Held: La Mare Bay Harbor Islands. The official site (lamarebayharbor.com) covers three collections (Regency, Bay, Signature); our listing's current gallery is the Bay collection and the images I could reach are Regency. Which collection the listing is meant to be is Tal's call.
- Idea: the official Ocean House site publishes floor-plan PDFs per residence; where an official site has them, link those instead of the broker-hosted plans.
- 33 listings still have a missing or hotlinked main image. Next: 2 to 3 more (E11EVEN Residences Beyond, Casa Cipriani, Kempinski), then the model viewer on project pages.

## 30 Nov 2026, 11:05 am: admin sign-in fix and database outage
- Database outage from about 13:25 UTC (data API 504/522, direct connections timing out, Postgres not restarted since 19 Nov); answering again by about 16:00 UTC, flapping in between. Cause not yet found. The model viewer for project pages is held on branch `model-viewer`, untested.
- Tal could not sign in to /admin: the form "just refreshed". Cause: after a successful sign-in the page moved to /admin with a client-side navigation, but the admin frame only checks who is signed in when it first loads, so it still saw nobody and sent him back to the form. Fix: a full page load after sign-in. Tested with a mocked login at 1440 and 390. Admin password was reset to a temporary one at his request.

## 30 Nov 2026, 11:15 am: model viewer on project pages
- Database back from about 15:33 UTC (outage roughly 13:25 to 15:33). pg_stat_activity afterwards: everything idle, nothing stuck; cause still unknown.
- Shipped: "<Project> in 3D" on every project page that has a model: a turnable three.js model (same geometry as the 3D map), built only when it scrolls into view, slow auto-turn that stops on first drag and respects reduced-motion, a caption saying the shape is an illustration, and a link to the tower on the 3D map. Checked on Faena, Bentley and Waldorf at 1440 and Faena at 390: model fits the frame, nothing fetched before scrolling, no errors, no sideways scroll.
- GPT's per-tower design notes turned out to include working notes ("corroborated by...", "current project uses..."); 24 of 175 are now hidden from the map card's "As drawn" line and none are shown in the viewer.
- Admin: Tal signed in with the temporary password after the sign-in fix.

## 30 Nov 2026, 12:40 pm round
- Outage finding. Supabase organisation is on the free plan (smallest shared database). The database is tiny (about 5 MB, 175 projects, 382 buildings) and our queries are cheap (2 to 125 ms on average). During the outage even internal one-line statements took 26 to 94 seconds and 192 statements were cancelled on timeout, with Postgres never restarting: the whole machine was starved, not one bad query. Just before it froze there were bursts of 300 to 400 requests in two minutes from page regeneration. Health checks report no issues now. Instance CPU and memory graphs are only visible in the Supabase dashboard.
- Shipped (site health): pages and listing data are now cached for 30 minutes instead of 5 (16 pages plus the shared database client). Roughly six times fewer database reads for the same traffic. Trade-off: a listing edit takes up to 30 minutes to appear instead of 5. Smoke-tested home, a project, buildings, a building, an area page, blog, the 3D map and its data route: all 200.
- Idea: add an on-demand refresh call (revalidate by path) to the listing pipeline and the admin tower editor, so edits appear at once while the cache stays long; then the cache could go to several hours.
- For Tal: the free database tier is the likely root cause; the paid tier (dedicated small instance) costs money, so it is his decision.
- Next: on-demand refresh; continue image re-hosting (33 left).

## 30 Nov 2026, 3:42 pm round
- Database answering normally (no errors since about 15:33 UTC).
- Shipped (site health): instant refresh after edits, so the 30-minute cache no longer delays them.
  - New `POST /api/revalidate` (paths, or everything when none are given). Allowed for a signed-in admin or for the listing pipeline; the pipeline's token is checked by asking the database's ingest function, so no new secret or environment variable was needed. Rate-limited; it cannot change data.
  - Saving a tower in Admin > Map Towers now refreshes the map's data routes at once.
  - `refresh()` added to the pipeline helper (/home/claude/work/pipeline.py); call it after any listing change.
  - Tested locally: no token 403, wrong token 403, right token 200 for chosen paths and for everything; pages still load.
- Idea: with instant refresh in place, the page cache can be raised from 30 minutes to several hours, cutting database reads further; do it after a day of watching that refresh works on the live site.
- Next: call refresh for the four listings whose images changed; continue image re-hosting (33 left).

## 1 Dec 2026, 10:42 am round (Tal re-sent the round prompt)
- The 6:43 pm round on 30 Nov fired but did not run, so the 3-hour chain broke for about 16 hours; rescheduled first thing (next 18:43 UTC). Only one site-autopilot round is scheduled now.
- Second daily outage: 1 Dec 13:25 to 15:35 UTC, almost exactly the 30 Nov window (13:25 to 15:33). Traffic at the start was low (about 40 requests per 5 minutes); the database logs show nothing triggering it, only statement timeouts. Supabase's status page lists no incidents for 28 Nov to 1 Dec. Revised reading: Supabase's compute docs say the free (Nano) size has shared CPU, up to 0.5 GB memory and a disk IO budget (baseline 5 MB/s, 250 IOPS) that falls back to baseline once spent; a busy morning of page regeneration plausibly spends it. Not proven: the dashboard's IO graphs would confirm it.
- Where the morning's database traffic came from (08:00 to 13:25 UTC): all from our own server. projects 1,725, buildings 843, idx_listings 484, developers 465, neighborhoods 449, blog 140. idx_listings does not exist yet (migration not applied), so every building page made a failing request.
- Shipped (site health):
  - Building pages no longer ask for MLS listings until the feed is configured (BRIDGE_API_TOKEN or IDX_LISTINGS_ENABLED set).
  - Page and data cache raised from 30 minutes to 6 hours (16 pages plus the shared client). Instant refresh was proven on the live site on 30 Nov (pipeline refresh of 6 paths returned 200). Edits through the admin tower editor or the pipeline show at once; edits made directly in the Supabase dashboard can take up to 6 hours.
  - Checked at 1440 and 390: home, ORA, buildings, a building, Brickell area page, blog, 3D map (tower models present): all 200, no page errors, no sideways scroll; refresh endpoint still 200 with the token and 403 without.
- Idea: publish a nightly JSON snapshot of listings to storage and render pages from it, so the database is read only by the pipeline and the admin; the site would keep working through a database outage.
- For Tal: the cheapest paid compute (Micro, 1 GB) is listed at about $10 a month on top of the paid plan; his decision.
- Next: watch tomorrow's 13:25 UTC window; continue image re-hosting (33 left).

## 1 Dec 2026, 4:46 pm round
- The 1:43 pm round was cut short: a page-scrape tool call waited on an approval nobody answered, so nothing was built then. This round fetched the official pages directly instead (plain request, one every few seconds).
- Database load after this morning's changes: about 100 requests an hour (was 600 to 900 before), no failing MLS lookups, no errors since 15:35 UTC.
- Shipped (data): two more listings moved from broker-hotlinked images to official renderings on our storage, each with its source URL; old links backed up at /home/claude/work/backup_images_20261201.json; both live pages refreshed through the new instant-refresh endpoint.
  - E11EVEN Residences Beyond: 6 images from e11evenresidences.com (tower looking up as main, aerial, bar, kitchen, bedroom, level-64 view). Replaced 11 hotlinked from miamicondoinvestments.com. Stock lifestyle photos on the official site (Getty, iStock, Unsplash) were left out.
  - Kempinski Residences Miami: 8 renderings from kempinskidesigndistrict.com (twin towers and amenity bridge as main). Replaced a broker main image and 11 hotlinked from condoblackbook, Follow Up Boss and others (one was a site background, one a screenshot).
  - Checked live at 1440 and 390: 200, 11 to 12 of our images each, no broker images, no broken images, no errors.
- Skipped: Casa Cipriani Miami Beach. The Cipriani site found is Cipriani Residences Miami (Brickell), a different project; no official Casa Cipriani site found yet.
- Idea: the projects table has a websiteUrl column that is almost always empty. Each round already confirms a project's official site; saving it would let project pages link "Developer's website" and give the next image or fact check a starting point.
- 31 listings still have a missing or hotlinked main image. Next: 2 to 3 more (Melia Residences, La Baia North, The Berkeley), and watch tomorrow's 13:25 UTC window.

## 1 Dec 2026, 7:48 pm round
- Database answering; no errors since 15:35 UTC.
- Correction to the 4:46 pm entry: websiteUrl is not "almost always empty"; 135 of 175 projects had one. Project pages simply never showed it.
- Shipped: "Official project website (domain)" link under the developer name on project pages, opening in a new tab (noopener nofollow). Shown only for addresses in `data/verified-websites.json`, and only while the stored websiteUrl still equals the checked one.
  - Check: one request to each stored site, 3 seconds apart (hallandaleoasis.com skipped); passed when the page loaded and its title named the project; then a manual review. 114 verified, including 4 official sites filled in this week from my own checks (Ocean House, E11EVEN Beyond, Kempinski, Viceroy Aventura via Related Group).
  - Left out: brand or developer homepages (aman.com, nobuhotels.com, DAMAC, SHVO portfolio, alchemy-properties.com), pages behind bot checks (Okan, Miami Design Residences), sites that timed out (Waldorf Pompano, District 225, St. Regis Brickell, Viceroy Fort Lauderdale, Arbor), broker-looking sites (The William, St. Regis Sunny Isles, Standard Midtown, Legacy, Five Park), and ambiguous ones (The Avenue Coral Gables is a hotel site; La Baia Bay Harbor points to La Baia North; Smart Brickell III points to Smart Brickell Luxe; Opus redirects to an unrelated host).
  - Data errors found, not changed (need a correct source): Origin Residences (Bay Harbor Islands) links to a project in Phuket; Bay Villas (Bay Harbor Islands, Regency) links to a Nakheel project in Dubai. Bay Villas by Regency may be La Mare's "Bay" collection, which ties into the open La Mare question.
  - Checked at 1440 and 390 on ORA and Kempinski (link shown) and Bay Villas, Aman, Villa17 (no link): 200, no errors, no sideways scroll.
- Idea: rerun the website check monthly, since domains lapse and get reused (two of ours already point to other countries' projects).
- Next: image re-hosting (31 left), watch the 13:25 UTC window tomorrow.

## 1 Dec 2026, 10:49 pm round
- Database answering normally.
- Shipped (map speed): tower model geometry is now built in a background web worker (`src/components/world/arch/towerWorker.ts`), up to three at a time, nearest first; the main thread only assembles finished meshes. Results for towers the view has moved away from stay hidden. Falls back to building one model per frame on the main thread if the worker cannot start or fails.
- Measured in the software-rendered test browser, same dense Brickell view, old build vs new build:
  - Desktop 1440: all 46 models (6 fine) in 36.5 s vs 70.7 s; main-thread long tasks 34 s vs 68 s in total.
  - Phone 390: all 35 models in 11.8 s vs 20.1 s; long tasks 10.8 s vs 19.5 s.
  - The longest single task is about the same (drawing frames, not geometry). Absolute times are inflated by software rendering; real graphics cards are far faster, but the share removed from the main thread is the same.
  - Picking a model under the cursor still works; screenshots identical; no page errors.
- Idea: with geometry off the main thread, the fine-model count near the camera (3 to 6 on desktop, 1 to 2 on phones) could be raised; test on a real phone first.
- Next: image re-hosting (31 left); check the 13:25 UTC window in the 15:5x UTC round.

## 2 Dec 2026, 1:51 am round
- Database answering normally.
- Shipped (data): two more listings moved from broker-hotlinked screenshots (newconstructioncondomiami.com) to official renderings on our storage, each with its source URL; old links backed up at /home/claude/work/backup_images_20261202.json; live pages refreshed.
  - La Baia North: 4 images from labaiabayharbor.com (the site names developer Continuum Company in its structured data). Building and marina as main, bayfront facade, living room, club room. Website set and added to the verified list.
  - The Berkeley West Palm Beach: 6 images from theberkeleypalmbeach.com (names developer Al Adelson). Tower over the Intracoastal as main (official image only 744 px wide), pool deck, fitness, rooftop pool, spa, private dining. A video thumbnail with a play button was left out. Website set and added to the verified list.
- Not found: an official site for Melia Residences Miami (search results were all brokers; guessed domains do not resolve).
- Idea: official sites often carry schema.org structured data naming the developer (La Baia North and The Berkeley both do). Reading it would make the official-site check stronger than matching the page title, and could also confirm each listing's developer field.
- 29 listings still have a missing or hotlinked main image.

## 2 Dec 2026, 4:53 am round
- Database answering normally.
- Checked first: the 8 listings with no photo already lead with the 3D skyline tile on their pages (ListingHero), and all 8 have tower models, so nothing to fix there.
- Shipped (map usability): the 3D map's search box. Before, it used the browser's basic suggestion list and only acted on an exact full project or area name; finished buildings (the grey towers) could not be found at all. Now a ranked dropdown of up to 8 results across areas, new projects and finished buildings, each labelled (Area / New project, neighbourhood / Finished building). Partial and accent-insensitive matches, whole name first, then name start, then word start, then anywhere. Arrow keys, Enter (takes the first result when none is highlighted), Escape; click or tap. Choosing a building opens its card and flies to it, the same as its deep link. Placeholder now reads "Search a building or area".
- Checked at 1440 and 390: "bentl" finds Bentley Residences plus two finished buildings, "flatiron" finds Brickell Flatiron, "edgew" leads with the Edgewater area, nonsense shows a no-match line; Enter and arrow-key selection open the right card and clear the box; no errors, no sideways scroll.
- Idea: add the search box to the site header so any page can jump straight to a building or project (the same ranking, results linking to the profile pages).
- Next: image re-hosting (29 left); the 10:5x am round checks this morning's 13:25 UTC window.

## 2 Dec 2026, 7:55 am round
- Database answering normally (checked just before the 13:25 UTC window; the 10:5x am round reports on it).
- Shipped (data): Ziggurat (Coconut Grove) moved from 9 broker-hotlinked images (newconstructioncondomiami.com) to 6 renderings from the official site zigguratcoconutgrove.com (names architect Oppenheim and leasing by Cushman & Wakefield), on our storage with source URLs. Street view of the residential building as main; planted terraces, building above the trees, garden pavilion, courtyard, lounge. A Sotheby's logo was left out. Website set and added to the verified list. Old links backed up at /home/claude/work/backup_images_20261202b.json. Live page checked at 1440 and 390: no broker images, none broken, no errors.
- Not found: official sites for Sereno Fort Lauderdale (domain fails with a certificate error, not bypassed) and Ombelle (ombelleresidences.com is a parked page; ombelle.com is an unrelated Japanese site). Note: Ombelle is in downtown Fort Lauderdale, not Miami.
- Idea: for listings with no reachable official site, the architect's own portfolio page often publishes the renderings with credit (Oppenheim for Ziggurat, ODA for Ombelle); a second permitted source where the developer site is gone.
- 28 listings still have a missing or hotlinked main image.

## 2 Dec 2026, 11:00 am round

- **Database:** answering normally (0.5 s).
- **Tower realism (Tal, 2 Dec: refine the method on Faena, then carry it to every model).**
  - Branch `hero-faena` (not live): Faena rebuilt from the published design (two angled towers opening to the
    river, wedge bridge with oculus), reusable kit `heroKit.ts`, written method `docs/hero-model-method.md`.
    Found and fixed: hand-built models were drawn inside out on the map (triangle winding); each now has a compass
    facing. Open: bridge glass too pale from river level; model overlaps the neighbouring basemap tower, needs a
    site boundary from Tal.
  - Branch `model-glazing` (not live): shader-drawn window bays, blinds and lit windows for all generated models.
    Clear before/after captures from the bay (Villa Miami, Cove) show almost no visible difference: at normal map
    zoom a window bay is about two pixels, so the detail fades out, and these towers' look is set by slab and
    balcony colour, not glass. **Held; not worth shipping as is.**
  - Lesson for next round: at map distance what reads is overall colour and contrast, floor banding and shape.
    Next step is the colours and contrast of the generated profiles (glass vs slab), then shape and facing checks
    on the most-viewed towers, rather than more window detail.
- **Research idea:** check whether current Mapbox GL JS offers procedural building facades for basemap buildings
  (release notes not read yet), which would lift the grey neighbours too.
- **Next:** contrast pass on generated profiles with before/after from the bay; Faena bridge glass.

## 2 Dec 2026, 2:06 pm round

- **Database:** answering normally (0.8 s).
- **Live: contrast pass on every generated tower.** The glass material now multiplies the profiles' pale glass
  colours into a deeper, slightly bluer glass, and balcony rails are half as opaque, so towers stand out against
  the light map instead of looking washed out. One change in `archLayer.ts`; `?contrast=0` shows the old look.
  Before/after over Brickell: a modest but visible gain; no errors at 1440 or 390 wide, load time unchanged.
- **Not covered:** filed-drawing (detail) models use their own layer and are unchanged.
- **Research idea carried over:** read Mapbox GL JS release notes for procedural facades on basemap buildings.
- **Next:** shape and facing checks on the most-viewed generated towers against published designs (method in
  `docs/hero-model-method.md` on branch `hero-faena`); Faena bridge glass.

## 2 Dec 2026, 5:09 pm round

- **Database:** answering normally (0.5 s).
- **Faena (branch `hero-faena`, not live):** re-rendered from river level after the last material change. The
  bridge glass is no longer washed out; it now reads amber with floor lines, under the gold-rimmed oculus. No new
  code this round. Still open: the overlap with the neighbouring basemap tower (needs a site boundary from Tal).
- **Research (new lead):** Mapbox GL JS release notes (latest v3.34.1) mention a `building` layer type with
  "procedural building geometry", separate from `fill-extrusion`. If our version supports it, the grey basemap
  neighbours could get procedural detail with no modelling work. Next round: check our mapbox-gl version, try a
  `building` layer on a branch, compare speed and look.
- **Nothing went live this round.**
- **Next:** the `building` layer trial; then shape and facing checks on the most-viewed generated towers.

## 2 Dec 2026, 8:11 pm round

- **Database:** answering normally (0.6 s).
- **Trial, not kept: Mapbox `building` layer for the grey base-map buildings.** Our installed mapbox-gl (3.20.0)
  already has the layer, with facade and window settings, though every one is marked private in the style spec.
  Swapped it in behind a switch on a throwaway branch: it draws without errors, but with our building tiles no
  facades or windows appear and the buildings look the same as the plain extrusions. Private settings and no
  visible gain, so the trial was discarded; nothing merged.
- **Lesson:** detail on the grey neighbours would have to come from us (for example the same contrast and banding
  approach as our own towers), not from a Mapbox switch.
- **Research:** npm shows mapbox-gl 3.36.0 against our 3.20.0; the release notes mention lower memory use and
  faster load for 3D layers (v3.33). An upgrade trial with load-time numbers is a candidate for a speed round.
- **Nothing went live this round.**
- **Next:** mapbox-gl upgrade trial on a branch with before/after load times; then shape and facing checks on the
  most-viewed generated towers.

## 2 Dec 2026, 11:13 pm round

- **Database:** answering normally (0.6 s).
- **Trial, held on branch `mapbox-upgrade`: mapbox-gl 3.20.0 to 3.36.0.** Three runs each on the 3D map in the
  test browser (software rendering, so treat as rough):
  - map loaded, median: desktop 7.3 s to 6.2 s; phone width 3.4 s to 2.8 s (about 15% faster);
  - towers shown, median: desktop 21.7 s to 19.5 s; phone 8.4 s to 8.1 s;
  - frame rate while turning: unchanged; memory in use: higher on the new version in these runs (phone 97 MB to
    as much as 177 MB), which needs a proper look;
  - no page errors on either version.
  **Not shipped:** the new version changes the map's types, leaving 79 type errors across the map files (the
  speed runs were built with type checks off, on the branch only). Worth doing as its own round: fix the types,
  re-measure memory, then ship.
- **Research:** covered by the trial above.
- **Nothing went live this round.**
- **Next:** shape and facing checks on the most-viewed generated towers; mapbox upgrade type fixes as a later
  speed round.

## 3 Dec 2026, 12:55 am (Tal looked for the new Faena on the live map and saw only the old model)

- **Live: hand-built Faena Residences model**, brought over from `hero-faena` (the three "Trial" commits now on
  main): on the 3D map (facing the river) and in the 3D viewer on its project page. Checked at 1440 and 390 wide,
  no page errors. `?hero=0` on the map shows the generated model for comparison.
- Known and unchanged: the model overlaps the neighbouring basemap tower (the old model did too); needs a site
  boundary. The project page lists Faena's neighbourhood as Miami Beach, which looks wrong for a Miami River
  site; not changed (listing data needs Tal's confirmation).

## 3 Dec 2026, 1:10 am (Tal: "fix one thing on the map which is to turn things sideways")

- **Live: turn-left and turn-right buttons on the 3D map**, above the zoom buttons. Each click turns the view 45
  degrees; quick clicks add up. Works at 1440 and 390 wide, no page errors. (Read his request as wanting an easy
  way to turn the view; confirm with him if he meant something else, such as a model facing the wrong way.)

## 3 Dec 2026, 1:45 am (Tal: "be able to rotate around the building itself on the map")

- **Live: circle a building on the 3D map.** A small control (bottom centre on a computer, under the search bar
  on a phone) with turn-left, turn-right and, when a project or finished building is selected, "Circle the
  building". Turns and circling pivot on the selected building, which stays put on screen; circling runs at
  about 12 degrees a second and stops on any click, drag or scroll on the map, on "Stop circling", or when the
  selection changes. Replaces the two turn buttons added an hour earlier, which the project card could cover.
- Checked at 1440 and 390 wide: building stays fixed on screen through turns and circling, no page errors.

## 3 Dec 2026, 2:40 am (Tal: "now work on all the other 3d models to make them better")

- **Live: every generated tower was being drawn inside out on the map, now fixed.** Found by rendering the
  generated models on their own (crisp blue glass, white floor bands) and comparing with the map (khaki,
  see-through ghosts). Same cause as the hand-built Faena trial: the map's mirrored camera reverses which side of
  each triangle is the front, so we were looking through the near walls at the insides of the far ones. All
  generated geometry now has its winding reversed on load (`flipWinding` in `archLayer.ts`). This affects all
  ~154 generated towers and has been wrong since they went in on 29 Nov. Glass tint eased now the glass is
  actually visible. Before/after in three neighbourhoods: towers read as solid, banded, individually shaped
  buildings. No page errors at 1440 or 390.
- **Found, not yet changed:** 21 flagship projects (Cipriani, Waldorf Astoria, Villa Miami, Edition, Nobu,
  E11EVEN, Legacy and others) have filed-drawing models, so they are excluded from the generated models and
  show as plain blocks unless they are the nearest or selected tower, and then as a plain glass box with the
  right dimensions but none of the design. Villa Miami, for instance, loses its bronze frame. Proposal for next
  round: keep the filed dimensions and position but draw them with the generated treatment (a hybrid), which
  keeps Tal's "filed drawings win" rule for shape.
- **Test tools:** `/home/claude/work/i2t/site/gallery.html` renders any generated tower alone under the map's
  lighting; `sheet.js` + `mk.py` make contact sheets.
- **Next:** the hybrid for the 21; then podium, roof and lit-level treatment in the builder (visible in the
  contact sheets as the weakest parts), then shape and facing checks by project.

## 3 Dec 2026, 2:15 am round (finished about 3:10 am)

- **Database:** answering normally (1.0 s).
- **Live: the 21 filed-drawing projects now get the full design treatment at their filed size and position.**
  New `arch/fitFiled.ts` fits each illustrative profile to the filed city-drawing volumes: tower footprint
  (in the profile's own orientation, which already matched the drawings), separate towers where the drawings
  show several (Midtown Park's six, Lofty's two, One W12, 600 Miami Worldcenter, Frida Kahlo), podium footprint,
  offset and height. The builder gained offset podiums (`podiumX`, `podiumY`). These projects were previously
  left out of the generated models and drawn as plain blocks, or a plain glass volume when nearest or selected.
  All 21 confirmed drawing; Villa Miami has its bronze frame, Cipriani its setbacks. `?filed=plain` on the map
  shows the earlier look. No page errors at 1440 or 390; load time unchanged.
- **Limits:** footprints are fitted as rectangles, so curved or notched filed plans (Cipriani, Edge House, Four
  Seasons Coconut Grove) lose their exact outline; ground-level buildings standing apart from the tower (Villa
  Miami's separate garage) are not drawn; Waldorf and Alchemy keep the builder's own stacking, sized from the
  lowest filed volume. Finished buildings' filed models (`b:` entries) are unchanged.
- **Research:** none this round beyond the test tooling; skipped to finish the item.
- **Next:** podium, roof and lit-level treatment in the shared builder; then shape and facing checks by project.

## 3 Dec 2026, 5:16 am round

- **Database:** answering normally (0.7 s).
- **Live: new bases for every generated tower** (`podium()` in `towerGeometry.js`). Was: an identical glass grid
  box on every tower. Now: a tall warm-lit lobby with columns under a canopy, screened parking levels above, a
  lit amenity level under the deck where the podium is tall enough, a paved deck, and a pool with palms on the
  side of the tower that has room. New material groups `lit` (glows, stronger at night) and `pool`, added to the
  map layer and the project-page viewer. Checked in the standalone renderer and on the map over Brickell and
  Downtown; no page errors at 1440 or 390, load time not worse.
- **Research:** skipped again to finish the item; owed next round.
- **Next:** roofs and crowns (blank boxes on most towers), then a lit level or two in the tower body; then shape
  and facing checks by project.

## 3 Dec 2026, 8:18 am round

- **Database:** answering normally (0.5 s).
- **Live: new tops for generated towers.** Where the top was a blank box (flat, garden, sloped and the last step
  of stepped roofs; lanterns and special crowns untouched), it is now a warm-lit penthouse band with columns
  under a thin projecting roof plate, a glass screen round the terrace below, and on the roof a plant enclosure
  and, where there is room, a small pool on a paved deck. Checked in the standalone renderer and on the map over
  Brickell and Edgewater; no page errors at 1440 or 390, load time not worse.
- **Noticed:** Edition's filed podium (about 77 by 37 m) is not picked up by the fit and it stands without a base;
  worth a look when revisiting `fitFiled.ts`.
- **Research:** the Miami Downtown Development Authority publishes "Discover Downtown Miami in 3D", an
  interactive development-pipeline map (https://www.miamidda.com/Urban-Planning/Planning/Discover-Downtown-Miami-in-3D-Interactive-3D-Development-Pipeline-Map).
  Not opened yet. Worth checking as a public cross-reference for which downtown projects exist, their status and
  massing, and for how they present a pipeline in 3D.
- **Next:** shape and facing checks by project against published designs, starting with the most prominent
  towers; Edition's podium.

## 3 Dec 2026, 11:20 am round

- **Database:** answering normally.
- **Shape checks, first batch: the 12 tallest generated towers against each project's own main image.**
  New pairing tool (`/home/claude/work/i2t/cmp/`, sheets `sheet0.jpg`, `sheet1.jpg`).
  - Agree in overall form: 888 Brickell (slender dark shaft), Waldorf Astoria (stacked offset cubes), Delano
    (twin-peaked sail), Okan (tulip top), Mercedes-Benz Places (shifted blocks), Bentley (cylinder with diagrid).
  - **Corrected, live:** The Residences at 1428 Brickell was drawn as a waving, balconied tower; its main image
    and its own design note ("one straight rounded-rectangle shaft") show a straight glass shaft with vertical
    lines. Now straight, flush glass, vertical fins. Midtown Park Residences had the same stray wave setting
    against a note saying "one broad bar"; now straight. Both were the only profiles with wave 0.105, which
    looks like a leftover default.
  - Could not check from the main image (it shows a lobby, pool, interior or skyline, not the building): ORA,
    Cipriani, 619 Brickell by Nobu, Mandarin Oriental, Baccarat. These need a full-building rendering from the
    official site.
- **Research:** carried over (Miami DDA 3D pipeline map, not opened yet).
- **Next:** next 12 by height; for the five uncheckable ones, find an official full-building image first.

## 3 Dec 2026, 2:22 pm round

- **Database:** answering normally (0.5 s).
- **Shape checks, second batch: towers 13 to 24 by height** against each project's own main image
  (`/home/claude/work/i2t/cmp/sheet-12-0.jpg`, `sheet-12-1.jpg`; script `cmp/run.py <offset> <count>`).
  - Agree in overall form: E11EVEN Hotel & Residences (the kink near the base is deliberate: its design note
    records a chamfered cutaway under the lower tower), E11EVEN Residences Beyond, Aria Reserve North, Villa
    Miami, Edition Residences, Casa Bella, Anantara (sloping lattice screen at the podium).
  - Could not check from the main image: JEM, St. Regis Sunny Isles, Legacy, Lilli, Edge House.
  - No corrections needed in this batch.
- **Live: detached buildings from the filed drawings are back.** `fitFiled.ts` now passes ground-level volumes
  that stand apart from the tower to the builder as low blocks (`annexes`), drawn with the same base treatment:
  Edition's 77 by 37 m block beside the tower (this was the "missing podium"; the drawings show it 16 m from the
  tower, not under it), Villa Miami's separate garage, and a small one at 38 West Eleventh. No page errors at
  1440 or 390; load time not worse.
- **Research:** still owed (Miami DDA 3D pipeline map).
- **Next:** towers 25 to 36; official full-building images for the ten uncheckable ones so far.

## 3 Dec 2026, 5:23 pm round

- **Database:** answering normally.
- **Shape checks, third batch: towers 25 to 36 by height** (`cmp/sheet-24-0.jpg`, `sheet-24-1.jpg`).
  - Agree in overall form: Jean-Georges Tropic (two bands under an arching frame), St. Regis Brickell (stepped
    cream top), Una (curved shaft), Viceroy Fort Lauderdale (two towers with roof frames on a shared podium),
    The Standard Brickell, Natiivo Fort Lauderdale.
  - **Corrected, live:** Lofty Brickell carried a large oval on its facade at about four-fifths height, showing
    on the map as a floating ring. Its own design note mentions only a rooftop halo (drawn, as the open crown),
    and Florida YIMBY's description of the released renderings mentions no facade oval
    (https://floridayimby.com/2022/03/new-renderings-released-for-lofty-brickell-at-99-southwest-7th-street-in-brickell-miami.html).
    Removed.
  - Could not check from the main image: Andare, Five Park, Viceroy Brickell, 501 First, 38 West Eleventh.
- **New check:** `/home/claude/work/i2t/buildall.mjs` builds every profile at both detail levels (350 of 350 pass).
- **Research:** still owed (Miami DDA 3D pipeline map).
- **Next:** towers 37 to 48 (`python3 cmp/run.py 36 12`).

## 3 Dec 2026, 6:00 pm (Tal: a page of Airbnb buildings, with month-to-month and 6-month sections)

- **Live: `/miami-condos-that-allow-airbnb`.** 221 Miami-Dade condo buildings grouped by the shortest lease they
  allow: 103 nightly, 63 with a 30-day minimum, 13 with a 6-month minimum, plus 29 at three to four months and
  13 where published sources disagree (listed with each claim, not placed in a group). 12-month buildings are
  left out, as Tal asked. Filter by area, new or finished, and name; 121 rows link to our own project or building
  pages; every row names its sources. FAQ and list schema; in the sitemap, footer and phone menu.
- **Sources:** Condo Black Book (July 2026), RE Hub Miami (Oct 2026), Miami Realty Solution, Bensimon Luxury (read
  from MLS lease fields, Sept 2026), Thine Agency building profiles (for the 6-month group). 173 of 221 buildings
  have two or more sources. None of it is from association documents; the page says so and tells buyers to
  confirm with the association and the city.
- **Data and method:** `data/rental-policies.json`, compiled by `data/rental-policies-research/compile.py` from
  the lists beside it.
- **Thin spot:** the 6-month group is small because only one source publishes that rule per building; more can be
  added from the same building profiles a few at a time.
- **For the MLS step:** rows carry our page slugs, so units for sale and rent can be attached per building.

## 3 Dec 2026, 7:00 pm (Tal: say the 3D models are our attempt to match, not accurate, not to be relied on)

- **Live: plainer notice wherever a 3D model appears.** Project pages: "This model is our own illustration, not
  the developer's. We build it by computer to resemble the published design as closely as we can, but it is not
  accurate and should not be relied on for size, shape, layout, views or finishes. Use the developer's plans and
  documents for those." Map legend: the same in two sentences. Map project card: a one-line version when that
  project is drawn as a model. Checked at 1440 and 390, no page errors.
- **Not done, needs Tal:** the Terms of Service say nothing about the 3D models; a matching clause there would be
  his call (legal text).

## 3 Dec 2026, 8:25 pm round

- **Database:** answering normally (0.8 s).
- **Shape checks, fourth batch: towers 37 to 48 by height** (`cmp/sheet-36-0.jpg`, `sheet-36-1.jpg`).
  - Agree in overall form: Domus Brickell Center (slender white gridded tower), House of Wellness (arched frame
    at the crown), HQ Residences (diagonal bracing), Hyde Resort & Residences (slab under a frame; its image is a
    golden-hour rendering, so colour was not judged).
  - Could not check from the main image: HUB Miami, One Twenty Brickell (both towers), Cove, Icon Beach, Palm
    Tree Residences, District 225, The Crosby.
  - No corrections in this batch. Running total: 48 checked, 3 corrected, 27 need a full-building image.
- **Kept light on purpose:** a batch of YouTube videos was filming from the local server, so no site build or
  server restart this round.
- **Earlier this evening (outside the rounds):** new page `/miami-condos-that-allow-airbnb`; plainer "not accurate,
  do not rely on" notice on every 3D model; YouTube filming kit in `/home/claude/work/yt`.
- **Research:** still owed (Miami DDA 3D pipeline map).
- **Next:** towers 49 to 60 (`python3 cmp/run.py 48 12`); start collecting official full-building images for the
  27 uncheckable towers (many only need a better main image, which also improves their pages).

## 4 Dec 2026, 11:30 pm round (3 Dec Miami time)

- **Database:** answering normally (0.5 s).
- **YouTube batch finished (outside the rounds):** eight videos delivered to Tal in the chat (Faena, Cipriani, Villa
  Miami, Okan Tower; a Short and a widescreen cut of each), with titles, descriptions and tags. Filming server
  stopped. Facts for 888 Brickell, 1428 Brickell and Baccarat are ready in `/home/claude/work/yt/projects.json`.
- **Shape checks, fifth batch: towers 49 to 60 by height** (`cmp/sheet-48-0.jpg`, `sheet-48-1.jpg`).
  - Agree in overall form: 14ROC Miami (pale vertical frames, open crown), Mandarin Oriental Residences West Palm
    Beach (two rounded lobes with a pinched middle), Waldorf Astoria Pompano Beach (slim rounded tower, thin
    terrace rings), The Ritz-Carlton Residences Pompano Beach (taller ocean tower plus shorter, wider marina
    block; the sheet crops the second block, the model has it).
  - Too distant to judge more than "single slim tower": Mandarin Oriental North Tower, Pagani Residences.
  - Could not check from the main image (interiors, pool decks, close-ups): Continuum Club, 600 Miami Worldcenter,
    Sage Intracoastal, Four Seasons Coconut Grove, Edgeworth, Mr. C West Palm Beach.
  - No corrections. Running total: 60 checked, 3 corrected, 33 need a full-building image.
- **Sheet tool gap:** multi-tower projects are framed on the first tower only, so the second can fall off the
  sheet. Fix in `cmp/run.py` before the next batch.
- **Research (the owed one): Miami DDA's 3D pipeline map** (opened March 2025, updated quarterly, built on
  Nextspace). It has switchable layers for building status (existing, under construction, planned), transit,
  public amenities and zoning boundaries. Ours already shows status by colour; what it has and we lack is
  transit lines and stations as a layer (Metromover, Metrorail, Brightline), which buyers ask about. Candidate
  for a coming round from public county data.
  Source: https://www.miamidda.com/Urban-Planning/Planning/Discover-Downtown-Miami-in-3D-Interactive-3D-Development-Pipeline-Map
- **Next:** towers 61 to 72 (`python3 cmp/run.py 60 12`) after the framing fix; a transit layer on the 3D map;
  official full-building images for the uncheckable towers.

## 4 Dec 2026, 2:30 am round (Miami time)

- **Database:** answering normally (1.0 s).
- **Live: rail lines and stations on the 3D map.** A "Rail lines and stations" switch in the map panel (off by
  default; `/miami-3d?transit=1` opens with it on) draws Metrorail, Metromover and Tri-Rail lines, with the 23
  Metrorail and 21 Metromover stations named from zoom 13.6. Nothing is downloaded until the switch is used
  (`public/transit.json`, 25 KB).
- **Source:** Miami-Dade County Open Data map services (MetroRail, MetroRailStations, MetroMover,
  MetroMoverStations, TriRail), fetched 4 Dec 2026; raw files in `/home/claude/work/transit`. Not included:
  Brightline and Tri-Rail stations (no county layer found for them yet).
- **Checked** at 1440 and 390: no page errors, layers present, lines and stations drawn; phone load 4.8 s.
- **Idea came from** last round's look at the Miami DDA 3D pipeline map. Next step for it: "X minutes' walk to
  <station>" on project pages, computed from the same file.
- **Not done this round:** shape checks 61 to 72 and the sheet framing fix for multi-tower projects.
- **Next:** `cmp/run.py` framing fix, then `python3 cmp/run.py 60 12`.

## 4 Dec 2026, 5:30 am round (Miami time)

- **Database:** answering normally (1.0 s). Last round's rail layer file answers on the live site (200).
- **Sheet tool fixed:** `site/gallery.html` now aims the camera at the middle of the whole model, so second
  towers and detached blocks no longer fall off the check sheets.
- **Shape checks, sixth batch: towers 61 to 72 by height** (`cmp/sheet-60-0.jpg`, `sheet-60-1.jpg`).
  - Agree in overall form: The William Residences (bronze grid over a wider base), South Flagler House (paired
    stone-grid towers with setbacks), Fouquet's Hotel & Residences (tall block plus lower wing), The Berkeley
    (broad shallow slab, wavy balcony ribbons, roof trellis), Viceroy Residences Aventura (offset planes, stepped
    top).
  - Form agrees, colour reads off: Shorecrest (the rendering is a white-framed slab; ours reads as dark glass)
    and Viceroy Aventura (charcoal frame in the rendering; ours is blue glass). Olara's rendering shows two
    joined towers more clearly split than ours. Left as they are: one sunset or distant rendering each is not
    enough to change a profile; revisit with a second official image.
  - Could not check from the main image: Ritz-Carlton West Palm Beach, Midtown Park, ELLE Residences, Smart
    Brickell III, Banyan Tree West Palm Beach.
  - No corrections. Running total: 72 checked, 3 corrected, 38 need a full-building image, 3 flagged for a
    second look (Shorecrest, Viceroy Aventura, Olara).
- **Research (light):** Mapbox has published a "modular rendering" change said to cut the GL JS bundle by up to
  27% (headline only, article not yet read). Worth reading before the held `mapbox-upgrade` branch is picked up.
- **Nothing went live this round.**
- **Next:** towers 73 to 84 (`python3 cmp/run.py 72 12`); "nearest rail station" line on project pages from
  `public/transit.json`; second official images for the three flagged towers.

## 4 Dec 2026, 8:30 am round (Miami time)

- **Database:** answering normally (0.6 s).
- **Live: "Rail nearby" on project pages.** Projects within 0.75 miles of a Metrorail or Metromover station now
  show the nearest station of each system with its distance (for example Cipriani: Financial District
  Metromover about 400 feet, Brickell Metrorail 0.3 miles), a note that the distance is straight-line and the
  walk is longer, the county as the source, and a link that opens the 3D map on that project with the rail
  lines on. Projects with no station that close show nothing (checked on Ritz-Carlton Pompano Beach).
  Code: `src/lib/transit.ts`, panel in `src/app/properties/[slug]/page.tsx`. Same data file as the map layer.
- **Checked** at 1440 and 390 on three project pages: no page errors, no sideways scroll, pages answer 200.
- **Research note:** Brightline and Tri-Rail stations are still missing from the rail data. The state transport
  department's open data is the likely public source; look there next rail round.
- **Not done this round:** shape checks 73 to 84.
- **Next:** `python3 cmp/run.py 72 12`; Brightline and Tri-Rail stations.

## 4 Dec 2026, 11:30 am round (Miami time)

- **Database:** answering (2.5 s, slower than usual but fine). "Rail nearby" confirmed on the live Okan Tower page.
- **Shape checks, seventh batch: towers 73 to 84 by height** (`cmp/sheet-72-0.jpg`, `sheet-72-1.jpg`).
  - Agree in overall form: Oasis Hallandale (two slabs, white ribbons), W Pompano Beach (curved slab with a
    sloping roofline), Oasis Hallandale East Tower (distant aerial), Kempinski Residences (two rounded towers
    either side of an open axis), Ocean Terrace Residences (tower beside low older buildings).
  - Form agrees, colour reads off: Shoma Bay (warm bronze frames in the rendering, blue-grey in ours; a dusk
    rendering, so flagged rather than changed).
  - Could not check from the main image: ONE W12, Rivage Bal Harbour, Four Seasons Fort Lauderdale, Season One
    Brickell, Tula Residences, The Residences at Shell Bay.
  - No corrections. Running total: 84 checked, 3 corrected, 44 need a full-building image, 4 flagged for a
    second look (Shorecrest, Viceroy Aventura, Olara, Shoma Bay).
- **Idea from the checks (this round's research):** about half the listings checked so far lead with an
  interior, pool or close-up as their main image. A full exterior as the lead image would help listing cards,
  search previews and these checks alike. Candidate item: for each such listing, pick the full exterior already
  in its own gallery (no new images, no new sources) and propose the swap list to Tal, since it changes
  listing data.
- **Nothing went live this round.**
- **Next:** `python3 cmp/run.py 84 12`; lead-image swap list; Brightline and Tri-Rail stations.

## 4 Dec 2026, 2:30 pm round (Miami time)

- **Database:** answering normally (0.5 s).
- **Pushing to GitHub is refused (403) since the 11:30 am round.** Fetch works; five push attempts over two
  rounds failed, including after re-attaching the repository to the session. Commits are being kept locally on
  `main` and will go up when pushing works again. Nothing that changes the site is waiting, only log entries.
- **Shape checks, eighth batch: towers 85 to 96 by height** (`cmp/sheet-84-0.jpg`, `sheet-84-1.jpg`).
  - Agree in overall form: Riva Residenze (long tower, seen end-on in the rendering), Aman Residences Miami
    Beach (sculpted tower beside the lower Art Deco building), The Perigon (merged rotated volumes), Raleigh at
    Rosewood (slim slab behind low hotel volumes), Ritz-Carlton Residences South Beach (stone piers, slab
    edges), The Standard Residences Midtown (long low slab; the rendering's brick lower floors are not in ours).
  - Could not check from the main image: Gaia Residences Hollywood, Avenia Aventura, Shore Club Private
    Collection, Palma Miami Beach, NoBe PARC (tiny in a distant aerial).
  - 72 Carlyle: no main image came through on the sheet; look at its image address next round.
  - No corrections. Running total: 96 checked, 3 corrected, 49 need a full-building image, 4 flagged.
- **Research:** none this round (time went on the push problem).
- **Next:** `python3 cmp/run.py 96 12`; 72 Carlyle's main image; retry the push.

## 4 Dec 2026, 5:30 pm round (Miami time)

- **Database:** answering normally (0.4 s).
- **Push still refused (403).** Seventh attempt. Three log-only commits now wait locally on `main`.
- **Site health: main-image scan of all 175 listings** (HEAD request to our own storage for each).
  - Blank placeholder files as the main image: 72 Carlyle Miami Beach (1.4 KB, 1200x630, blank) and Smart
    Brickell II (0.4 KB). These show as an empty picture on cards and on the listing.
  - No main image at all: Silver Sands Residences, Alchemy Wynwood Residences, 1250 West Avenue Miami Beach,
    9301 East Bay Harbor Drive, 130 Biscayne Boulevard, Armani/Casa Residences Pompano Beach, Miami Beach Club,
    The St. Regis Resort & Residences Bahia Mar.
  - Not changed: fixing these means writing listing data, which waits for Tal. Proposed: official developer
    images for the ten, stored on our storage, with the source recorded for each.
- **Not done this round:** shape checks 97 to 108; research.
- **Next:** `python3 cmp/run.py 96 12`; retry the push.

## 4 Dec 2026, 8:30 pm round (Miami time)

- **Database:** answering normally (1.1 s).
- **Push still refused (403).** Ninth attempt, about nine hours. Commits wait locally on `main`.
- **Shape checks, ninth batch: towers 97 to 108 by height** (`cmp/sheet-96-0.jpg`, `sheet-96-1.jpg`).
  - Agree in overall form: Ritz-Carlton Residences Fort Lauderdale Beach (two equal rounded towers around a pool
    court), Ocean House Surfside, The Rider Residences (dark block), 7200 Collins (rounded-end main volume with a
    lower wing), The Delmore Surfside (two curving wings, central canyon, bridge), Arte Surfside (terraces
    stepping in toward the top), Nora House (U around a courtyard), NoMad Wynwood (long block, rounded corner;
    ours repeats the corner's arched frame along the whole street face, the rendering has it at the corner
    only), Surf House at The Surf Club (pale, arched top level).
  - Could not check from the main image: Bungalow East Residences, Cora Merrick Park, Cassia Residences.
  - No corrections. Running total: 108 checked, 3 corrected, 52 need a full-building image, 4 flagged.
- **Research:** none this round.
- **Next:** `python3 cmp/run.py 108 12`; retry the push.

## 4 Dec 2026, 11:35 pm round (Miami time)

- **Database:** answering normally (1.3 s).
- **Push still refused (403).** About twelve hours now. This round's model correction is committed locally and
  is NOT live until pushing works.
- **Shape checks, tenth batch: towers 109 to 120 by height** (`cmp/sheet-108-0.jpg`, `sheet-108-1.jpg`).
  - **Corrected: Glass House Boca Raton.** Ours drew a punched frame grid; the rendering, and the profile's own
    design summary, show flat white wraparound slab bands over dark glass. Removed the profile's `grid` value in
    `public/tower-models.json`; re-rendered (`cmp/sheet-110-0.jpg`) and it now reads as slab bands.
  - Agree in overall form: Ponce Park (classical mid-rise; the rendering's central tower is taller than our roof
    box), The Residences at Six Fisher Island (long stepped slab), Alina Residences (three buildings), Seven Park
    (U around a pool court), La Baia North (broad low-rise, white shelves), Raffles Coconut Grove (arched
    frames; only an upper corner is published).
  - Could not check from the main image: The Avenue Coral Gables, Rosewood Residences Hillsboro Beach, THE WELL
    Bay Harbor Islands, Residences at The Boca Raton, Ella Miami Beach (the main image is an illustrated
    poster, not the building).
  - Running total: 120 checked, 4 corrected, 57 need a full-building image, 4 flagged.
- **Research:** none this round.
- **Next:** `python3 cmp/run.py 120 12`; retry the push.

## 5 Dec 2026, 2:35 am round (Miami time)

- **Database:** answering normally (1.0 s).
- **Push still refused (403)**, about fifteen hours. Everything below is committed locally and NOT live.
- **Builder fix: stepped buildings no longer have leaning walls.** In `towerGeometry.js` each storey's wall ran
  from its own plan to the plan of the storey above, so wherever a building stepped back, that storey's wall
  leaned inward. On low buildings with three steps in seven or eight storeys this read as a mansard roof
  (Parkside Brickell, Alhambra Parc, Seventeen Gables, Ponce Park, Residences at The Boca Raton, Glass House
  Boca Raton, Six Fisher Island, Arte Surfside). Now, for the `setbacks` and `terraced` forms, the top of each
  storey takes that storey's own plan, for walls and for the frame grid, so a step shows as a ledge. This
  affects every profile with those two forms (count printed in this commit's notes), tall and low.
  Before and after: `cmp/sheet-120-0.jpg`, `cmp/sheet-108-0.jpg`, `cmp/sheet-96-1.jpg` (re-rendered).
- **Checked:** site builds; 3D map opened on Parkside Brickell at 1440 and 390 with no page errors, models shown.
- **Shape checks, eleventh batch: towers 121 to 132 by height** (`cmp/sheet-120-0.jpg`, `sheet-120-1.jpg`).
  - Agree in overall form (after the fix above): Parkside Brickell, Seventeen Gables, La Baia Bay Harbor (two
    wings, central slot), Alana Bay Harbor Islands (squat, rounded balcony corners), Sixth & Rio (long curving
    bar; distant aerial).
  - Could not check from the main image: Alhambra Parc, Millux Place Miami (street-level close-up), THE WELL
    Coconut Grove, The Lincoln Coconut Grove (aerial of the district), Bay Harbor Towers, Twenty Sixth & 2nd
    Wynwood, 42 Pine.
  - Running total: 132 checked, 4 corrected plus this builder fix, 64 need a full-building image, 4 flagged.
- **Research:** none this round.
- **Next:** `python3 cmp/run.py 132 12`; retry the push.

## 5 Dec 2026, 5:35 am round (Miami time)

- **Database:** answering normally (0.8 s).
- **Push still refused (403)**, about eighteen hours. Everything below is committed locally and NOT live.
- **Shape checks, twelfth batch: towers 133 to 144 by height** (`cmp/sheet-132-0.jpg`, `sheet-132-1.jpg`).
  - **Corrected: Arbor Coconut Grove.** Ours drew three arched portals; the rendering shows three square-headed
    framed bays. Added a `portalFlat` option to the builder (posts and a straight lintel) and set it on Arbor
    (`cmp/sheet-142-0.jpg`). The other five profiles with portals keep their arches.
  - Agree in overall form: 2200 Brickell (wide low building, pale bay frames), 9900 West (three bays), OPUS
    Coconut Grove, WOMA Wynwood (red, blue and ochre blocks), Onix Delray Beach, Origin Residences (straight
    block; our angled balcony edges read wavier than the rendering).
  - Flagged: Vita at Grove Isle (the aerial shows one continuous crescent of even height; ours is three stepped
    pieces), Ziggurat (rendering shows a taller planted stepped block than our two low bars), Surf Row
    Residences (rendering looks lower than ours).
  - Could not check from the main image: Botanic Residences, DUOS Wynwood.
  - Running total: 144 checked, 5 corrected plus the stepped-wall builder fix, 66 need a full-building image,
    7 flagged.
- **Research:** none this round.
- **Next:** `python3 cmp/run.py 144 12`, then the last batch from 156; retry the push.

## 5 Dec 2026, 8:35 am round (Miami time)

- **Database:** answering normally (1.0 s).
- **Push still refused (403)**, about twenty-one hours. Everything since 4 Dec 11:30 am is local only.
- **Shape checks, last batch:** only two projects remained (The Village at Coral Gables, Bay Villas); neither
  main image shows the buildings. **The first full pass is complete: 146 projects compared.**
- **New: `docs/model-shape-checks.md`**, one page with every correction, the eight flagged models and the 63
  listings whose main image is not a view of the building. (The running count in earlier entries drifted to 68;
  the list itself has 63.)
- **Research:** none this round.
- **Next (tower realism, second pass):** for the 63, find an official full-building image and compare; the eight
  flagged models; then facing checks on the map. Also: Brightline and Tri-Rail stations; retry the push.

## 5 Dec 2026, 11:40 am round (Miami time)

- **Database:** answering normally (0.8 s).
- **Pushing works again** (Tal reconnected access at 10:45 am). The eight waiting commits went up then; the
  Glass House and Arbor corrections were confirmed in the live model data. A test branch `autopilot-pending`
  (a copy of main) was left on GitHub; its deletion was refused. Harmless; Tal can delete it.
- **Second pass started: checks against each listing's own gallery.** The galleries already on our storage often
  hold a full-building rendering even when the main image is an interior. New tool: `cmp/run2.py <tag>
  slug=imagefile ...`; gallery contact sheets in `/home/claude/work/i2t/p2/p2-0.jpg`, `p2-1.jpg`.
  - First 12 of the 63: a full-building image exists in the gallery for 7 (ORA #3, Mandarin Oriental #1, JEM
    #6 and #7, St. Regis Sunny Isles #1, Lilli #1, Edge House #1, Andare #1). None for Cipriani, 619 Brickell by
    Nobu, Baccarat, Legacy, Five Park: these need an image from the official site.
  - Agree in overall form: ORA by Casa Tua (framed slab, open crown), The Residences at Mandarin Oriental
    (slender rounded tower; the rendering's flared crown is plainer in ours), St. Regis Sunny Isles (curved
    crowns), Lilli, Edge House (tall bronze base, arch outline on the facade), Andare (wavy ribbons, sloped top).
  - **Corrected: JEM Private Residences.** Two official renderings show the lower mass stopping about
    three-fifths of the way up, with the upper mass a little over two-thirds as wide. Ours stepped at about half
    height and narrowed to 60%. Adjusted in `towerGeometry.js` (`cmp/pass2-b-0.jpg`).
- **Checked:** site builds; 3D map opened on JEM at 1440 and 390, no page errors, models shown.
- **Finding for the lead-image idea:** for 7 of these 12, the better lead image is already in the listing's own
  gallery, so a swap needs no new image, only Tal's approval to change listing data.
- **Research:** none beyond the above.
- **Next:** second pass, next 12 of the 63 (`docs/model-shape-checks.md` order, from Viceroy Brickell).

## 5 Dec 2026, 2:40 pm round (Miami time)

- **Database:** answering normally (0.7 s).
- **Second pass, listings 13 to 24 of the 63** (gallery sheets `p2/p2-2.jpg`, `p2-3.jpg`; comparisons
  `cmp/pass2-c-0.jpg`, `pass2-d-0.jpg`).
  - Full-building image found in the gallery for 4: 501 First (#4), 38 West Eleventh (#1), HUB Miami (#4),
    600 Miami Worldcenter (#2). None for Viceroy Brickell, One Twenty Brickell, Cove, Icon Beach, Palm Tree,
    District 225, The Crosby, Continuum Club.
  - **Corrected: HUB Miami.** The official exterior has a white frame around each narrow end with a zigzag
    brace across it (the profile's own summary calls it "very conspicuous"); ours had none. Added in
    `towerGeometry.js`.
  - Agree in overall form: 501 First Residences (the rendering is charcoal, ours reads bluer), 600 Miami
    Worldcenter (L plan; hidden from the check angle).
  - Flagged: 38 West Eleventh (the rendering's narrow face is stacked white balconies inside a pale frame; ours
    is flush glass on every face, and our base is wider than the rendering's).
  - Side note: Viceroy Brickell's gallery is mostly lifestyle stock photographs (shopping bags, a beach, a
    swimmer), not the project.
- **Checked:** site builds; 3D map opened on HUB Miami at 1440 and 390, no page errors, models shown.
- **Second-pass totals so far:** 24 of 63 looked at; 11 had a gallery image to check against; 2 corrected (JEM,
  HUB), 1 flagged; 13 still need an official image.
- **Research:** none this round.
- **Next:** listings 25 to 36 of the 63 (from Sage Intracoastal).

## 5 Dec 2026, 5:40 pm round (Miami time)

- **Database:** answering normally (0.6 s).
- **Second pass, listings 25 to 36 of the 63** (gallery sheets `p2/p2-4.jpg`, `p2-5.jpg`; comparison
  `cmp/pass2-e-0.jpg`).
  - Building image found in the gallery for 4: Smart Brickell III (#2, #3), Banyan Tree West Palm Beach (#1),
    Edgeworth (#2, looking up), Mr. C West Palm Beach (#2, top only).
  - All four agree in overall form: Smart Brickell III (single tower on a base, tallest of three), Banyan Tree
    (two joined wings, one taller: a close match), Edgeworth (two matching rounded towers), Mr. C (rectangular
    tower with the open roof frame).
  - No building image in the gallery: Sage Intracoastal, Four Seasons Coconut Grove, Ritz-Carlton West Palm
    Beach, Midtown Park, ELLE Residences, ONE W12, Rivage Bal Harbour, Four Seasons Fort Lauderdale.
  - Side note: Sage Intracoastal and Rivage Bal Harbour galleries also carry stock lifestyle pictures (boats, a
    beach walk, palm trees).
- **Second-pass totals so far:** 36 of 63 looked at; 15 checked against a gallery image; 2 corrected, 1
  flagged; 21 still need an official image.
- **Nothing changed on the site this round.**
- **Research:** none this round.
- **Next:** listings 37 to 48 of the 63 (from Season One Brickell).

## 5 Dec 2026, 8:40 pm round (Miami time)

- **Database:** answering normally (0.8 s).
- **Second pass, listings 37 to 48 of the 63** (gallery sheets `p2/p2-6.jpg`, `p2-7.jpg`; comparison
  `cmp/pass2-f-0.jpg`). Cora Merrick Park was missed by the name match and moves to the last batch.
  - Building image found in the gallery for 3: Shore Club Private Collection (#1), Palma Miami Beach (#1, #2),
    The Residences at Shell Bay (#1, distant aerial).
  - All three agree in overall form. Shore Club's very wide base in ours stands for the low hotel wings beside
    the tower in the rendering; left as is.
  - No building image in the gallery: Season One Brickell (base only), Tula Residences, Gaia Residences
    Hollywood, Avenia Aventura, NoBe PARC, Bungalow East, Cassia Residences, The Avenue Coral Gables.
- **Second-pass totals so far:** 47 of 63 looked at; 18 checked against a gallery image; 2 corrected, 1
  flagged; 29 still need an official image.
- **Rail data:** looked again for Tri-Rail and Brightline stations in the county's open data; there is no such
  layer (only the Tri-Rail line). Needs another public source (the state transport department or the
  operators' own published station lists).
- **Nothing changed on the site this round.**
- **Next:** the last 16 of the 63 (from Cora Merrick Park), then the eight flagged models.

## 5 Dec 2026, 11:45 pm round (Miami time)

- **Database:** answering normally (0.6 s). (Session switched from Fable to Opus mid-round; work continues.)
- **Second pass, last 16 of the 63** (gallery sheets `p2/p2-8.jpg` to `p2-10.jpg`; comparisons
  `cmp/pass2-g-0.jpg`, `pass2-g-1.jpg`).
  - Building image found in the gallery for 8, and 7 agree in overall form: Cora Merrick Park (pale frame,
    bronze bays, 13 storeys), Rosewood Residences Hillsboro Beach (long ten-storey slab), Residences at The
    Boca Raton (cream stone frame, recessed terraces), Bay Harbor Towers (two offset wings), Twenty Sixth & 2nd
    Wynwood (dark base, blue glass block), 42 Pine (offset white volumes), The Village at Coral Gables
    (courtyard buildings, terracotta roofs).
  - Flagged: Millux Place Miami. The rendering is a narrow, tall boutique tower with a planted wall and wood
    balcony bands; ours is a squat 24 x 34 m box of 8 storeys. The rendering shows more storeys than the
    listing's 8, so the floor count may also be wrong; not changed without a source.
  - No building image in the gallery: THE WELL Bay Harbor Islands (stock spa pictures), Ella Miami Beach
    (illustrations only), Alhambra Parc, THE WELL Coconut Grove, The Lincoln Coconut Grove (base only),
    Botanic Residences, DUOS Wynwood, Bay Villas (aerial of the whole estate).
- **Second pass complete: all 63 looked at.** 26 checked against a gallery image: 2 corrected (JEM, HUB), 2
  flagged (38 West Eleventh, Millux), 22 agree. 37 have no building view in their gallery and need one from
  the official site.
- **Research: Tri-Rail and Brightline stations.** The state geodata library (UF GeoPlan) has a public
  "Fixed-Guideway Transit Network Stations" layer, but it is the 2003 edition: no Brightline, and Tri-Rail
  only partly (no MiamiCentral). Not usable. Remaining options: the operators' own published station lists
  (GTFS feeds), to look at next rail round.
  Source: https://sagittarius.at.geoplan.ufl.edu/arcgis/rest/services/fgdl/BTS/MapServer/2
- **Nothing changed on the site this round.**
- **Next:** update `docs/model-shape-checks.md` with the second-pass results; the ten flagged models; Tri-Rail
  GTFS.

## 6 Dec 2026, 2:45 am round (Miami time)

- **Database:** answering normally (0.5 s).
- **`docs/model-shape-checks.md` updated** with the second pass: JEM and HUB in the corrections table, the two
  new flags, the 37 listings with no building view anywhere, the galleries holding stock lifestyle pictures, and
  a ready list of 23 lead-image swaps from each listing's own gallery (awaiting Tal's approval, as they change
  listing data).
- **Research: Tri-Rail station feed.** MobilityData's catalogue lists Tri-Rail's official GTFS feed at
  tri-rail.com/GTDF/Current/google_transit.zip, but that address now answers 404; Brightline's feed host does
  not resolve. Parked: no current official station list found.
  Source: https://mobilitydatabase.org/feeds/gtfs/mdb-333
- **Nothing changed on the site this round.**
- **Next:** pick a non-model item for variety (map speed, or rental-policy 6-month group), then the ten flagged
  models when official images can be found.

## 6 Dec 2026, 3:00 to 4:30 am: every South Florida condominium gets a profile (Tal's request)

- **Tal, 2:48 am:** "set everything up for every existing condominium in south Florida to get IDX"; chose every
  condo in Miami-Dade, Broward and Palm Beach, and approved applying the listings migration.
- **Applied** `20261128_idx_listings.sql` (ZIP and second-address columns on buildings; `idx_listings`,
  `idx_unmatched`, `idx_sync_runs`, all empty).
- **ZIP codes on the existing 382:** 342 from the county files already in `data/` (they had never been loaded,
  because the column did not exist), 30 from the Census geocoder, 2 from Miami-Dade's address records
  (Quantum on the Bay One and Da Vinci on Douglas, whose register ZIPs were Boca Raton's by mistake). 374 of 382
  now have one; the 8 without have no street address at all.
- **8,278 new condominium profiles** from the State of Florida register (Approved only): Miami-Dade 3,645,
  Broward 2,878, Palm Beach 1,756 (one refused: a name that cleans to "& M"). One profile per street address and
  ZIP; 7,451 have a map position (Census geocoder), the rest keep address and ZIP for listing matching.
  Not covered: 744 register addresses with no street number (mostly large communities such as Century Village).
  Method and scripts: `scripts/condo-register/`; data `data/condo-register-profiles-2026-12-06.json`.
- **Site changes for the scale:** paged reads (the database returns 1,000 rows at most per request) in the map
  feed, sitemap and listings sync; the building page reads nearby buildings by area instead of all; town names
  from the address; low-rise wording; register-only profiles are `noindex` and out of the sitemap until they have
  listings or a confirmed fact; `/buildings` lists the researched towers plus a new search over all profiles
  (`/buildings/search`); the feed client asks by ZIP in groups of 30.
- **building-ingest** function now accepts `zip` and `addressAliases`.
- **Checked:** map feed 7,833 points (about 1 MB before compression); 3D map loads with no errors at 1440
  (8.4 s, software GL) and 390 (5.0 s, unchanged from before); labels appear on low-rise condos in Kendall;
  building pages and search fine at both widths.

## 6 Dec 2026, 5:45 am round (Miami time)

- **Database:** answering normally (0.5 s). Live map feed carries 7,833 condo points.
- **Fix to Saturday night's import:** stripping unit numbers ("#29") had also removed the comma before the town in
  529 addresses ("8111 Cleary Blvd Plantation, FL"). `build.py` corrected; the 529 addresses are being rewritten
  through `building-ingest` (`fix.py`), followed by a second Census lookup for the 827 profiles without a map
  position, now with the cleaned addresses.
- **Duplicates found and parked (29):** the import's address check compared a street to a full address, so some
  researched towers got a second profile from the register (1010 Brickell, Brickell Flatiron, both Brickell
  Heights towers, Paraiso Bayviews, Venetia, The Peninsula, Alaqua and others). For each, the register's address
  was added to the researched profile as a second address (useful for listing matching) or filled where it had
  none (Vue at Brickell, Elysee, Jade at Brickell Bay now have addresses and ZIPs). The 29 duplicates were taken
  off the map and noted "Duplicate of ...". **Removing them is a delete, so it waits for Tal.** List:
  `scripts/condo-register/` and `/home/claude/work/sfl/dedup-done.json`.
- **Live: rental rules on building pages.** Where the rental-rules page has a rule for a building, its profile
  now shows it ("Monthly rentals allowed: 30-day minimum, up to 12 leases a year"), each source named and linked
  with its date, a note that the rules come from published lists and should be confirmed with the association,
  and a link to the full rental page. Re-running the rental compile against all profiles linked 20 more buildings
  (Canvas, Paramount Bay, Akoya, The Decoplage, La Perla and others; each checked by hand against its address);
  141 of 221 rental buildings now link to a page. Matching is stricter for register profiles (full name only)
  and leaves out Broward, Palm Beach and parked duplicates.
- **Checked** at 1440 and 390: building pages with and without a rental rule, the rental page and `/buildings`,
  no page errors, no sideways scroll.
- **Research idea:** competitor building pages (Condo Black Book and similar) lead with rental rules, pet rules
  and HOA fees per building. We now show rental rules; pet rules and fees need a public source per building.
- **Next:** finish `fix.py`; second addresses for towers listed under two street numbers; floors and year built
  from county records.

## 6 Dec 2026, 8:45 am round (Miami time)

- **Database:** answering normally (0.9 s).
- **Address fix finished:** all 529 addresses rewritten with their town; the second Census lookup placed only 16
  more of 827.
- **Map positions from Miami-Dade's address records** (`scripts/condo-register/county_geo.py`, one request every
  3 seconds): 113 of the 329 unplaced Miami-Dade profiles found and saved, all inside county bounds. About 700
  profiles remain without a position (Miami-Dade 216, Broward 264, Palm Beach 218); they keep address and ZIP.
- **Research:** Broward County publishes its address points openly (`OpenDataAddressPoints`, with situs number,
  street, ZIP, latitude and longitude, and the parcel folio); West Palm Beach has a city layer. Next round can
  place the 264 Broward profiles the same way.
  Sources: https://services.arcgis.com/JMAJrTsHNLrSsWf5/ArcGIS/rest/services/OpenDataAddressPoints/FeatureServer ,
  https://data.pompanobeachfl.gov/dataset/broward-county-gis-address-points
- **Nothing changed in the site's code this round** (data only; the map feed picks up the new positions within
  six hours).
- **Still waiting on Tal:** delete the 29 parked duplicate profiles.

## 6 Dec 2026, 11:45 am round (Miami time)

- **Database:** answering normally (0.9 s).
- **Broward map positions** from Broward County's open address points (`scripts/condo-register/broward_geo.py`):
  24 of the 264 unplaced Broward profiles found and saved (all inside Broward). A retry with case-insensitive
  street names found none more: checked by hand, the remaining register addresses (for example 2821 Somerset Dr,
  Lauderdale Lakes) are not in the county's address points at all, typically internal streets of large
  complexes. Left as they are: they keep address and ZIP for listing matching.
- **Unplaced now:** about 680 profiles (Miami-Dade 216, Broward 240, Palm Beach 218).
- **Research:** the county parcel layers (folio and parcel centre) would place these, since the register lists
  each condominium's parcel; worth trying next for Miami-Dade, where the parcel service is already known.
- **Nothing changed in the site's code this round.**
- **Still waiting on Tal:** delete the 29 parked duplicate profiles.

## 6 Dec 2026, 2:50 pm round (Miami time)

- **Database:** answering (3.0 s, slower than usual). Live site health check: home, `/buildings`, `/miami-3d`,
  building search, map feed (1.2 MB) and sitemap all answer 200 in under 1.6 s.
- **Live: residences on the map card.** Clicking any existing condo on the 3D map now shows its number of
  residences (from the state register or our research) beside built year, floors and height where known; the
  stat boxes size themselves to the facts a building has, so most register condos, which have only residences,
  no longer show a card with no facts. The map feed carries `units`.
- **Checked:** map opened on Camelot Two, Oceania III and Brickell Place at 1440 and 390, no page errors, cards
  correct; map load 3.6 s on the phone check (was 5.0 s).
- **Research:** none beyond the health check this round.
- **Still waiting on Tal:** delete the 29 parked duplicate profiles.

## 6 Dec 2026, 5:51 pm round
- Checked: Supabase answering; live map feed 7,959 points (7,927 with residence counts).
- Tried reading year built from Miami-Dade parcel data: condo reference folios carry YEAR_BUILT 0, so that source is dropped.
- Second-pass check of the 8 flagged models against official gallery renders: Vita at Grove Isle now reads as one continuous curved building (segments widened to join); Viceroy Aventura glass darkened and Shoma Bay glass warmed to match renders. Shorecrest, Olara, Ziggurat, Surf Row and NoMad Wynwood agree closely enough; left as is.

## 7 Dec 2026, 1:53 am round (8:53 pm Miami)
- Checked: home page 200 in 0.4 s, /buildings 200 in 0.7 s; Supabase answering.
- **Research:** Palm Beach County publishes its situs addresses openly (OpenData/open_data_v2 layer 0, "Situs Address": house number, street, ZIP, parcel number, point geometry).
  Source: https://pbcmaps.pbcgov.org/arcgis/rest/services/OpenData/open_data_v2/FeatureServer/0
- **Built (profile coverage):** `scripts/condo-register/pb_geo.py` matched Palm Beach register profiles the Census lookup missed by house number, street and ZIP, one request every 3 s. 207 tried, 67 placed (all inside county bounds), saved through building-ingest (update only, no deletes). Duplicates awaiting removal were skipped.
- Still without a position: about 607 (Miami-Dade 216, Broward 240, Palm Beach 151). They keep address and ZIP for IDX matching. Next: try Miami-Dade parcel centres for the 216.
- No site code changed (data only); the map feed picks up the new points when its cache refreshes.

## 7 Dec 2026, 4:54 am round (11:54 pm Miami)
- **Site health:** map feed now 8,026 points (last round's 67 Palm Beach positions are live). Crawled 51 pages (main sections plus 40 random sitemap URLs) and every one of their 857 internal links: 0 broken.
- **Research:** Mapbox GL JS 3.36 fixes fill layers being re-uploaded every frame with many feature states, and 3.37 (release candidate) precompiles shaders for faster first load. Source: https://github.com/mapbox/mapbox-gl-js/releases
- **Built (map speed):** upgraded mapbox-gl 3.20.0 → 3.34.4, the newest release at least two weeks old. Newer releases wait until they are two weeks old. The new package no longer supplies GeoJSON types globally, so @types/geojson is added and four files import them.
- Checks (local build vs live, swiftshader): no page errors at 1440 or 390 on /miami-3d, / and /preconstruction-3d; map ready in 6.5–11.1 s at 1440 (live 9.4–11.2 s) and about 4.2 s at 390 (live 4.5–4.6 s). Towers, labels and controls render as before.
- Next: once 3.36.x is two weeks old (after 17 Dec), consider it for the feature-state fix.

## 7 Dec 2026, 7:55 am round (2:55 am Miami)
- Checked: the mapbox 3.34.4 deploy is READY and live (/miami-3d 200 in 0.45 s); feed 8,026 points; Supabase answering.
- Tried the 216 unplaced Miami-Dade profiles again: their addresses are not in the county address points either (example: 1401 SW 112th Ave does not exist there; many register addresses are ranges or lists). Parked; they keep address and ZIP for IDX matching.
- Rental-policy growth: searched for a new published list with per-building 6-month minimums. Brickellsold, ActiveRain, Josh Stein and Haute Living name no per-building terms, so there is nothing new to add.
- **Research idea:** Florida DBPR publishes condominium SIRS (reserve study) submissions in a public Qlik database (two views, before and after July 2025). Condo Scout-style profiles (units, floors, year built) are the competitor norm. Possible later item: show SIRS filed / not filed per building. This needs a reliable way to read the Qlik app first, so ask Tal before adding any safety data per building.
  Sources: https://www2.myfloridalicense.com/condominiums/condominiums-and-cooperatives-sirs-reporting/ and https://www.miamilivingmagazine.com/post/how-condo-scout-brings-data-driven-search-to-miami-condos
- **Built (new idea):** every existing-condominium profile (3+ storeys or unknown) now has a "Safety inspections and reserves" box. It explains Florida's milestone inspection and SIRS rules and links to the State SIRS filings, plus Miami-Dade's recertification search for Miami-Dade ZIPs. It makes no claims about any building.
- Checks: Icon (Miami-Dade), Granada Village C (Broward), Palm Beach Trace at 1440 and 390: all 200, no page errors, county link shown only for Miami-Dade.

## 7 Dec 2026, Tal request (4:10 am Miami): floor plans on phones
- On phones the floor-plan gate was a clipped form inside the blurred preview. Now phones see a "View N floor plans" button over the preview, which opens the form as a bottom pop-up (close button, Escape, tap outside, page behind doesn't scroll, 16 px inputs so iOS doesn't zoom, above the chat button). Desktop is unchanged. Same lead capture (source floor_plan) and email fallback.
- Checked on iPhone 13 emulation (888 Brickell): button → pop-up → submit (lead call stubbed) → pop-up closes and both plans show; no page errors. At 1440 the inline form shows and the phone button is hidden.
- Noticed: 888 Brickell's "Floor Plan 2" is an aerial photo, not a plan. Left as is (listing data).

## 7 Dec 2026, 10:57 am round (5:57 am Miami): SEO and content (AI discoverability)
- Checked: the floor-plan pop-up deploy is live; Supabase answering.
- **Research:** the repo's `geo` skill checklist. AI crawler rules are complete. llms.txt is generated from the database and current (175 projects), but its "Key pages" listed only 4 pages, so AI assistants were never pointed at our most citable pages.
- **Fixed:** llms.txt and llms-full.txt now also list existing condo buildings, tallest buildings, the condo pipeline, condos that allow Airbnb, architects and the pre-construction 3D map. Each one-line description matches that page's own title and description.
- Checks: build OK, typecheck OK; /, /llms.txt and /tallest-buildings return 200 with no page errors at 1440 and 390.
- Also today (Tal's requests): floor-plan pop-up on phones; outreach drafts and log (data/outreach); backlink plan doc; four Instagram reels with Higgsfield opener, voice and music (work/yt/ig, not in the repo).
- Next SEO area: titles and descriptions of /buildings profiles that now carry facts.

## 7 Dec 2026, Tal request: official websites on 4 listings
- Six Fisher Island, St. Regis Sunny Isles, Mandarin Oriental Residences and 1428 Brickell linked to agents' look-alike sites. With Tal's yes, their websiteUrl now points to the developers' official sites. Each site is confirmed by a developer or press source, listed in data/outreach/README.md.
- Possible follow-up: check every listing's websiteUrl the same way.

## 7 Dec 2026, 1:59 pm round (8:59 am Miami): site health (official-website audit, part 1)
- **Research:** how to tell an agent's look-alike site from the official one. Signals that mean agent: an agent named in the author/creator meta, a personal broker email, a "presented by an agent affiliated with…" line, or a ring of links to other projects' look-alike domains. A site built by the exclusive sales brokerage (IDX tools, resale listings) can still be the official one, if the developer's or sales team's press release names it.
- Checked 5 likely suspects from data/verified-websites.json, all official:
  - bentleyresidencesmiami.com: links Dezer Development, bentleyinfo@dezer.com
  - continuummiami.com: own team, press and legal pages
  - editionresidencesedgewater.com: team, press and legal pages
  - palmtreeresidencesmiami.com: PMG, team page
  - hqresidencesmiami.com: named as official by the exclusive sales agent, The Agency
- Next (part 2): delanomiamiresidences, iconbeachresidences, faenaresidencesmiami, unaresidencesmiami, atelierresidencesmiami, elleresidencesmiami, viceroybrickellresidences, mrcresidenceswpb, alinabocaraton, kempinskidesigndistrict, lillimiami.
- No site code changed this round.

## 7 Dec 2026, 5:01 pm round (12:01 pm Miami): outreach
- Gmail: the 3 floor-plan drafts have not been sent yet, so there are no replies to check.
- **Research:** nicholsarchitects.com is a parked domain (for sale), so the firm needs another contact route. Our architect index lists 20 firms; Kobi Karp has 11 credited projects with us.
- **Built:** one architect pitch draft to Kobi Karp (Info@KobiKarp.com, from the firm's own contact page). It offers corrections and invites a link from their press page. Logged in data/outreach/log.csv. That makes 4 drafts today, under the 5-a-day cap.
- No site code changed.

## 7 Dec 2026, 8:03 pm round (3:03 pm Miami): SEO and content (titles and descriptions, building profiles)
- **Research:** sampled 30 of the 382 indexable building profiles from the live sitemap. Titles were 43–60 characters, descriptions 132–160, pages 511–753 words, no duplicates. But every title promised "Resales" while no building has listings yet.
- **Fixed:** titles now say "Facts" and switch to "Facts and Resales" automatically once a building has live listings (the IDX feed). The listing count is computed once and also drives the existing noindex rule.
- Checks: build OK; /buildings/brickell-place, /buildings and / return 200 with no page errors at 1440 and 390.
- Also today (Tal): Benji presenter reel draft (work/yt/ig/benji-villa-miami-presenter.mp4) for Benji's approval. IDX approved; waiting on the Bridge token and Tal's yes for Vercel environment variables.

## 7 Dec 2026, 11:04 pm round (6:04 pm Miami): site health (official-website audit, part 2)
- **Research:** official sites usually show the developer: a developer link in the footer, a developer privacy policy, a "Team" page, or a title that says "Official". Seen this round: PMG on Delano, Related on Icon Beach and Viceroy, OKO and Fortune on LILLI, Dagrosa on Kempinski.
- Checked 11 sites; 10 are official: Alina, Delano, Elle, Faena, Icon Beach, Kempinski, LILLI, Mr. C West Palm Beach, Una, Viceroy Brickell.
- atelierresidencesmiami.com is a GoDaddy "Launching Soon" placeholder that names no owner, so I can't verify it. It is removed from data/verified-websites.json, which hides the "Official website" button on that listing until a verifiable site exists. The listing data itself is unchanged.
- Audit total so far: 20 of 117 checked, 4 switched (7 Dec), 1 hidden. Next part: the remaining sites, in batches of about 12.

## 8 Dec 2026, 2:06 am round (9:06 pm Miami, 7 Dec): SEO and content (structured data, building profiles)
- **Research:** the live JSON-LD on building profiles used type Residence with a `yearBuilt` key, but yearBuilt is not a Residence property in schema.org, so validators drop it. Unit count, ZIP and image were not marked up at all.
- **Fixed:** building profiles now use ApartmentComplex (a Residence subtype), with:
  - numberOfAccommodationUnits for the unit count
  - postalCode in the address
  - image when the profile has one
  - storeys, height (metres) and year built as additionalProperty values
- Checks: build OK; Santa Maria and Brickell Place output checked; building, buildings index and home pages return 200 with no page errors at 1440 and 390.

## 8 Dec 2026, 5:08 am round (12:08 am Miami): outreach
- Gmail: the 4 earlier drafts are still unsent; no replies to check.
- **Research:** reused the official-site audit. Of the sites confirmed this week, 5 belong to projects with no floor plans: LILLI, ELLE, Mr. C West Palm Beach, Kempinski and Viceroy Brickell (Icon Beach has none either).
- **Built:** 3 floor-plan request drafts in Tal's Gmail (LILLI, ELLE, Mr. C West Palm Beach), each to the address published on the developer's official site. Logged in data/outreach/log.csv. That is 3 of the 5 allowed today.
- No site code changed.

## 8 Dec 2026, 8:10 am round (3:10 am Miami): SEO and content (internal links, sitemap)
- **Research:** crawled 260 pages from the home page. All 789 sitemap URLs are linked from somewhere (0 orphans), and building and listing pages already link to each other. But 441 sitemap URLs claimed they changed today. Google stops trusting lastmod that always says "today".
- **Cause, two parts:** (1) static and index pages used the build date. (2) A parsing bug: Postgres timestamps like `2026-12-06 10:50:17.55+00` had "Z" appended after the offset, which is invalid, so the date fell back to today.
- **Fixed in src/app/sitemap.ts:**
  - Timestamps now parse correctly.
  - Index pages take the date their data last changed: home, map, pipeline and tallest use the latest listing; /buildings and the Airbnb page use the latest building; each area page uses the latest change to the area or its listings.
  - About, contact, terms and privacy have no lastmod.
- Result: 0 URLs falsely dated today; real dates run from 18 Nov to 2 Dec. Build OK; pages return 200 with no errors at 1440 and 390.

## 8 Dec 2026, 11:12 am round (6:12 am Miami): site health (official-website audit, part 3)
- **Research:** a site built and run by the exclusive sales brokerage still counts as official when it names the developer or carries the developer's legal and privacy pages. Examples this round: One World Properties (owpbrokers) on 2200 Brickell and 7200 Collins; Douglas Elliman with Lefferts on 72 Carlyle; Sotheby's with Horizon on 9900 West.
- Checked 12, all official: 14 ROC, 2200 Brickell, 42 Pine, 501 First (Aria Development), 72 Carlyle, 7200 Collins, 888 Brickell (dolcegabbana.com), 9900 West, Alana Bay Harbor Islands, Alhambra Parc, Anantara (One Thousand Group), Andare (Related).
- Audit total: 32 of 117 checked; 4 switched, 1 hidden. Next: alphabetical from "aria-reserve".
- No site code changed.

## 8 Dec 2026, 2:14 pm round (9:14 am Miami): SEO and content (page speed)
- **Measured** live mobile LCP (Moto G4, about 1.6 Mbps): home 0.7–2.2 s, listing 1.8 s, area 0.7 s, tallest 0.7 s; building profile 6.7–7.1 s and blog 7.2 s. CLS was 0.00–0.07 everywhere (fine).
- **Cause:** the slow pages put a full-size photo first, straight from Supabase storage: 340–680 KB, not resized (for example santamariabuilding.jpg is 678 KB). The site never uses Next's image optimiser, probably on purpose, because of Vercel's image-optimisation quota.
- **Tried and dropped:** eager loading with fetchpriority=high, plus a preconnect to storage. Measured no gain, because the time goes on downloading the bytes. Not pushed.
- **Real fix (needs Tal):** resized WebP copies of these photos at about 1200 px wide, roughly 80–150 KB each. This needs either (a) a storage write key (the Supabase service role key, the same environment variable the IDX sync needs), so autopilot can upload resized copies next to the originals; or (b) turning on Vercel image optimisation, which may cost money on the current plan.
- No site code changed this round.

## 8 Dec 2026, 5:16 pm round (12:16 pm Miami): outreach
- **Research:** the architects index shows Kobi Karp with 18 new projects (the 7 Dec log said 11, a miscount; the draft itself gives no number), Revuelta 12, and Sieger Suarez 8 new plus 3 completed.
- Revuelta's site fails its TLS certificate check, so it is skipped; no bypassing certificate errors.
- **Built:** one architect pitch draft to Sieger Suarez (INFO@SIEGERSUAREZ.COM, from the firm's own contact page). Logged. That is 4 drafts today, under the cap.
- No site code changed.

## 8 Dec 2026, 8:18 pm round (3:18 pm Miami): SEO and content (thin pages)
- **Research:** word counts on all 407 non-building sitemap pages. Medians: listings 683, area pages 911, blog 1,611, architects 272, developers 340. The thinnest were developer pages at 94–109 words (Groupe Pacific, Millennium Partners, The DYL Group, Brack Capital): no new projects and one finished building, which already has its own page.
- **Fixed:**
  - Developer pages with no new projects and at most one finished building are now noindex, follow.
  - The sitemap lists a developer only if it has a new project or at least two finished buildings: 138 → 134 developer URLs.
  - Pages with real content are unchanged (Related Group still index).
- Checks: build OK; robots meta verified on 4 developers; pages return 200 with no errors at 1440 and 390.
- Next thin-content candidates: architect pages (179–221 words for the 2-project firms) and /contact-us (123 words, which needs Tal's details).

## 8 Dec 2026, 11:20 pm round (6:20 pm Miami): tower realism (official-site renderings)
- **Research:** the 37 models that could not be checked have no building view in their own gallery. The official sites confirmed in this week's website audit are a second source: their hero and share images.
- **Checked:** 20 official sites (one request every 3 s; images viewed for comparison only, nothing stored). Only ELLE and Cove show the whole building.
  - ELLE Residences: form agrees. Corrected colour in public/tower-models.json: whiter slab bands and frame, paler grey-green glass, as in the official hero.
  - Cove Miami: form agrees; the only exterior is a sunset view that tints it rose, so colour stays until a daylight view appears.
- Recorded as a third pass in docs/model-shape-checks.md, with the 18 sites that still show no building.
- Checks: build OK; /miami-3d and the ELLE listing return 200 with no page errors at 1440 and 390; map canvas renders.
- **Next:** official-website audit part 4 (from "aria-reserve"); outreach once the UTC day turns (9 Dec: 5 drafts allowed).

## 9 Dec 2026, 2:23 am round (9:23 pm Miami, 8 Dec): SEO and content (keyword coverage)
- Supabase answering (neighbourhood and status queries).
- **Research (market-seo skill):** all 23 area pages cover "new condos in" and "pre-construction condos in" their area; no neighbourhood with projects lacks a page; the blog covers the skill's long-tail list. Open content gap: Florida condo safety laws for buyers (needs statute and DBPR sources).
- **Found:** area and developer titles counted completed buildings as new projects (Brickell 29 vs 26 active; Related Group 19 vs 16), and 4+ developers with only finished buildings were titled "1 New Condo Project".
- **Fixed:** counts in area and developer titles and descriptions use active projects only; "Tallest" in area descriptions is the tallest active project; completed-only developers get "Developer Profile" and a description naming what they developed.
- Data note for later: 501 First Residences is marked COMPLETED in the database; worth checking against the official site before anything changes.
- Checks: build OK; Brickell, Related Group and Sapir pages return 200 with no page errors at 1440 and 390. GEO-AUDIT-REPORT.md updated (titles 91 → 92).
- **Next:** outreach (9 Dec allowance of 5); official-website audit part 4 from "aria-reserve".

## 9 Dec 2026, 8:25 am round (3:25 am Miami): Tallest page uses the 3D models
- Tal asked (8 Dec, 11:21 pm) whether the Tallest page's flat drawings had nicer updated versions; they did not, the page drew older flat massing. I offered to switch it this round.
- **Built:** a front-on picture of each of the 175 map models (same towerGeometry builder and day lighting as the map, orthographic camera, 6° elevation, 3 px per metre, transparent background) saved as WebP in public/skyline (2.4 MB in total, about 14 KB each, loaded lazily). src/lib/skyline-renders.json holds each picture's width and height in metres; the lineup scales every picture so the model's height equals the tower's listed height, keeping the true scale. Towers without a model keep the flat drawing.
- Tooling: scripts/skyline-renders (lineup.html goes in /home/claude/work/i2t/site; run node lineup.js <outdir> <slugs…> with the renderer on port 8765). Re-run after any model change.
- **Research note:** CTBUH and Future Model Toronto both show lineups as rendered elevations rather than flat blocks; this matches that style.
- Checks: build OK; /tallest-buildings returns 200 with no page errors at 1440 (14 pictures loaded) and 390 (11); bottoms sit on the baseline and labels are unchanged.
- **Next:** outreach (9 Dec allowance of 5); official-website audit part 4 from "aria-reserve".

## 9 Dec 2026, 11:26 am round (6:26 am Miami): outreach
- No replies yet to the 8 drafts from 7 and 8 Dec (none sent yet, as far as Gmail shows).
- 4 new floor-plan drafts in soldbytal@gmail.com, addresses taken from each project's own site: Okan Tower (sales@okandevelopment.com), Villa Miami, Edge House Miami, JEM Private Residences. Logged in data/outreach/log.csv. ORA by Casa Tua lists only a phone number and a form, so no draft.
- Research: the projects without floor plans were ranked by height; the next candidates with official sites are Baccarat, Faena, Mandarin Oriental, 1428 Brickell and EDITION Edgewater (their sites show only forms, so their contact pages need checking).
- **Next:** SEO round; official-website audit part 4 from "aria-reserve".

## 9 Dec 2026, 2:27 pm round (9:27 am Miami): SEO and content (freshness)
- Supabase answering (build fetched data).
- **Research:** hub pages checked for schema and dates; all have ItemList or Dataset schema. Area, pipeline and Tallest pages showed today's date as "Updated", which AI and search engines discount and which is not true of the data.
- **Fixed:** src/lib/freshness.ts gives the newest project updatedAt (per area on area pages); area pages, /miami-condo-pipeline and /tallest-buildings show that date and use it as dateModified. Brickell now reads "Updated November 30, 2026".
- Checks: build OK; Brickell, pipeline and Tallest pages 200 with no page errors at 1440 and 390. GEO-AUDIT-REPORT.md updated (content 81 → 82).
- **Next:** tower realism or building facts; official-website audit part 4 from "aria-reserve".

## 9 Dec 2026, 5:29 pm round (12:29 pm Miami): site health (official-website audit, part 4)
- Building facts skipped on purpose: year built has no usable public source until IDX (county parcels give 0, the property search is behind a bot check).
- **Checked 15** (aria-reserve-north-tower to cove-miami), one request each, 3 s apart; for each, the footer, the Florida 718.503 developer disclaimer, the named developer, or a firecrawl read for script-built pages.
  - Official: Arte Surfside, Avenia (Vertical Developments), Baccarat (444 Brickell One LLC / Related), Bay Harbor Towers (PPG Development), Bentley Residences (Dezer), Casa Bella, Cassia (Alta Developers), Cipriani, Continuum, Cora Merrick Park, Cove ("Official developer site"), Alina Residences.
  - **Hidden:** Bungalow East. thebungaloweast.com is a condosglobal.com agent page whose footer says "we do not represent the builder". The developer, Merrimac Ventures, has no Bungalow East page and bungaloweast.com is a broken Wix domain, so no official site to switch to; the link is hidden (removed from data/verified-websites.json) and the domain added to the outreach do-not-email list.
  - Not readable without getting past a bot check, so left as checked on 1 Dec: Aria Reserve, Botanic Residences, Banyan Tree WPB.
- Audit total: 47 of 117 checked; 4 switched, 2 hidden. Next: alphabetical from "cove-miami" onward.
- Checks: build OK; Bungalow East and Cove pages 200 with no page errors at 1440 and 390; Cove and Cassia still link to their sites.
- **Next:** SEO round.

## 9 Dec 2026, 8:31 pm round (3:31 pm Miami): SEO and content (Florida condo safety guide)
- **Research:** the content gap from 9 Dec (keyword round). Sourced only from the state: DBPR's inspections page (updated 13 Jan 2026) and FAQ, the SIRS reporting page, s. 553.899 and HB 913 (2025).
- **Built:** /florida-condo-safety-law. Short answer first; milestone inspections (3+ habitable storeys, 30 years or 25 by local decision, every 10 years, phase 1/2, 365-day repair start, 45-day owner summary); SIRS (8 items, every 10 years, 31 Dec 2025 deadline or 31 Dec 2026 with a milestone inspection, no waivers in budgets from 1 Jan 2025, DBPR database); what it means for pre-construction and resale buyers, with questions to ask; sources and a not-legal-advice line. Article, FAQPage and BreadcrumbList schema. Linked from building-profile safety boxes, llms.txt and the sitemap.
- Checks: build OK; page and Brickell Place 200 with no page errors at 1440 and 390; no sideways scroll on phones.
- **Next:** tower realism or map usability; official-website audit part 5 from "cove-miami".

## 9 Dec 2026, 11:33 pm round (6:33 pm Miami): map usability (shareable tower links)
- **Research:** Zillow's and Google Earth's 3D views put the selected place in the address, so a view can be sent on; ours opened from ?project= / ?building= links but never wrote them back, so a tower picked on the map could not be shared.
- **Built:** the /miami-3d address now follows the selection (?project=<slug> or ?building=<slug>, cleared when the panel closes; the update waits until a tower named in an incoming link has opened). A "Share this tower on the map" button under both panels opens the phone's share sheet, or copies the link on a computer ("Link copied").
- Checks: build OK; at 1440 and 390, links for Okan Tower and Brickell Place keep their address, the share button shows, the copied link is right (desktop), closing clears the address; no page errors.
- **Next:** SEO round; official-website audit part 5 from "cove-miami".

## 10 Dec 2026, 2:34 am round (9:34 pm Miami, 9 Dec): SEO (titles and descriptions sweep)
- Supabase answering (build fetched data).
- **Audit:** every sitemap URL (786) from a local build: no duplicates, no errors, one H1 each, no noindex in the sitemap. 18 architect titles were too long with the site name added; /buildings description was 181 characters.
- **Fixed:** pickTitle takes an optional length limit; architect pages use 42 (so the full title with " | PreConstructionMiami" stays at 65 or under) with new shorter options; /buildings description now 147.
- Research note: Google shows about 60 characters of a title; the brand at the end is what gets cut, so the fix keeps the building firm's name and count whole.
- Checks: build OK; Arquitectonica and /buildings 200 with no page errors at 1440 and 390. GEO-AUDIT-REPORT.md updated (titles 92 → 94).
- **Next:** tower realism or map; official-website audit part 5 from "cove-miami"; outreach once 10 Dec allowance is due.

## 10 Dec 2026, 5:35 am round (12:35 am Miami): site health (official-website audit, part 5)
- **Checked 20** (delano-residences-miami to jean-georges-miami-tropic-residences), 3 s apart: footer, 718.503 disclaimer, "official website" wording, developer or sales-firm credit.
  - Official: Delano, Domus Brickell Center (subdomain of the brand's own domusflats.com), E11EVEN Hotel & Residences and E11EVEN Beyond, Edge House (Douglas Elliman Development Marketing named as exclusive sales; the developer's own site), Edgeworth, EDITION Edgewater, Ella, ELLE, both Four Seasons (Fort Partners' own pages), Gaia, Glass House, House of Wellness, HQ, HUB, Icon Beach, Miami Tropic (Terra's own page).
  - Behind a Cloudflare check, left as checked on 1 Dec: Duos Wynwood, Faena Residences.
  - No switches or hides this time.
- Audit total: 67 of 117 checked; 4 switched, 2 hidden. Next: after "jean-georges-miami-tropic-residences".
- No site change, so no build. Outreach for 10 Dec held back: 12 drafts from 7 to 9 Dec are still unsent in Gmail, and more would only pile up.
- **Next:** SEO round.

## 10 Dec 2026, 8:37 am and 11:39 am rounds (3:37 and 6:39 am Miami): SEO (llms.txt accuracy)
- 8:37 round: while checking listing schema on the live site, Vercel's Security Checkpoint returned 403 to my requests (also /robots.txt and /sitemap.xml). The firewall settings are not readable with this connection (Vercel MCP: no firewall access). At 11:39 everything returned 200 again, so it was most likely the platform's automatic protection reacting to my own burst of requests. Live checks now go one every 2 s or more, and big sweeps run against a local build.
- **Fixed (11:39 round):** llms.txt and llms-full.txt counted completed buildings as new (175; Brickell 29) and used today's date. Now 156 active plus 19 completed, area counts of active projects (Brickell 26), and "Data last updated" from the newest project change. robots.txt AI rules checked and fine.
- Checks: build OK; llms.txt lines verified locally; Arquitectonica and /buildings 200 with no page errors at 1440 and 390. GEO-AUDIT-REPORT.md updated (AI discoverability 93 → 94).
- Data note: two blog titles in the database give older counts (Bay Harbor "All 9", now 10 active). Left as written.
- **Next:** tower realism or map; official-website audit part 6 after "jean-georges-miami-tropic-residences".

## 10 Dec 2026, 2:41 pm round (9:41 am Miami): rental-policy page grows (6-month group)
- **Research:** Thine Agency's condo sitemap lists 325 building profiles, each with a "Long Term / Short Term Policy" line; 17 were already in thine.txt.
- **Built:** read 150 more profiles (one every 2.5 s), kept the 123 in Miami-Dade areas with a policy line, normalised the wording, and re-ran compile.py (which now treats 1-day and 1-week minimums as short-term and skips 12- and 24-month buildings, as for the other lists). The page grows from 213 to 306 buildings: six-month 13 → 73, three-month 29 → 37, monthly 63 → 71, short-term 103 → 110; 15 disputed (sources disagree, shown as such); 173 have 2+ sources; 169 link to our own pages.
- Checks: build OK; /miami-condos-that-allow-airbnb and /buildings/regalia 200 with no page errors at 1440 and 390.
- **Next:** SEO round; Thine's remaining ~175 profiles in a later round; official-website audit part 6.

## 10 Dec 2026, 5:43 pm round (12:43 pm Miami): SEO (internal links, rental rules on project pages)
- **Research:** after today's rental-page growth, 51 project listings are covered by a published rental rule, but only building profiles showed it.
- **Built:** RentalRuleCard (src/components/rentals) shared by /buildings/[slug] and /properties/[slug]; project pages show it above "Rail nearby". Sources, dates, the confirm-with-the-association note and the link to /miami-condos-that-allow-airbnb unchanged.
- Checks: build OK; 14 ROC, Okan Tower and Canvas show the box; pages 200 with no page errors at 1440 and 390. GEO-AUDIT-REPORT.md updated (content 84 → 85).
- **Next:** tower realism / map; Thine's remaining profiles; official-website audit part 6.

## 10 Dec 2026, 8:45 pm round (3:45 pm Miami): rental-policy page, the rest of Thine's profiles
- Read the remaining 158 Thine Agency condo profiles (one every 2.5 s); 117 had a Miami-Dade address and a policy line; one malformed line (Natiivo / Gale Miami) fixed by hand. thine.txt now holds 257 profiles.
- Page grows from 306 to 382 buildings: six-month 73 → 122, short-term 110 → 113, monthly 71 → 80, three-month 37 → 42; disputed 15 → 25 (where Thine's figure differs from another list, both are shown); 210 link to our own pages.
- Checks: build OK; /miami-condos-that-allow-airbnb and 14 ROC 200 with no page errors at 1440 and 390.

## 10 Dec 2026, evening (Tal's request, 6:29 pm Miami): "All construction" layer
- Tal asked for a map of all construction (offices, rentals, etc.) with profiles and 3D, after spotting the Citadel site missing from the map.
- **Research:** Florida YIMBY, CTBUH Skyscraper Center, developers' and architects' own pages, Markets of Tomorrow's office list (for discovery and two status points). First batch, 9 towers not in our condo list: Citadel HQ (1201 Brickell Bay), 1401 Brickell by Santander, One Bayfront Plaza, Namdar tower (250 SW 7th St), Miami Starlite (128 SW 7th St), 2900 Terrace, Mohawk at Wynwood, Forma Suites (200 NE 30th St), 1575 Alton Road. Positions from Miami-Dade's address points.
- **Data:** data/construction.json (facts, status notes, sources with dates); src/lib/construction.ts. No database change.
- **3D:** scripts/construction/models.py builds public/construction-models.json: generic straight-slab profiles from the shared builder, coloured by use (office blue, rental warm grey, mixed slate), at the published height or storeys x 4.3 m (office) / 3.4 m (residential), rotated to the nearest project model's street grid. Pictures for the pages in public/construction (lineup renderer, 188 KB).
- **Pages:** /construction (list by status, ItemList schema) and /construction/[slug] (facts, sources with dates, condos for sale within half a mile, other construction nearby, Place/ApartmentComplex schema). Sitemap and llms.txt entries.
- **Map:** "All construction: offices, rentals" switch on /miami-3d loads the models as their own layer with name labels and use-coloured dots, a card per tower linking to its profile, and ?construction=all or ?construction=<slug> links.
- Checks: build OK; pages 200; map card opens from the deep link at 1440 and 390; no page errors.
- **Next rounds:** grow the list (hotels, more rentals in Edgewater/Downtown/Miami Beach, Royal Caribbean HQ, Highland Park, The Ursa, Sweetbird North), one batch per round, each with sources.

## 11 Dec 2026, ~01:30 UTC: All construction widened to South Florida (Tal's request)
- 78 new towers from 359 Florida YIMBY articles (Jun 2025 to Dec 2026), hand-checked: 87 total (Miami-Dade 66, Broward 10, Palm Beach 11). Only 10+ storeys, condos already listed and Tampa/Orlando excluded.
- Positions from county address points (Miami-Dade, Palm Beach) and the US Census geocoder (Broward and misses). Every entry links its YIMBY articles; status note says "as reported on <date>".
- Index grouped by county; models.py draws multi-tower sites; 78 new renders (public/construction, 1.3 MB total).
- docs/missing-condos.md: condos found that we do not list, for Tal.
- Checked at 1440 and 390: index, two profiles, FTL deep link card; no page errors.

## 11 Dec 2026, 2:55 am round (9:55 pm Miami, 10 Dec): SEO (structured data)
- **Research (10 min):** Tal asked about selling the map as an API. Mapbox's terms require a separate commercial license for real estate apps and forbid sublicensing. Checked how portable Miami 3D is to MapLibre: we use the mapbox light-v11 style, the composite building extrusions, setFog, setLights and three.js custom layers. All have MapLibre equivalents (custom layers, fill-extrusion on OpenFreeMap/OSM building heights, sky); satellite would need a free imagery source. Waiting on Tal's choice (Mapbox licence vs MapLibre test).
- **Built:** JSON-LD check over 72 sampled pages: geo on area Place (23 pages), developer url on project brand, author/image on the safety-law Article. GEO-AUDIT-REPORT.md updated (structured data 92).
- **Checked:** build, 5 pages at 1440 and 390, no page errors.
- **Next:** tower realism (cmp offset per earlier log) or map round; SEO round after that (sitemap and indexation: 87 new construction pages).

## 11 Dec 2026, 5:56 am round (12:56 am Miami): tower realism, facing check
- **Research (10 min):** a way to check which way the map towers face without filed drawings: compare each model's rotation with the edges of the Miami-Dade property-appraiser lot it stands on (PaParcelView layer, point-in-parcel). Proposed towers almost always follow their lot.
- **Built:** facing check of all 112 Miami-Dade models (results: docs/facing-check-2026-12-11.json). 75 lie on a lot at their point and 37 fall on a road or condo-subdivided land with no lot. Of the 75, 68 match within 12 degrees. Of the 7 that differ: Edge House, Four Seasons Coconut Grove and Shoma Bay follow a diagonal road or curved causeway, which looks right on the map; Jean-Georges is only a few degrees off on screen; Vita at Grove Isle and The Links Estates sit on irregular low-rise lots. **The Standard Residences Brickell was turned about 45 degrees** to its rectangular river lot; its official street rendering shows the podium front square to the street, so it is now aligned (rotation 40.6 to 5.0, public/tower-models.json).
- Note for later: the map shows rotation as the reverse of the stored value (stored 76.8 shows as 13 degrees clockwise).
- **Checked:** top-down screenshot before and after; /miami-3d deep link, /preconstruction-3d and home at 1440 and 390, no page errors.
- **Next:** SEO round (sitemap and indexation, 87 new construction pages); then the 37 no-lot models by building footprint.

## 11 Dec 2026, 8:57 am round (3:57 am Miami): SEO (sitemap and indexation)
- **Research (10 min):** what a full sitemap and crawl check finds after the construction pages went in (see GEO-AUDIT-REPORT.md). Sitemap clean; the construction pages were HTML orphans.
- **Built:** footer link to /construction; area pages list up to 8 nearby construction towers (same area name or within 0.9 mi of the area map centre).
- **Checked:** 4 pages at 1440 and 390, no page errors; phone screenshot of the new block.
- **Next:** tower realism: facing check of the 37 no-lot models by Miami-Dade building footprint (BuildingFootprint layer) or nearest street.

## 11 Dec 2026, 11:58 am round (6:58 am Miami): tower realism, facing check part 2
- **Research (10 min):** for towers whose point falls on a road or condo-split land, the nearest lot within 35 m (largest ring) is a usable stand-in for the site.
- **Built:** checked the remaining 27 Miami-Dade models that way (docs/facing-check-2026-12-11-nolot.json); 24 match within 12 degrees. Vista Harbor (follows the Miami River and NW South River Dr) and Indian Creek Residences (follows the diagonal West Bay Harbor Dr lot) look right on screen; the nearest-lot reading was off. **Fouquet's Hotel & Residences (miami-design-residences)** was turned 15 degrees against the Design District's square grid; now aligned (rotation -15.4 to 3.0).
- Open: Fouquet's model straddles NE 39th St at its stored point; position needs the filed site plan before moving it. Seven Park (Broward) has no Miami-Dade lot; Broward and Palm Beach towers need their own county lot layers.
- **Checked:** top-down screenshots before and after; map deep link, /preconstruction-3d and home at 1440 and 390, no page errors.
- **Next:** SEO round (thin or template content); then facing check for Broward and Palm Beach towers.

## 11 Dec 2026, ~12:40 UTC: One Bayfront Plaza model (Tal: "our 3d model sucks")
- Was the generic office block (dark square shaft, podium). Now fitted to KPF's published 2017 renderings (ArchDaily, 13 Mar 2017): rounded-square plan, base about 64% of the top width widening mostly in the upper half, rounded-in crown with a lit band, light silver-blue glass, full-height fins, no podium.
- New builder form 'vase' in towerGeometry.js; construction entries can now carry a `model` override and a `modelNote`/`modelSource` (models.py, data/construction.json); the map card and profile caption say when a model follows a published rendering. Architect added (KPF, 2017 design) with the ArchDaily source.
- Note: in headless SwiftShader checks, construction models at fine detail (the nearest few) sometimes do not draw although the layer reports them visible; coarse detail always draws. The front-view render matches; worth a look on a real GPU.

## 11 Dec 2026, ~13:30 UTC: office towers fitted to their renderings (Tal: "fix all the office 3d buildings")
- Citadel HQ (Foster + Partners, July 2026 filing renderings): round tapering shaft, light glass with white floor bands, rounded podium, new 'disc' crown cantilevered past the shaft.
- Santander Tower (published rendering): rounded-rectangle shaft, new 'diagrid' white diagonal exoskeleton, new 'band' crown (white band over a red strip).
- 283 Catalonia Ave (filed elevation): cream masonry with punched windows (masonry grid), three-storey base.
- Helm Design District (CUBE3 renderings): 36-storey rounded residential tower with banded balconies on a rounded podium, plus the 8-storey office building.
- One Bayfront Plaza was done earlier today. All five carry a modelNote and a rendering source on the map card and profile; new renders in public/construction.
- Builder additions in towerGeometry.js are opt-in (diagrid flag, roof 'disc' and 'band'); no existing tower uses them.

## 11 Dec 2026, 2:59 pm round (9:59 am Miami): SEO (thin content)
- **Research (10 min):** word counts across the whole sitemap (GEO-AUDIT-REPORT.md). The new construction profiles were the thinnest group.
- **Built:** "What the stage means", "How it compares" (rank by storeys, county count) and "Rail nearby" on every construction profile. Median 254 to 334 words.
- **Checked:** 4 pages at 1440 and 390, no page errors.
- **Next:** tower realism for the tallest rental/residential construction towers from their renderings (Calle 8, 66 SW 6th, 109 NE 2nd, 1210 NW 2nd, NEMA, Biscayne 18).

## 11 Dec 2026, 6:01 pm round (1:01 pm Miami): permits pass for "every active construction site" (Tal's question)
- **Research (10 min):** City of Miami publishes every iBuild permit as an open ArcGIS layer (302,500 records: status, scope, folio, address, point). No storey field, but elevator permits mark multi-storey buildings.
- **Built:** data/permits/miami-city-candidates.json. 1,251 active or on-hold new-building permits since 2020 on 1,013 lots; 62 lots also have 2+ elevator applications. 24 of those are already on our map; **38 are not** (some are our towers just over 90 m off, e.g. Santander matched the wrong neighbour, St. Regis Brickell, Mandarin Oriental; others look like hospitals, schools and rentals).
- **Next:** identify the 38 (name, use, storeys) from the property appraiser and public news, add the real towers to All construction with the permit as a source; then the same for Miami-Dade County (unincorporated), Miami Beach and Fort Lauderdale permit data.

## 11 Dec 2026, audit thread (Tal's audit task, run from the preconstruction-miami channel, not the iMac autopilot)
Changes made today outside the autopilot. Please do not undo them; details and sources in docs/status-sweep-2026-12-11.md.
- **Status sweep (Supabase):** 15 listings corrected against dated sources (6 now Completed incl. E11EVEN, District 225, The Crosby, Viceroy Brickell, Oasis Hallandale, The Well Bay Harbor; 3 Near completion; Delano now Pre-construction from $800K; Viceroy FTL from $715K; Waldorf Astoria Pompano Beach moved to Pompano Beach).
- **Counts:** home and About count only unfinished projects; "170+"/"130+" text is "150+".
- **Broker photos removed on purpose:** 47 listings had images or floor plans hotlinked from broker/listing sites (miamiresidential, miamicondoinvestments, condoblackbook, manhattanmiami, newconstructioncondomiami, miamiresidence, condosandcondos, etc.). Removed; backup in table backup_project_images_20261211. Do not restore them from those hosts. 20 listings now have no photo (list in the sweep doc); replace only with official developer renders stored in our own storage.
- **Blog:** real dates (29 Mar 2026) on the 20 older posts, excerpts/meta cleaned, three 2026 area round-ups unpublished and redirected to the 2027 versions (src/lib/blog-redirects.json). Backup table backup_blog_posts_20261211.
- **Fisher Island area:** new neighborhood fisher-island; The Links Estates (now described as 12 single-family estates) and Six Fisher Island moved off Key Biscayne.
- **Analytics stub:** src/lib/tracking.ts (empty IDs until Tal sends them).
- **Lead alerts:** a chat routine now reports new rows in public.leads to Tal five times a day. All 44 leads were still status "new".

## 11 Dec 2026, 9:02 pm round (4:02 pm Miami): identifying the 38 permit sites
- **Research:** property appraiser layer (use, floors, year built) for each lot, then Florida YIMBY's own search by address.
- **Result** (data/permits/miami-city-candidates.json, "identified"): 10 existing buildings or campuses (city land, schools, a shopping centre, existing rentals and offices doing elevator work), 2 of our own towers (Mandarin Oriental, St. Regis Brickell: pins just over 90 m from the permit point), 3 completed towers (2600 Biscayne/Neo Edgewater, Excel Miami, Mr. C Coconut Grove), 4 under 10 storeys (ENSO 8, Riverside Wharf 9, The Doris 8, Nolan House 5), Havana Enclave under construction (storeys to confirm), and 18 vacant lots with 2 to 5 elevator applications still unnamed, most likely mid-rise.
- **Takeaway:** in the City of Miami, no active permit points to a 10+ storey tower that is missing from our map. The gaps are mid-rise buildings.
- **Next:** Miami Beach, Miami-Dade unincorporated and Fort Lauderdale permits; and a decision from Tal on including buildings under 10 storeys.

## 12 Dec 2026, 0:04 am round (7:04 pm Miami): SEO (thin content, architects and developers)
- **Research (10 min):** which architect and developer pages are thin, and how many construction towers name a firm we already profile (Arquitectonica 8, Behar Font 5, Corwil 4, Kobi Karp 3, CUBE 3 2, ODP 2, KPF 2).
- **Built:** "Other towers by X going up" on architect and developer pages, plus a sentence in the architect summary.
- **Checked:** 4 pages at 1440 and 390, no page errors.
- **Next:** permits for Miami Beach, Fort Lauderdale and unincorporated Miami-Dade; Havana Enclave storeys.

## 12 Dec 2026, 3:06 am round (10:06 pm Miami, 11 Dec): county permits with storey counts
- **Research:** Miami-Dade County publishes its permit records as an open table (miamidade_permit_data, 495,910 rows) with StructureFloors and StructureUnits, covering City of Miami and other cities' folios too. Some rows are column-shifted; kept only rows with a valid 13-digit folio.
- **Built:** new-building permits since 2020 with 10+ storeys: 156 lots (data/permits/miami-dade-county-10plus.json). Lots whose property-appraiser record shows no finished building and that are not on our map: **22 added to All construction** (total 109), each sourced to its county permit record (and Florida YIMBY where it covers it). Named where YIMBY covers them (Unidos, Soleste on the Bay, Tower 91, Urbania NoMi 6 Ave, Dolphin Square, Edge at SoMi, hotel at 6747 Collins, 3055 NE 4th Ave); the rest are listed by address, e.g. a 63-storey, 449-unit permit at 246 NE 26th Terrace. Status "approved" with the note that the permit is issued and work may or may not have started; two YIMBY-confirmed sites marked under construction.
- Left out: parking, utility, government and hospital permits (storey fields there look unreliable), two Bal Harbour condo reference folios (existing condos), completed towers.
- **Checked:** /construction, two new profiles and a map deep link at 1440 and 390, no page errors; 22 new renders.

## 12 Dec 2026, 6:08 am round (1:08 am Miami): SEO (titles and descriptions)
- **Research (10 min):** title and description check over all 893 sitemap pages after the construction additions; titles were measured without the site-name suffix.
- **Built:** shorter construction and architect titles (36 characters before the suffix), short use words, area where it fits; index titles shortened.
- **Checked:** 4 pages at 1440 and 390, no page errors. Over-60 titles: from 100+ to 6.
- **Next:** tower realism for the tallest construction towers from their renderings (Calle 8, 66 SW 6th, 109 NE 2nd, 1210 NW 2nd, NEMA).

## 12 Dec 2026, 9:09 am round (4:09 am Miami): tallest construction towers fitted to renderings
- **Research (10 min):** renderings for the five tallest generic construction towers from their Florida YIMBY articles. 109 NE 2nd St (Fort Lauderdale) only shows its podium, so it stays generic.
- **Built:** Calle 8 (new 'wedge' form: one vertical face, the other sloping in, white balcony bands), 66 SW 6th St (plain glass slab, the only image is a massing), 1210 NW 2nd Ave (slender light-grey striped tower on an 8-storey base), NEMA (tall east tower and shorter west tower on a shared base, stone grid with bronze accents; west tower height read from the rendering). Model notes on card and profile; new renders.
- **Checked:** two profiles, a map deep link and home at 1440 and 390, no page errors.
- **Next:** SEO round (internal links or keyword gaps); then Miami Beach and Fort Lauderdale permits.

## 12 Dec 2026, 12:11 pm round (7:11 am Miami): SEO (AI discoverability, internal links)
- **Research (10 min):** robots and llms files after the construction additions; llms-full.txt was missing the 109 towers.
- **Built:** construction section in llms-full.txt with sources; area links on construction profiles (Footer neighbourhood lists exported for reuse).
- **Checked:** profile, llms-full, area page and home at 1440 and 390, no page errors.
- **Next:** Miami Beach and Fort Lauderdale permits; outreach drafts are on hold until Tal sends or clears the 12 waiting.

## 2026-12-12 15:13 UTC round — tower realism batch 2
- Fort Lauderdale permit services (ArcGIS) return HTTP 500; skipped, not retried.
- Refitted 6 construction towers to their published renderings (shape note + source link on each): 3350 Biscayne (rounded, banded), Biscayne 18 / Melo (twin), LIVWRK Wynwood (three green-grid towers), 1836 Biscayne (white with dark bands), 720 NE 27th (bronze), 8000 East Dr (twin ovals). New renders in public/construction.
- Gaps: 3350's wave twist and 1836's stacked-block banding are only approximated.
- Build OK; chk.js no page errors at 1440/390.

## 12 Dec 2026, 6:15 pm round (1:15 pm Miami): SEO (page speed)
- Research: Playwright perf pass (LCP/CLS/bytes) over 8 page types on a local production build — the first speed audit in the rotation.
- **Live:** stopped every page downloading the 3.2 MB tower data. DynamicMap/DynamicWorld fetched at module level, which ran on route prefetch; now it starts when a map renders. Non-map pages: ~4.2 MB → 0.2–1.4 MB fetched.
- **Live:** /blog featured image no longer shifts the layout (CLS 0.13 → 0.007) and loads with high priority.
- Checks: build OK, chk.js no page errors at 1440/390, home and area maps still load.
- **Next:** /buildings 667 kB HTML and /construction CLS 0.14 at 390; then Miami Beach / Fort Lauderdale permits (Fort Lauderdale ArcGIS was HTTP 500 at 3:13 pm).

## 12 Dec 2026, 9:16 pm round (4:16 pm Miami): tower realism, facing check Broward and Palm Beach
- Research: found public parcel layers for both counties (Broward: BCPA PARCEL_POLY_BCPA_TAXROLL on ArcGIS Online; Palm Beach: Parcels FeatureServer with PARID). Overpass/OSM and FDOT's statewide parcels are not reachable from here. Also checked the live tower data: 3.2 MB raw is 141 kB with brotli, so no payload work needed.
- **Built:** facing check of 36 Broward and Palm Beach models against their parcels (docs/facing-check-2026-12-12-broward-palm-beach.json). 23 Broward models all within 7 degrees. Palm Beach: 10 of 13 within 4 degrees.
- **Fixed:** Nora House (West Palm Beach) was turned 12 degrees off the Nora district's square street grid; now aligned (rotation 102.17 to 90).
- **Held:** Shorecrest and The Ritz-Carlton Residences West Palm Beach are turned 16 degrees to follow S Flagler Dr, while their parcels follow the grid. Left as is until a site plan shows which way the towers face.
- Checks: build OK, chk.js no page errors at 1440/390.
- **Next:** SEO round (/buildings 667 kB HTML, /construction CLS at 390); site plans for Shorecrest and Ritz-Carlton WPB; Fouquet's site plan.

## 13 Dec 2026, 12:18 am round (7:18 pm Miami, 12 Dec): SEO (page speed, batch 2)
- Research: traced the /construction CLS with a layout-shift sources script: the cause was web-font swap from the Google Fonts stylesheet, so it affected every page.
- **Live:** fonts moved to next/font (self-hosted, size-matched fallbacks); CLS 0 on all five pages tested at both widths. Headline and body fonts confirmed unchanged on screen.
- **Live:** /buildings HTML 667 kB → 500 kB (slim rows to the table).
- Checks: build OK, chk.js no page errors at 1440/390.
- **Next:** non-SEO round (building facts or tower realism); then blog image resizing.

## 13 Dec 2026, 3:19 am round (10:19 pm Miami, 12 Dec): tower realism, 1836 Biscayne
- Research: checked Gmail for outreach replies. None, which is expected because the 12 drafts are still unsent. Re-checked the log: year built still has no usable public source (county parcels give 0).
- **Live:** 1836 Biscayne refit to the Arquitectonica rendering. It is now a white tower split by a vertical slot into two halves and stacked in blocks with four recessed bands (shared builder `skyBands`), where before it was one uniform dark shaft. New render and model note.
- Gap: the rendering's bands are dark; ours read light because the builder plants gardens in sky bands. The podium should be a white box; it is still glass.
- Checks: build OK, /construction/1836-biscayne-boulevard 200, chk.js no page errors at 1440/390.
- **Next:** SEO round (blog card image resizing; then rotate to titles/descriptions recheck).

## 13 Dec 2026, 6:21 am round (1:21 am Miami): SEO (titles and descriptions)
- Research: blog image resizing would need either Vercel or Supabase image transforms (both can cost money) or uploaded resized copies; postponed and noted.
- **Live:** all 893 sitemap pages now have titles of 60 characters or fewer and descriptions of 70 to 160 characters, with no duplicates (6 long titles and 1 short description fixed). New pickPageTitle helper; fixed the construction descriptions that always lost their last word.
- Checks: build OK, chk.js no page errors at 1440/390.
- **Next:** non-SEO round (tower realism: 1836 dark bands and white podium, or 3350 twist; or Miami Beach permits).

## 13 Dec 2026, 9:22 am round (4:22 am Miami): tower realism, dark sky bands
- Research: the shared builder's `skyBands` always drew open garden floors, so a tower whose design has dark recessed bands (1836 Biscayne) could not be shown.
- **Built (opt-in, no other tower changes):** new `bandColor` option in towerGeometry.js. Band floors become a recessed dark glass strip in that colour, with no slab lines inside the band.
- **Live:** 1836 Biscayne now has four dark three-storey bands, matching the Arquitectonica rendering. New render.
- Checks: build OK, chk.js no page errors at 1440/390.
- **Next:** SEO round (rotate to structured data or internal links recheck); 3350 Biscayne twist; blog image copies plan.

## 13 Dec 2026, 12:23 pm round (7:23 am Miami): SEO (structured data and internal links)
- Research: ld.py over 73 sampled pages and a full local crawl (2,521 pages). Clean: no missing required schema fields, 0 orphan sitemap URLs.
- **Live:** richer construction-page schema: area and county, unit count for residential and rental towers, and the illustrative render as image.
- Noted: one blog post body links to a redirected blog URL (308). It is in database content, so it is left alone.
- Checks: build OK, chk.js no page errors at 1440/390.
- **Next:** non-SEO round (3350 Biscayne twist, or Miami Beach permits source, or building facts).

## 13 Dec 2026, 3:24 pm round (10:24 am Miami): tower realism, 3350 Biscayne
- Research: Tal asked about "The 3D Future" (Skool). Its core offer is towers where buyers pick an apartment from the floor plans. A per-floor "pick your unit" view is a possible later feature for projects that publish floor plans (needs floor plans; see outreach).
- **Live:** 3350 Biscayne refit to the Kobi Karp rendering: slimmer tower (34 x 27 m from 44 x 30), lighter silver glass, stronger balcony wave (waveAmplitude 0.09), taller 9-storey podium. New render.
- Gap: the podium's mural cannot be drawn; it stays a plain base.
- Checks: build OK, page 200, chk.js no page errors at 1440/390.
- **Next:** SEO round (keyword gaps via market-seo, or thin content recheck).

## 13 Dec 2026, 12:34 pm Miami (Tal's request): photo on the existing-building map card
- Tal asked for a building photo on the top-right card for resale buildings, and suggested scraping the web.
- **Live:** the card on Miami 3D now shows the building's photo with a linked credit (author and licence) whenever the building has a freely licensed photo. The /api/existing-buildings points carry img/credit/creditUrl. Checked at 1440 and 390 on Four Seasons Miami; no page errors.
- Coverage: only 23 of 8,660 buildings have a licensed photo (all from Wikimedia Commons).
- Not done: scraping photos from the web. Listing, agent and condo-site photos are copyrighted, and the standing rule is official or freely licensed sources only. Proposed to Tal: (1) a Wikimedia Commons pass over the tallest buildings, (2) IDX listing photos once the feed is live, if the MLS display rules allow them as a building photo, (3) asking developers for permission. Waiting on his choice.

## 13 Dec 2026, 6:26 pm round (1:26 pm Miami): building photos (Commons pass, started)
- Coverage: 23 of 8,660 buildings have a licensed photo. 26 buildings of 40+ storeys have none.
- **Blocked twice:** Wikimedia Commons rate-limits this workspace (HTTP 429, even at one request per 6 s), and uploads need the media-fetch ingest token, which this session cannot read (a safety check refused looking for it).
- Saved candidates found so far to data/photos/commons-candidates.md (Marquis, Icon Brickell South Tower), plus the list still to search.
- **Needs Tal:** to upload the photos, the media-fetch ingest token (or him running the upload), and his yes on the Commons plan.
- **Next:** SEO round; retry the Commons search with longer gaps.

## 13 Dec 2026, 9:27 pm round (4:27 pm Miami): SEO (llms.txt and AI crawler rules)
- Research: rechecked robots.txt, llms.txt and llms-full.txt on a local production build.
- **Live:** robots.txt now keeps AI crawlers out of /admin and /api/ in all 18 named groups (8 groups had only Allow: /, which overrode the * exclusions).
- Checks: build OK, chk.js no page errors at 1440/390.
- **Next:** non-SEO round (Commons photo search retry with long gaps; then tower realism).

## 14 Dec 2026, 12:28 am round (7:28 pm Miami, 13 Dec): redesign (branch `redesign`)
- Tal loves GPT's full-site redesign (docs/redesign-design-and-checklist.html on the branch) and asked to build it, making changes as needed. The work happens on the `redesign` branch, with a Vercel preview at preconstructionmiami-git-redesign-tals-projects-3c729629.vercel.app. It merges to main once the main pages are done and Tal has looked.
- Done on the branch so far: fonts (Manrope, DM Sans, DM Mono), the ink/sea/mint palette, buttons, the logo mark, the home hero on the live night map, and the new project cards. The cards show an honest "Project image unavailable" state where they used to show Unsplash stock photos of other buildings, plus the new stage colours.
- **Next rounds (redesign, in order):** project page, neighbourhood and listing pages, Miami 3D panel and cards, tallest and construction pages, developer, architect and building profiles, then blog, guides, About, Contact and account. Merge main into the branch at the start of each round.

## 14 Dec 2026, 3:29 am round (10:29 pm Miami, 13 Dec): redesign, project page (branch)
- Project page now opens with the category eyebrow, stage badge, large name, address, developer and Follow, then a ruled row of the four key numbers (price, units, floors, completion), then the gallery. Missing values read "Not yet published".
- Checks: build OK, no page errors at 1440/390.
- **Next:** facts table and inquiry card styling on the project page, then neighbourhood pages.

## 14 Dec 2026, 12:08 am Miami: redesign went live (Tal's call)
- Tal: "just update the live site, I'm good with everything and we'll change it along the way". He asked for a record of the old site in case he wants to revert.
- **Revert point:** branch `pre-redesign-2026-12-14` (commit 74d6790), the live site just before the merge. To restore it, deploy that branch or revert the merge commit on main. A visual record of every page type before the redesign (27 page types, desktop and mobile screenshots, features, SEO rules) is in docs/pre-redesign-snapshot-2026-12-13.html.
- Merged `redesign` into main: fonts, palette, buttons, logo, home night-map hero, project cards, project page header.
- Checks: build OK, chk.js no page errors at 1440/390, CLS 0.
- **Next rounds:** keep building the rest of the design straight on main (project facts and inquiry card, neighbourhood pages, Miami 3D panel, tallest, construction, profiles, blog, about, contact, account).

## 14 Dec 2026, 12:45 am Miami: exact port of GPT's design starts (Tal: "do the one it gave us")
- Tal compared the live pages with GPT's file and they did not match. From now on each page uses GPT's own markup and stylesheet.
- New `src/app/gpt.css`: GPT's stylesheet, scoped under `:where(.g)` (zero specificity, so Tailwind utilities on older components still win) and with `.block` renamed `.gblock` (Tailwind clash). A page opts in with a `g` class on its root.
- **Live:** project page (/properties/[slug]) and the site footer rebuilt from GPT's markup: breadcrumb, stage line, stats row, photo collage, facts list, compare, amenities, gallery, 3D, floor plans, rental, rail, FAQ, inquiry card with labelled fields, nearby buildings. InquiryForm and FollowButton have a `gpt` variant.
- Extracted GPT pages are in the scratchpad as page1..4.html (re-create with redesign/dump.js from the uploaded PreConstructionMiami.html; page numbers follow its page selector).
- **Next, same method:** home (page 1), project list (2), neighbourhood (4), Miami 3D (6), then the rest. Then swap ProjectCard for GPT's `.prop` card.

## 14 Dec 2026, 6:30 am round (1:30 am Miami): exact port, home page and project cards
- **Live:** home page rebuilt from GPT's page 1 markup: hero copy over the live night map, the three values, featured cards, skyline line-up in a rounded panel, neighbourhood rows, numbered steps, developer logo tiles and the dark inquiry panel with a working form (InquiryForm `gpt wide`).
- **Live:** ProjectCard is now GPT's `.prop` card everywhere it is used (home, list, neighbourhood, developer, building and project pages), with the follow bookmark on the image.
- Differences kept on purpose: the hero is our real map (GPT's was a drawing), so its region chips and legend are the map's own; neighbourhood rows have no "from $" price (not in the query yet).
- Checks: build OK, chk.js no page errors at 1440/390, CLS 0.
- **Next:** project list page (GPT page 2: filter row and chips), then neighbourhood page (page 4), then Miami 3D panel (page 6).

## 14 Dec 2026, 9:31 am round (4:31 am Miami): exact port, project list page
- **Live:** /new-condos rebuilt from GPT's page 2: breadcrumb, eyebrow and title, dark "Open 3D map" button, labelled filter row (search, neighbourhood, category, budget, sort), stage switch with the result count, GPT's cards, empty state and numbered pagination. A category filter is new (the URL already supported ?category=).
- Checks: build OK, filters change the URL and count (stage=building gives 72), no page errors at 1440/390.
- **Next:** neighbourhood page (GPT page 4), then Miami 3D panel (page 6).

## 2026-12-14 12:32 UTC — Redesign port: neighbourhood pages (GPT page 4)
- Rebuilt `src/app/areas/[neighborhood]/page.tsx` with GPT's own markup and stylesheet: crumb, intro, four stats (active, completed, from, tallest), live 3D map, at-a-glance data table, about, average price by unit type, project cards, lifestyle, questions, top developers, other towers going up (with our 3D illustration thumbnails and source links), more neighbourhoods, wide inquiry form.
- `ProjectFactsTable` has a `gpt` variant (`.datatable`); other pages keep the old one.
- Left out on purpose: GPT's tower-art figure in the header (we have no artwork for it) and the existing-buildings table (the page has no query for it yet).
- Checks: build OK; 1440 and 390 wide, no sideways scroll, no page errors on Brickell and Surfside; chk.js and perf.js run.
- Next: Miami 3D panel and cards (GPT page 6), then tallest, construction, buildings, developers.

## 2026-12-14 ~10:30 ET — GPT (Astra 6.3) 3D models for all 281 towers
- Tal sent Miami-281-Preview.html + Miami-281-Schedule.csv: GPT's revised profiles for 172 condo towers and 109 construction towers, its revised tower builder and a hand-built Waldorf model.
- `src/components/world/arch/towerGeometry.js` is now GPT's builder (podium screens, facade bands, terrace gardens, pool decks, entrances, planting; ~10x fewer triangles). It names groups glass/slab/frame/accent/stone/lobby/ground, so the map (archLayer.ts) and the project-page viewer (TowerModelViewer.tsx) got matching materials (GPT's roughness/metalness; lobby glow at night). Glass is no longer tinted on the map, since GPT's colours are already deep.
- Waldorf Astoria Residences Miami uses GPT's hand-built model (`waldorfAstra.js`, 320 m, ~12.8k triangles) as a hero model like Faena. Faena keeps our own hand-built model.
- Profiles: GPT's shapes, details and colours (Tal's call); positions and rotations stay ours (GPT moved 74 towers by 15–108 m; ours were checked against lots). Condos in public/tower-models.json; construction shapes as `model` overrides in data/construction.json, regenerated by scripts/construction/models.py. All 281 checked: profile in the site data equals GPT's apart from position.
- Checks: GPT's builder reproduces its own triangle counts for 279/281 (other two are hand-built). All 281 rendered through our lineup pipeline with no errors; condos compared with their photos on 8 contact sheets. Map and project pages at 1440/390, no page errors.
- Revert: previous builder and profiles are in git history before this commit.
- Next: Tal wants 70 towers refined to the Waldorf standard (hand-built). Packs of 10 for GPT, each checked here against renderings.

## 2026-12-14 ~11:00 ET — Biscayne design (GPT handoff PreconMiami-Claude.html), stage 1
- Handoff: 27 page designs + Next/Tailwind reference source. Its base stylesheet (skyline.css) is our gpt.css (777 of 781 rules identical); the new look is biscayne.css.
- Added `src/app/biscayne.css` (scoped by `scripts/design/scope-css.mjs`, reusable for future GPT stylesheets), Playfair Display italic as `--font-accent`, Biscayne palette in globals.css/tailwind (ink #07353d, sea #006e70, mint #7aebd7, paper #fcfdfa, new `flame` #c53723 for coral buttons; old `coral` alias stays sea).
- Header: white bar, sun-towers-water mark, coral "miami." dot, coral Contact pill. Footer: new mark.
- Home hero: `HomeHero.tsx` — GPT's 24 s 3D-illustration flyover (public/flyover/coast.mp4, labelled as illustration) with three tracked pins (Waldorf, Delano, 130 Biscayne), Flyover/Night map switch; the live map loads only when chosen (?area= still opens the map). Pauses off-screen, when hidden and for reduced motion.
- Not taken: the handoff's neighbourhood photos credited to Manhattan Miami and Time Out Miami (not ours to use); coast gallery waits for freely licensed photos.
- Checks: build OK; /, /new-condos, a project page, a neighbourhood page at 1440/390, no overflow, no page errors; map switch tested; chk.js clean; CLS 0.
- Next: port the remaining page types (Miami 3D panel, tallest, construction, buildings, developers, architects, pipeline, Airbnb, safety law, blog, about, contact, account, terms, privacy, areas index, building search) from the handoff's content/N.html.

## 2026-12-14 15:34 UTC round — Tallest page on the Biscayne design
- Research: GPT's motion handoff arrived mid-round (PreconMiami-Motion.html: cars, planes, boats, trains on the 3D map); assessed in the next entry.
- Built: /tallest-buildings rebuilt from handoff page 8 (crumb, intro with Open Miami 3D, line-up in the rounded frame, `datatable` ranking, How we measure). Data and schema unchanged.
- Checks: 1440/390 no overflow or errors; chk.js clean; LCP 260/172 ms, CLS 0.
- SEO rotation still overdue (redesign took the last rounds); next round alternates to SEO unless Tal's motion request takes priority.

## 2026-12-14 ~11:30 ET — Simulated city motion on the 3D map (Tal: "make the 3d map look more realistic? cars/traffic/planes")
- GPT's PreconMiami-Motion.html: its motion is a 2D canvas over the prototype's fixed artwork (README says to rebuild it on real geometry). Rebuilt in three.js as `src/components/world/motionLayer.ts`, a Mapbox custom layer in the same metre world as the towers.
- Data (public, ours): `public/motion/roads.json` from Miami-Dade County GIS Highways + Major Roads (scripts/motion/roads.py; 10,892 segments, 133 KB gzipped); `public/motion/water.json` boat routes kept inside the county's water boundaries (scripts/motion/water.py; Miami River, Brickell Bay, main channel, north and east bay); Metrorail/Metromover from public/transit.json.
- What moves: cars (instanced; keep right, turn at junctions, slow and stop, headlights and tail lights at night), boats with wakes, Metrorail (4-car, elevated) and Metromover trains, two aircraft on illustrative MIA approach lines with nav lights and strobe. Vehicles are drawn larger when zoomed out so they read at map scale.
- Control: options panel "Simulated city" Off / Light / Normal / Rush hour, with "an illustration, not live traffic or flight data". Phones default to Light (1,200 cars), desktop Normal (3,600). Off for reduced-motion users; paused in hidden tabs; not pickable.
- Checks: /miami-3d 1440/390, no errors or overflow; cars seen on I-95 and major roads; chk.js clean.
- Next: the same layer on /preconstruction-3d and the home Night map (they use map/DynamicMap, not MiamiWorld); local streets for denser downtown traffic; traffic-signal stops.

## 2026-12-14 18:35 UTC round — SEO: sitemap and indexation
- Research idea: FDOT publishes annual average daily traffic (AADT) counts per road segment (public open data). Weighting the simulated cars by AADT would put heavy traffic where it really is (I-95, US-1, the causeways) instead of spreading it by road class. Candidate for a motion round.
- Built: sitemap/indexation audit (GEO-AUDIT-REPORT.md, 97/100): 893/893 sitemap URLs are 200, indexable, self-canonical; 0 orphans in a 2,733-page crawl. Fixed 11 blog posts' internal links that went to /areas/<slug> duplicates or a retired, redirected post (rewritten at render time).
- Checks: build OK; blog post at 1440/390 no overflow or errors; chk.js clean.
- Next: Biscayne page ports continue (construction index and tower page next), motion on /preconstruction-3d and the home Night map.

## 2026-12-14 21:36 UTC round — Construction index on the Biscayne design
- Research idea: the county's "Highways/Major Roads" layers carry a road name per segment; drawing the names of causeways and the busiest roads as soft labels in the motion layer at night would help orientation on the 3D map. Not started.
- Built: /construction rebuilt from handoff page 9: crumb, intro with the two tallest illustrations (Citadel, Santander), county chips, `conrows` per county with illustration thumbnails, stage · use and a Source link per tower. ItemList and breadcrumb schema unchanged.
- Checks: 1440/390 no overflow or errors; chk.js clean.
- Next: construction tower page (handoff page 10), then buildings index/profile/search, developers, architects.

## 2026-12-15 00:37 UTC round — Construction tower pages on the Biscayne design
- Research idea: the CTBUH Skyscraper Center lists completed Miami towers with heights and year built; a "how it compares with today's skyline" line on each construction page (e.g. "would be the 3rd tallest in Miami today") would need only public CTBUH figures we already cite for several towers. Not started.
- Built: /construction/[slug] (110 pages) rebuilt from handoff page 10: crumb, intro, `split visual` with summary, status note with Source link, `facts` list and chips beside the illustration figure, then the `story` sections (stage, comparison, rail nearby, condos nearby, sources, other construction). Schema unchanged.
- Checks: Citadel and 1775 Biscayne at 1440/390, no overflow or errors; chk.js clean.
- Next: buildings index, building profile and building search (handoff pages 11–13).

## 2026-12-15 03:38 UTC round — Existing buildings index on the Biscayne design
- Research idea: the State of Florida condominium register we already load (8,660 condos) carries the association's filing year; a "built in" decade filter on /buildings/search would come straight from that public field. Not started.
- Built: /buildings rebuilt from handoff page 11: crumb, intro, `registry` search form for all 8,660 registered condos, GPT's `.browser` with filterrow (search, area, sort), live count and `.datatable.buildings` (building, address, area, storeys, height, residences, built, developer), `.empty` state. BuildingsBrowser rewritten in GPT markup (used only here). Skipped GPT's header art: it showed pre-construction towers, not standing ones.
- Checks: 1440/390 no overflow or errors; filter "brickell" → 50 of 382; chk.js clean.
- Next: building profile and building search (handoff pages 12–13), then developers and architects.

## 2026-12-15 06:40 UTC round — SEO: page speed after the redesign
- Research idea: Google Photorealistic 3D Tiles (CesiumJS) could give a real-photogrammetry "context" view around a project on its page; costs per session beyond the free allowance, so it would need Tal's go. Noted only.
- Built: page-speed audit of 9 page types after the Biscayne port (GEO-AUDIT-REPORT.md, 93/100). Phones now get a 720-wide flyover film (1.4 MB) instead of the full file: home video bytes at 390 wide 6.1 MB → 1.7 MB. `DynamicMap lazy` option, used on area pages.
- Checks: build OK; CLS 0 everywhere; home, area, project, 3D pages at 1440/390, no page errors; area-page map still renders.
- Next: building profile and building search (handoff pages 12–13), then developers and architects.

## 2026-12-15 09:41 UTC round — Building search on the Biscayne design
- Research idea: search results come back by name/address only; the register's large towers in the results (e.g. The Plaza 901 Brickell, Icon Brickell One) often lack storeys and height, so a batch that adds CTBUH/Emporis-free public heights for the 50 largest register-only Brickell towers would fill the most-seen blank cells and lift them out of noindex. Candidate for a building-facts round.
- Built: /buildings/search rebuilt from handoff page 12: crumb, intro, `registry` search form, `output` count, `.datatable.buildings` results (same columns as /buildings), `.empty` state with a link back. Still noindex; query logic unchanged.
- Checks: "", "brickell" (60), "33131" (65), no-match at 1440/390; no overflow, no page errors; chk.js clean.
- Next: building profile (handoff page 13), then developers and architects.

## 2026-12-15 12:43 UTC round — SEO: structured data after the redesign
- Research idea: Mapbox Standard exposes basemap config (colour themes, landmark icons, 3D trees in v3.x "show3dObjects"/"show3dTrees"-style options); checking which of those our style version supports could give real trees on the 3D map without our own palm layer. To verify against the Mapbox v3 changelog in a map round.
- Built: structured-data recheck on 33 pages (2 per template): all valid, one h1, self-canonical. Added `Blog` + 31 `BlogPosting` items to /blog, BreadcrumbList to /miami-3d and /preconstruction-3d. GEO-AUDIT-REPORT.md 96/100.
- Checks: build OK; JSON-LD parsed; chk.js clean.
- Next: building profile (handoff page 13), then developers and architects.

## 2026-12-15 15:44 UTC round — Building profile on the Biscayne design
- Research idea: the handoff's building profile shows four IDX tiles (For sale / Sold / For lease / Leased, "coming soon"); once the resale IDX is approved those tiles can carry live counts per building, which no Miami competitor shows on a building page with 3D. Parked until IDX is live.
- Built: /buildings/[slug] rebuilt from handoff page 13: crumb, intro with "Open in 3D", stats, split with photo figure, gblock sections (about with sources and chips, units, rental rule, safety, nearby, same developer, FAQ), gpt inquiry aside, new projects nearby as props. Schema, noindex rules and data unchanged.
- Checks: 4 profiles (photo, rental rule, no rule) at 1440/390: all sections present, no overflow, no page errors; register-only Icon Brickell One still noindex; chk.js clean.
- Next: developers index and profile (handoff pages 14–15), then architects.

## 2026-12-15 18:45 UTC round — SEO: keyword gap (buyer rights and deposits)
- Research: Florida Statutes 718.503 (15-day voidability legend) and 718.202 (deposit escrow) read in full on flsenate.gov (2026 edition). No page on the site covered the right to cancel or deposit protection; competitors' deposit posts rarely cite the statute.
- Built: /florida-condo-buyer-rights, statute-sourced guide with Article/FAQ/Breadcrumb schema; footer link, "How Florida protects deposits" link beside the deposit structure on project pages, sitemap and llms.txt entries.
- Checks: build OK; page 200 at 1440/390, one h1, 3 JSON-LD blocks, no overflow; link present on a project page; no page errors.
- Next: developers index and profile (handoff pages 14–15), then architects.

## 2026-12-15 21:47 UTC round — Developers index on the Biscayne design
- Research idea: the handoff's developer index puts the developers' tallest towers as an elevation beside the intro; we have no per-project tower cut-outs yet (only the 87 construction renders). Rendering one transparent elevation per active project from the 3D models (the same pipeline as construction-renders) would feed the developer, architect and area intros. Candidate for a map/realism round.
- Built: /developers rebuilt from handoff page 14: crumb, intro with "View architects", a live search box (name or neighbourhood) and `.directory` of `.firm` rows (logo, bio, neighbourhoods, project count), empty state with "Clear search". New shared client component FirmDirectory (reusable for architects). Schema unchanged.
- Checks: 134 rows; "brickell" → 24; no-match shows empty state, clear restores; 1440/390 no overflow, no page errors; chk.js clean.
- Next: developer profile (handoff page 15), then architects (16–17).

## 2026-12-16 00:48 UTC round — SEO: titles, descriptions, social tags, h1s
- Research idea: with titles, descriptions and schema clean site-wide, the biggest remaining SEO lever is external: the backlink outreach is on hold while 12 drafts wait in Tal's Gmail. Worth a reminder to Tal when he is next active rather than more drafts.
- Built: full-sitemap check of 894 URLs: titles (1 too long, fixed), descriptions (clean), OG/Twitter (clean), one unique h1 per page (clean). GEO-AUDIT-REPORT.md 98.
- Checks: tsc clean; change is metadata only.
- Next: developer profile (handoff page 15), then architects (16–17).

## 2026-12-16 01:50 UTC — Zekal footer signature (Tal's request, approved live)
- ZekalFooterSignature (src/components/zekal) in the footer of every public page: particle brain from zekal.ai's v14 signature, regroups into the Z every 13 s, hover message, pause button, reduced-motion static logo, lazy start and offscreen/hidden-tab pause. Label "Built by" ("powered by" not used: leads stay in the site's own admin). Link to zekal.ai with utm_source=preconstructionmiami.net, rel noopener nofollow. Tal approved: "Yes, put it on live site".
- Checks: live at 1440/390, no errors, no overflow, footer height unchanged on load.

## 2026-12-16 03:49 UTC round — Developer profile on the Biscayne design
- Research idea: the developer profile is a natural place for a small "skyline by this developer" elevation built from our tower models (all of a developer's projects side by side at true height); the tallest-buildings lineup code could be reused. Candidate for a later round.
- Built: /developers/[slug] rebuilt from handoff page 15: crumb, intro with logo (identity), stats, gblock sections (about, at a glance with the gpt facts table, completed buildings datatable, project cards, other towers as conrows, FAQ, other developers as nearby). Schema unchanged.
- Checks: Related Group, Terra, OKO at 1440/390: all sections, no overflow, no page errors; chk.js clean.
- Next: architects index and profile (handoff pages 16–17).

## 2026-12-16 06:50 UTC round — SEO: llms.txt and AI crawler rules
- Research idea: llms.txt readers (Perplexity, ChatGPT search) favour pages that state methodology; our /about already explains sourcing and corrections, so it is now listed in llms.txt. A short "How we check each fact" block on project pages linking to /about could carry the same signal into every listing.
- Built: llms.txt key pages + /areas and /about; llms-full.txt new Architects section (20 firms). robots rules re-checked (complete). GEO-AUDIT-REPORT.md 96.
- Checks: build OK; both files render; chk.js clean.
- Next: architects index and profile (handoff pages 16–17).

## 2026-12-16 09:51 UTC round — Architects index on the Biscayne design
- Research idea: architect names come from developer materials; several firms appear under slight variants (e.g. "ACPV Architects (Antonio Citterio Patricia Viel)"). Cross-checking firm names against the Florida DBPR architect business licence register would give each firm an official name and licence number to cite on its profile. Candidate for a building-facts round.
- Built: /architects rebuilt from handoff page 16: crumb, intro with "View developers", the shared FirmDirectory with live search (now takes a custom count line, e.g. "38 new projects · 17 completed buildings", and neighbourhoods), and "Firms with one project" as a gblock list. Schema unchanged.
- Checks: 20 firms + 50 single-project firms; "kobi" → 1; /developers still 134 rows; 1440/390 no overflow, no page errors; chk.js clean.
- Next: architect profile (handoff page 17), then pipeline (18).

## 2026-12-16 12:52 UTC round — SEO: thin and template content
- Research idea: the 74 developer pages now out of the index could come back in when the firm has a sourced one-line description (founding year, headquarters) from its own website; a later building-facts round could add those for the busiest firms first.
- Built: word-count audit of all sitemap URLs; shared thin-developer rule (src/lib/developerIndex.ts) used by the page's robots tag and the sitemap. 74 thin developer pages noindex and out of the sitemap, 60 indexed. GEO-AUDIT-REPORT.md content 87.
- Checks: build OK; sitemap and robots agree for all 134 developer pages; developer profiles render at 1440/390; chk.js clean.
- Next: architect profile (handoff page 17), then pipeline (18).

## 2026-12-16 15:53 UTC round — Architect profile on the Biscayne design
- Note: the cloud workspace was reset between rounds (scratchpad, /home/claude/work with the i2t renderer, yt films and GPT export are gone; node_modules reinstalled with npm ci). The repo itself and Tal's attachments survived; the handoff was unpacked again from the attachment. Local builds read Supabase with the public anon key (no .env needed). The i2t tower-check tools need rebuilding before the next realism round.
- Research idea: Arquitectonica's profile lists 55 works; a small "skyline by this architect" lineup from our tower models (all its towers side by side at true height) would make the architect pages distinctive. Same idea as for developers; build once, use on both.
- Built: /architects/[slug] rebuilt from handoff page 17: crumb, intro with "All architects", stats, gblock sections (new projects in the gpt facts table, completed buildings datatable with developer column, developers it works with, other towers as chips, FAQ with the data note). Schema unchanged.
- Checks: Arquitectonica (38 + 17 rows) and OMA at 1440/390, no overflow, no page errors; chk.js on 10 key templates clean.
- Next: pipeline (handoff page 18), then Airbnb (19).

## 2026-12-16 18:54 UTC round — SEO: internal links and orphans
- Research idea: the guides that rank best are the "best new condos in <area> 2027" posts; only Brickell, Fort Lauderdale and West Palm Beach have one. Edgewater, Downtown, Sunny Isles and Miami Beach area pages would each gain a guide link once those posts exist (written only from our listing data).
- Built: crawl of 2,726 internal URLs (0 orphans, 11 single-inlink pages); RelatedGuides block on /new-condos, area pages, /tallest-buildings and /construction. GEO-AUDIT-REPORT.md internal links 96.
- Checks: build OK; guide links present on all six hub types; 1440/390 no overflow; chk.js clean.
- Next: pipeline (handoff page 18), then Airbnb (19).

## 2026-12-16 21:55 UTC round — Condo pipeline on the Biscayne design
- Research idea: the pipeline CSV is the site's most citable asset (Dataset schema, CC BY); listing it on data portals that accept open real-estate datasets (e.g. Kaggle, data.world) with a link back would earn citations without outreach email. Needs Tal's OK since it means creating accounts.
- Built: /miami-condo-pipeline rebuilt from handoff page 18: crumb, intro with Download CSV, stats, jump chips, gblock sections with the handoff's bar datatables (year, stage, area, developer), largest projects table, FAQ, method and citation. Data, schema and CSV unchanged.
- Checks: 7 sections, 50 bars, 60 rows at 1440/390, no page overflow (tables scroll inside their box on phones), CSV 200; chk.js clean.
- Next: Airbnb-friendly condos (handoff page 19), then safety law (20).

## 2026-12-17 00:56 UTC round — SEO: sitemap and indexation
- Research idea: Google's sitemap lastmod is only trusted when it tracks real content changes; project lastmods come from updatedAt, which also moves on non-content edits (e.g. image link swaps). A contentUpdatedAt column (migration, needs Tal's OK) would keep lastmod honest. Noted only.
- Built: full sitemap/indexation check (820 URLs: all 200, indexable, self-canonical; crawl finds no indexable page missing). Added lastmod to the four static pages. GEO-AUDIT-REPORT.md 98.
- Checks: build OK; every sitemap entry has a lastmod; chk.js clean.
- Next: Airbnb-friendly condos (handoff page 19), then safety law (20).

## 2026-12-17 03:58 UTC round — Airbnb / rental-policy directory on the Biscayne design
- Research idea: Miami Beach's short-term rental rules are set by zoning district (the city publishes a map of where STRs are allowed); tagging each Miami Beach building in the directory with whether its zoning allows STRs would answer the question the notice tells buyers to check. Needs the city's GIS layer; candidate for a data round.
- Built: /miami-condos-that-allow-airbnb rebuilt from handoff page 19: crumb, intro, jump chips, notice, GPT browser (search, area select, seg buttons for All / New projects / Finished, live count, empty state with "Clear filters"), rentalgroup gblock datatables, FAQ and method. Groups with no match hide while filtering. Data, schema and counts unchanged.
- Checks: 382 buildings in 5 groups; Brickell → 84; Brickell + new → 13; no-match → empty state, clear restores; 1440/390 no overflow, no page errors; chk.js clean.
- Next: Florida condo safety law (handoff page 20), then blog index and post (21–22).

## 2026-12-17 06:59 UTC round — SEO: page speed (blog images)
- Research idea: five blog covers use gallery images (g-N) with no 720 version; generating -720 copies for gallery images during the next media round (same script as main-720) would finish the job and also speed up project galleries.
- Built: blog cards use thumbUrl (existing 720-wide copies). /blog image weight 5.5 MB → 1.8 MB. GEO-AUDIT-REPORT.md page speed 94.
- Checks: build OK; /blog, a post and home clean at 1440/390.
- Next: Florida condo safety law (handoff page 20), then blog index and post (21–22).

## 2026-12-17 10:00 UTC round — Legal guides on the Biscayne design
- Research idea: both legal guides carry a "checked on" date; a monthly check of the flsenate.gov statute pages (718.503, 718.202, 553.899) for amendments, with the date bumped only when re-read, would keep them trustworthy for AI citation. Candidate standing item.
- Built: shared Guide layout (src/components/ui/Guide.tsx: crumb, intro, readgrid with sticky "On this page", article.story) from handoff page 20. /florida-condo-safety-law and /florida-condo-buyer-rights both moved onto it; text, sources and schema unchanged.
- Checks: both guides at 1440/390: one h1, TOC links match section ids, 3 JSON-LD blocks, no overflow, no page errors; chk.js clean.
- Next: blog index and post (handoff pages 21–22), then about/contact/account/terms/privacy (23–27).

## 2026-12-17 13:01 UTC round — SEO: keyword coverage after the redesign
- Research idea: neighbourhoods with 4+ active projects but no guide post (Midtown/Wynwood 7, North Bay Village 5, Pompano Beach 5, Surfside 4). Posts would be written only from our listing data, but blog posts live in the database, so they need Tal's OK first.
- Built: keyword pass on hub headings: /new-condos h1 and the home lead now carry "pre-construction". GEO-AUDIT-REPORT.md keyword coverage 91.
- Checks: build OK; home and /new-condos at 1440/390, no overflow, no page errors.
- Next: blog index and post (handoff pages 21–22), then about/contact/account/terms/privacy (23–27).

## 2026-12-17 16:02 UTC round — Blog index on the Biscayne design
- Research idea: the handoff's blog cards credit each cover image ("Property Markets Group · Rendering"); our posts reuse project images whose credit lives on the project (images.credit). Looking the cover up by URL against projects.images would let each card carry the same credit line as the project page. Small follow-up.
- Built: /blog rebuilt from handoff page 21: crumb, intro, feature blogcard (full image, eyebrow with author, date and reading time), posts grid of blogcards with 720-wide thumbs and "Read article" links, closing chips. Dropped the old gradient placeholders and keyword badges. Blog and breadcrumb schema unchanged.
- Checks: 31 cards at 1440/390, feature image loads, no overflow, no page errors; image weight still ~1.8 MB; chk.js clean.
- Next: blog post (handoff page 22), then about/contact/account/terms/privacy (23–27).

## 2026-12-17 19:03 UTC round — Blog post template on the Biscayne design
- Research idea: posts that compare projects ("All 8 compared") link to each project; the chips under the article now list those links, so the same list could feed an ItemList schema on comparison posts, helping AI answers cite each project. Small SEO follow-up.
- Built: /blog/[slug] rebuilt from handoff page 22: crumb, intro (reading time, author, date), cover image, readgrid with "On this page" built from the article's own headings (ids match), article.story with tables in scrollable .overflow regions, dark callout, quick links (now includes Florida buyer rights), chips for projects the article links to, "Continue reading" blogcards with 720 thumbs. canonicalLinks and redirect-link rewriting kept; Article and breadcrumb schema unchanged.
- Checks: market report and Edgewater posts at 1440/390: one h1, all TOC anchors resolve (8 and 5), cover loads, 3 related cards, 2 JSON-LD, no overflow, no page errors; chk.js clean.
- Next: about/contact/account/terms/privacy (handoff pages 23–27); next round is SEO.

## 2026-12-17 22:04 UTC round — SEO: ItemList schema on comparison posts
- Research idea: the "under $1 million" and "under $500k" posts list prices that change; a "prices checked on" line per row, drawn from each project's own price-updated date, would keep them citable. Needs a check of what date field the projects carry.
- Built: blog posts that link 3+ projects emit an ItemList JSON-LD of those projects in article order (15 posts). Chips capped at 12. GEO-AUDIT-REPORT.md structured data 97.
- Checks: 73 / 8 / 0 items on three posts, link names real; 1440/390 no overflow, no page errors; chk.js clean.
- Next: about/contact/account/terms/privacy (handoff pages 23–27).

## 2026-12-18 01:05 UTC round — Terms and Privacy on the Biscayne design
- Research idea: the privacy policy is dated April 2026 and predates the tower-follow preview and the Zekal footer link (which carries UTM tags, no cookies). A review of what the site actually collects today (forms, analytics, local storage) against the policy text would tell Tal whether it needs an update; legal wording is his call, so this would be a list for him, not an edit.
- Built: /terms and /privacy moved onto the shared Guide layout (handoff pages 26–27): crumb, intro with "Last updated", sticky "On this page" (13 and 11 sections), article.story; the orange notice box is now the design's .notice. Wording unchanged (story word counts match live minus header).
- Checks: both at 1440/390: one h1, all TOC anchors resolve, canonical unchanged, no overflow, no page errors; chk.js clean.
- Next: about (23), contact (24), account (25); next round is SEO.

## 2026-12-18 04:07 UTC round — SEO: titles, descriptions, h1 and alt text recheck
- Research idea: the 820-URL meta crawl now runs in about a minute with 4 workers; keeping it as scripts/audit-meta.py with a fixed set of checks (title, description, h1, alt, canonical) would make each SEO round's first pass repeatable and comparable.
- Built: all 820 sitemap pages pass title/description/h1 checks. Fixed developer logo alt text (DevLogo: alt "<name> logo" on single logos). GEO-AUDIT-REPORT.md updated.
- Checks: /developers 59 logos labelled, related-group profile 4; no unlabelled images, no overflow, no page errors at 1440/390; chk.js clean.
- Next: about (23), contact (24), account (25).

## 2026-12-18 07:08 UTC round — About page on the Biscayne design
- Research idea: the About page's "Why Miami?" and "Why pre-construction?" sections carry unsourced claims (over 1,000 people moving to Florida daily; "below-market pricing"). They predate the sourcing rule; a sourced rewrite (Census/BEBR population figures, statute-backed deposit terms) or trimming them would bring the page in line. Wording change, so flag to Tal rather than edit.
- Built: /about rebuilt from handoff page 23: crumb, intro.withart with the elevation figure (five Brickell-area towers drawn from the map's own 3D models in /skyline, scaled by model height, linked to their pages), readgrid with "On this page", story with live counts dl, the six "how we build" items, building-next list (now linking the two published buyer guides), callout. Breadcrumb and Organization schema unchanged. H1 gets a break point so "PreConstructionMiami.net" wraps cleanly on phones.
- Checks: 1440/390: one h1, TOC anchors resolve, 5 tower images load, counts 150/149/70/8,660, no overflow, no page errors; chk.js clean.
- Next: contact (24), account (25); next round is SEO.

## 2026-12-18 10:09 UTC round — held: Vercel security checkpoint
- At 10:10 every page on preconstructionmiami.net (home, robots.txt, sitemap, llms.txt, /about) returned 403 with x-vercel-mitigated: challenge to this workspace, including with a Googlebot user agent. The firewall API is not available to this connection (404 "Seawall Config not found"), so the cause could not be checked. By 13:03 all pages returned 200 again with no mitigation header.
- Built: nothing (the planned llms.txt / AI-crawler audit needs the live files). No changes to firewall settings.
- Idea: a small uptime check each round (home, robots.txt, sitemap.xml return 200 without a challenge header) logged here, so any future challenge window is caught and timed.
- Next: SEO round (llms.txt and AI crawler rules), then contact (24) and account (25).

## 2026-12-18 13:10 UTC round — SEO: llms.txt and AI crawler rules
- Uptime check: home, robots.txt, sitemap.xml, llms.txt, llms-full.txt all 200 with no challenge header (the 10:10 checkpoint is gone).
- Research idea: llms.txt covers 245 of 820 sitemap URLs; the area pages and tallest list are in, but the 15 comparison posts are not. Listing those posts with one line each (projects compared, from the ItemList added yesterday) would point AI answers at our most citable pages.
- Built: shared indexableDevelopers() rule used by the sitemap and llms-full.txt; llms-full.txt drops 74 noindex developer links (508 → 434), all remaining links in the sitemap. GEO-AUDIT-REPORT.md updated.
- Checks: local sitemap still 820 (60 developers); llms.txt 245 links and llms-full.txt 434, 0 outside the sitemap; chk.js clean.
- Next: contact (24), account (25).

## 2026-12-18 16:11 UTC round — Contact page on the Biscayne design
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: the contact page lists the office address but has no LocalBusiness/RealEstateAgent schema; since the site is not a brokerage, an Organization "contactPoint" (email, hours) is the honest fit and would let AI answers quote how to reach us. Small SEO follow-up.
- Built: /contact-us rebuilt from handoff page 24: crumb, intro, the existing InquiryForm in its Biscayne variant (same lead route, source "contact") beside the office card (labels muted, five "what we can help with" items), location block with address and Google Maps directions link. The Mapbox static image is gone (one less third-party request and no token in the page).
- Checks: 1440/390: one h1, form present, submit with the lead API intercepted (no real lead created) posts source "contact" and shows the thank-you state; no overflow, no page errors; chk.js clean.
- Next: account (25); next round is SEO.

## 2026-12-18 19:12 UTC round — SEO: ContactPage schema
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: the 13:10 idea (list comparison posts in llms.txt) turned out to be done already: llms.txt lists every published post. Next keyword-gap round could check which area pages lack a matching buyer-guide post (Midtown/Wynwood, North Bay Village, Pompano Beach, Surfside are already waiting on Tal).
- Built: ContactPage JSON-LD on /contact-us with the Organization as mainEntity; contactPoint hours added from the page's published hours (seo.ts, so /about's Organization gets them too). GEO-AUDIT-REPORT.md structured data 98.
- Checks: JSON-LD parses on /contact-us and /about; contact form test (intercepted, no real lead) still shows thanks at 1440/390; chk.js clean.
- Next: account (25).

## 2026-12-18 22:13 UTC round — Account page on the Biscayne design
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: the account page lists followed towers but nothing tells a follower what changed since their last visit. Our projects already carry updatedAt; a "changed since you last looked" marker per followed tower (stored as a last-seen time per account) would give the account a reason to come back to. Needs a column, so it would be a migration for Tal to approve.
- Built: /account rebuilt from handoff page 25 (crumb, .account grid of .login and .bookmarks) with the real account logic unchanged: not-ready, signed-out (sign-up button plus "How it works" rows) and signed-in (greeting, email-confirm notice, calls-and-texts consent form, sign out; followed towers as .saved rows with area, stage, price, height, due year, Ask for prices, Unfollow). Still noindex.
- Checks: all three states with the account API mocked by a fictional user and two "(test)" towers (no real data touched), 1440/390: one h1, no overflow, no page errors; chk.js clean.
- Next: areas index (handoff 5), Miami 3D panel (6/7); next round is SEO.

## 2026-12-19 01:14 UTC round — SEO: internal links and orphans
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: Riviera Beach, Jupiter and other Palm Beach County towns with towers on the All-construction list have no area page; a light "Palm Beach County construction" index (towers by town, all from construction.json) would give them a home without thin area pages.
- Built: area pages keep every construction tower filed in their area (nearby ones still fill to 8). Crawl: 0 orphans, single-inlink pages 3 (Flagler House now on the West Palm Beach page).
- Checks: area pages at 1440/390 no overflow, no page errors; chk.js clean.
- Next: areas index (handoff 5), Miami 3D panel (6/7).

## 2026-12-19 04:15 UTC round — Neighbourhoods index on the Biscayne design
- Uptime check: home 200, no challenge header; Supabase up.
- Tal asked (20:22 ET) whether every Miami condo has a profile: answered from the 6 Dec log (8,278 register profiles plus 382 researched; 744 register entries without street numbers uncovered; register-only profiles noindex; 29 duplicates waiting on his delete OK; IDX tables empty). Offered: delete the 29 duplicates, or look into connecting a feed.
- Research idea: the handoff's area photo strip used third-party photos (a brokerage's skyline image, Time Out); left out under the photo rule. Freely licensed Commons photos per area, stored on our storage, could fill it later.
- Built: /areas rebuilt from handoff page 5: crumb, intro with the 3D elevation figure (five tall towers from the map's models), one section per county (Miami-Dade 18, Broward 4, Palm Beach 2 areas) with project counts and starting prices, tallest-per-area table in a scrollable region. Breadcrumb and ItemList schema unchanged.
- Checks: 1440/390: one h1, 5 tower images, 24 table rows, no overflow, no page errors; chk.js clean.
- Next: Miami 3D panel (handoff 6/7); next round is SEO. The redesign port is then complete.

## 2026-12-19 07:16 UTC round — SEO: page speed of the newly ported pages
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: blog cover images are project renders reused from listings; posts without a featured image fall back to no cover. A per-post Open Graph image built from the 3D skyline renders (as on /about) would give every post a share image we own outright.
- Built: blog article images use srcset (720 px copy on phones) and lazy loading; phone image weight down 18–41% on the two biggest posts. GEO-AUDIT-REPORT.md page speed 95.
- Checks: blog posts 1440/390: one h1, TOC anchors, cover loads, chips and continue cards present, no overflow, no page errors; chk.js clean.
- Next: Miami 3D panel (handoff 6/7), the last page of the redesign.

## 2026-12-19 10:17 UTC round — Miami 3D: panel and guide in the Biscayne style (handoff 6/7)
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: handoff 6/7 is an illustrated "atlas" mock of our own map (dots on a drawn plane, day and night). Our real Mapbox 3D map does more, so the map itself stays; the handoff's value is its control panel and labels, which this round adopts. A static atlas like it could still serve as a no-WebGL fallback for old phones.
- Built: map control panel restyled to the handoff (300 px card, ink #081B30 / muted #506176 / sea #00665C, grey-track segmented controls for Map/Satellite, Day/Night, Construction stage with its heading, and Simulated city); all controls and behaviour unchanged (MiamiWorld UI class colours only; map paint untouched). The guide under /miami-3d now uses Biscayne sections: intro, "Questions about the map" (same four FAQs, FAQPage schema unchanged), chips to Precon 3D, Tallest, All construction and Neighbourhoods.
- Checks: /miami-3d and /preconstruction-3d at 1440/390: canvas present, panel and stage group present, phone Options sheet opens, no overflow, no page errors, load time unchanged (about 6.5 s headless, software GL); chk.js clean.
- Redesign port: all handoff pages done. Next: back to tower realism and building facts in rotation; next round is SEO.

## 2026-12-19 13:18 UTC round — SEO: sitemap and indexation
- Uptime check: home 200, no challenge header; Supabase up.
- Research idea: 554 of 820 sitemap entries still carry November lastmods (mostly blog posts and register-backed pages whose data has not changed). Accurate as they are; an "updated" line shown on blog posts when a post's figures are refreshed would let the date move honestly.
- Built: sitemap lastmod for /areas and /miami-3d (19 Dec) and /about and /contact-us (18 Dec) reflects their rebuilds; data-driven dates still win when newer. Live audit: 820/820 return 200, indexable, self-canonical.
- Checks: local sitemap 820 URLs with the new dates; chk.js clean.
- Next: tower realism (the i2t compare tools need rebuilding after the workspace reset) or building facts.

## 2026-12-19 16:19 UTC round — site health: official-website audit, part 6
- Uptime check: home 200, no challenge header; Supabase up.
- Correction to the 18 Dec 10:09 note: the Vercel checkpoint that morning followed my own 820-URL live crawls (04:07 round, 4 parallel workers, twice), the same pattern as 10 Dec. Not a firewall setting to fix. Rule from now: no live sweeps; big sweeps run against a local build, live checks one request every 2 s or more. (The 13:18 sitemap audit was also a live sweep and is not repeated.)
- Checked 22 project websites, 3 s apart (jem-private-residences to okan-tower), for the developer credit, 718.503 disclaimer and "official" wording:
  - Official: JEM (© 1000 NE 2nd Ave Condo LLC), Kempinski Design District (developer Biscayne Residences Holdings, 718.503 text), LILLI (OKO Group, Fortune exclusive sales), Lofty Brickell, Mandarin Oriental West Palm Beach (© Great Gulf, 718.503), Mercedes-Benz Places (JDS's own page), Midtown Park ("Official Developer Site"), Millux Place (Habitat Group), Mr. C WPB (© Terra Group), NoBe PARC ("Official developer site"), Nomad Wynwood ("Official Developer Website"), Ocean Terrace (Witkoff's own page).
  - Agent look-alike: legacymiamiworldcenter.com ("© 2024 Miami Residential Group. This website is an independent site"). It was already not in data/verified-websites.json, so no "Official website" button shows; nothing to change.
  - Behind a bot check, left as last checked: La Baia (both towers), Mandarin Oriental North Tower, Miami Design Residences, Nora House, Ocean House, Okan Tower. Oasis Hallandale skipped (do-not-retry list).
- Audit total: 89 of 117 checked; 4 switched, 2 hidden, 0 new changes. Next: after "okan-tower".
- No site change, so no build or deploy.
- Research idea: Royal Palm Companies' own site may carry a Legacy page; if it does, that becomes the official link for Legacy Hotel & Residences (none found in a first search).
- Next: SEO round.

## 2026-12-19 23:06 UTC round — SEO: thin content (architect profiles)
- Uptime check: home 200, no challenge header; Supabase up. Sweep ran on a local build only.
- 20:04 (Tal's request): wrote the MRG brief (MRG-new-developments-brief.md) with a 175-project data export (JSON and CSV) for his MRG tab: rules on re-hosting images on MRG storage, no outbound image links, own copy (no duplicate text), matching slugs for later 301s, SEO, Florida 718.503 line. Flagged 13 Onda Residences images that point to the developer's site rather than our storage.
- Research idea: Onda Residences' gallery is the only project whose images are hotlinked from the developer's site (ondaresidences.com, Webflow). Re-hosting those 13 on our storage, as for every other project, would close the last hotlink.
- Built: architect profiles split joint-venture developers (no more "Mast Capital ... and Mast Capital"), link developers, and list other firms working in the same areas. Thinnest profiles up about 100 words with real facts.
- Checks: oma and arquitectonica at 1440/390 no overflow, no page errors; chk.js clean.
- Next: non-SEO round: re-host the Onda images (site health), or tower realism.

## 2026-12-20 02:07 UTC round — held: GitHub push access lost
- Since about 23:30 UTC on 19 Dec every push to soldbytal-ui/preconstructionmiami returns HTTP 403 (also after re-attaching the repo with push access). Fetch is also refused, so main cannot be pulled either. Commit 94413e3 (architect profiles) waits locally.
- Supabase up (401 without a key).
- No new build this round: work done now could not go live and would pile onto an unpulled main. Tal asked to check the Claude GitHub app's access to the repo.
- Next: push 94413e3 and this log as soon as access returns, then resume the rotation (non-SEO: re-host Onda's 13 hotlinked images; tower realism tools need rebuilding).

## 2026-12-20 08:09 UTC round — map and site speed: /buildings JavaScript
- GitHub access is back: 94413e3 (architect profiles) and the 02:07 log pushed at 08:10.
- Uptime: Supabase up.
- Research idea: a build-time check that fails when a "use client" file imports lib/supabase (directly or through lib/buildings, lib/queries), so this kind of bundle bloat cannot creep back.
- Found: /buildings shipped 59.7 kB of page JavaScript (156 kB first load), the heaviest route on the site, because the client-side search table imported feet() and cityOf() from lib/buildings, which pulls in the Supabase client.
- Built: the two helpers moved to lib/buildingFormat.ts (re-exported from lib/buildings so server code is unchanged); BuildingsBrowser imports them from there and imports the Building type only as a type. /buildings: 59.7 → 1.63 kB page JS, 156 → 98.1 kB first load.
- Checks: /buildings at 1440/390 lists 382 buildings, search "brickell" filters to 50, no overflow, no page errors; chk.js clean.
- Next: SEO round.

## 2026-12-20 11:10 UTC round — SEO: keyword gap, completion-year pages
- Uptime: Supabase up.
- Research idea: the same data supports "starting under $X in {area}" pages, but those would overlap the blog's under-$500k and under-$1M guides; better to add an area filter to those guides than new pages.
- Built: /new-condos/completing/[year] for 2027 (57 projects), 2029 (22) and 2030 (7) from developer-published completion dates; 2026 and 2028 keep their blog guides and are linked, not duplicated. Linked from /new-condos (year chips), the sitemap and llms.txt.
- Checks: all three years and /new-condos at 1440/390: one h1, self-canonical, table rows match the counts, no overflow, no page errors; /2028 returns 404 as intended; chk.js clean.
- Next: non-SEO round.

## 2026-12-20 14:11 UTC round — site health: official-website audit, part 7
- Uptime: Supabase up.
- Checked 14 project websites, 3 s apart (one-twenty-brickell to raleigh-at-rosewood):
  - Official: One Twenty Brickell (both, "Official Developer Site", 718.503), ONE W12 ("Official Developer Site", © PMG Residential), ORA by Casa Tua (718.503), Pagani ("Official Development Sales Website"), Palm Tree Residences (718.503), Parkside Brickell (© BI Group), Palma Miami Beach (loads on retry).
  - Kept, no conflicting cue: Ponce Park, Raffles Residences Coconut Grove.
  - Wrong project: origin-residences.com is a Phuket development (Origin Residences Bang Tao), not ours. Already not in verified-websites.json, so no button shows; the stored websiteUrl should be cleared by Tal (data change).
  - Not shown and left: Opus Coconut Grove (redirects to a META Development page on opus.unytos.ai), Raleigh (Shvo portfolio page). Behind a bot check: Onix Delray.
- Audit total: 103 of 117 checked. Next: after "raleigh-at-rosewood-residences".
- Research idea: the build-time guard against client files importing lib/supabase (from 08:09) is still worth adding.
- No site change, so no build or deploy.
- Next: SEO round.

## 2026-12-20 17:12 UTC round — SEO: meta recheck incl. the new pages
- Uptime: Supabase up. GitHub pushes working since 08:10.
- Research idea: an automated version of this check (scripts/audit-meta.py against a local build, failing on any over-length title, duplicate, missing h1 or bad JSON-LD) could run before every push, so new pages never ship with a long description.
- Built: completion-year page descriptions cut to about 132 characters. Local audit of 823 URLs otherwise clean.
- Checks: the three year pages and /new-condos at 1440/390, no page errors; chk.js clean.
- Next: non-SEO round (the client-import guard, or Onda image re-hosting if a storage path is available).

## 2026-12-20 20:13 UTC round — site health: guard against shipping the database client to browsers
- Uptime: Supabase up.
- Research idea: Next's built-in "server-only" package does the same job per module (import 'server-only' at the top of lib/supabase.ts makes any client import a build error). Our script also reports the import chain, so it stays; adding server-only later would be a second layer.
- Built: scripts/check-client-imports.mjs walks every "use client" file's imports (skipping import type and "use server" files) and fails if any chain reaches lib/supabase, printing the chain. Wired as npm "prebuild", so Vercel's build stops before a regression like the /buildings one (08:09) goes live. Tested: passes now; with the old BuildingsBrowser import restored it fails with "BuildingsBrowser.tsx -> lib/buildings.ts -> lib/supabase.ts".
- Checks: npm run build passes with the guard; chk.js clean.
- Next: SEO round.

## 2026-12-20 23:15 UTC round — SEO: internal links to completion-year lists
- Uptime: Supabase up; the prebuild guard ran clean.
- Research idea: project pages could also carry a "due in {year}" chip in the key facts row linking to the same list, but one link per page is enough for now; watch Search Console for the year pages before adding more.
- Built: project pages link to the list for their completion year (126 project pages in all). Local crawl counts above.
- Checks: Waldorf page at 1440/390 shows the new link, no overflow, no page errors; chk.js clean.
- Next: non-SEO round.

## 2026-12-21 02:17 UTC round — site health: official-website audit, part 8 (final batch)
- Uptime: Supabase up.
- Checked 16 project websites, 3 s apart (residences-at-the-boca-raton to the-crosby):
  - Official: Rivage ("Official Developer Website", developer Taylor Collins), Sage Intracoastal ("Official Developer Site", 718.503), Season One ("Developed by BI Group USA"), Shoma Bay ("Official Developer Website"), Shore Club Private Collection (Witkoff; sales by Douglas Elliman), Sixth and Rio (© 501 Aviva Owner LLC, 718.503), South Flagler House (Related Ross), The Berkeley (developer Al Adelson), Shorecrest WPB (Related Ross footer); Riva Residenze, Seventeen Gables, Rosewood Hillsboro Beach and The Crosby are the projects' own sites with no conflicting cue.
  - Agent look-alike: sevenparkmiami.com ("© 2026 Pink Miami", form consents to contact by Pink Miami "for real estate services"). The developer is Kadima Developers (citybiz.co, sales by Fortune). Removed from data/verified-websites.json, so Seven Park no longer shows an "Official website" button. Its four gallery images were also taken from that site; they are renderings, but their source is an agent's page, so flag to Tal whether to keep them (no deletion made).
  - Behind a bot check: The Residences at The Boca Raton, Surf Row.
  - Not shown and left: Smart Brickell III and St Regis Brickell (developer portfolio pages), The Avenue Coral Gables.
- Audit complete: 117 of 117 project links checked since 10 Dec. 5 switched to official sites, 3 hidden, the rest confirmed or left as last checked.
- Research idea: re-run this audit quarterly; sites change hands as sales move from developers to resale agents.
- Checks: Seven Park page renders without the button; chk.js clean.
- Next: SEO round.

### 2026-12-21 05:18 UTC: SEO round (structured data)
- Audited JSON-LD on one page per template against a local build. Only /terms and /privacy had none.
- Added WebPage + BreadcrumbList to /terms and /privacy, AboutPage wrapper on /about, description on architect Organization schema.
- Checked: build clean, chk.js clean, 1440/390 no overflow or errors.
- Next: non-SEO round.

## 2026-12-21 08:19 UTC round — site health: repeatable page audit
- Uptime: Supabase up.
- Research idea: we are on mapbox-gl ^3.34.4; before the next map-speed round, read the GitHub releases page for terrain/3D-model performance fixes since 3.34.
- Built: scripts/audit-pages.mjs (`npm run audit:pages [baseUrl]`), the meta-audit backlog item. Crawls the sitemap of a running local build (6 workers locally, one request per 2 s against any other host) and checks title, description length, one h1, canonical matches the sitemap URL, no noindex in the sitemap, JSON-LD parses, duplicate titles/descriptions. Exits 1 on errors.
- Result on today's build: 823 pages, 0 errors, 0 warnings (50 s).
- Side note: the 404 page carries two robots metas (noindex from Next plus the layout's index,follow). Google takes the stricter one, so harmless; tidy later.
- Next: SEO round.

## 2026-12-21 11:20 UTC round — SEO: llms.txt and AI crawler rules
- Uptime: Supabase up.
- Research idea: Ahrefs (137K sites) and Search Engine Land report AI engines rarely fetch llms.txt; keep it current but spend SEO effort on page HTML, schema and the sitemap.
- Audit: robots.txt fine (all AI crawlers allowed). llms-full.txt was missing the 382 researched building profiles; added an "Existing condo buildings" section matching the sitemap set (register-only stay out). llms.txt gains a Contact line.
- Checks: build clean, chk.js clean, audit:pages 823 pages 0 errors.
- Next: non-SEO round.

## 2026-12-21 14:21 UTC round — site health: 404 page
- Uptime: Supabase up.
- Research idea: Condo Black Book runs a monthly "Miami new development and pre-construction news" roundup that ranks well. We could publish a monthly pipeline update built from our own data changes (new projects, stage changes, new completion dates). Blog posts live in the DB and need Tal's OK, so it is on the list to ask.
- Built: the 404 page was the last page still in the pre-redesign style. Ported to the Biscayne layout (crumb, intro, "Where to go next" chips to 8 main sections). Its robots tag is now a single noindex,follow; it used to carry both noindex and the layout's index,follow.
- Checks: 404 status kept, 1440/390 screenshots fine, no overflow, no page errors.
- Next: SEO round.

## 2026-12-21 16:30 UTC — Tal's request: development news section
- Built /news and /news/[slug] from GPT's package (data file + validator + test kept as-is; pages restyled in Biscayne classes). Nav, mobile menu, footer, sitemap, llms.txt/llms-full.txt link it. NewsArticle, CollectionPage and Breadcrumb schema.
- Published 2 of GPT's 4 starter stories after reading their sources (Doral Sears site sale; Seaquarium lease signing). Held Aragon Avenue and ATMA in data/news-held.json: key figures not confirmed by a readable source.
- Publishing: GPT edits src/content/development-news.json only (runbook docs/DEVELOPMENT-NEWS.md).
- Checks: tests pass, build clean, audit:pages 826 pages 0 errors, 1440/1140/390 no overflow or errors, filters and search work.
- 16:45 UTC: news photos. Optional `image` field (validated: file must be in public/news/, with credit, licence and source). Both stories now carry Wikimedia Commons photos (Seaquarium entrance, Pietro 2013, CC BY-SA 3.0; Miami International Mall, Grahambrunk 2014, CC BY-SA 4.0), cropped to 1600x900 WebP and credited under the photo. Runbook has the photo rules for GPT. Firecrawl: 2 credits used (Wikipedia page, Commons file page) because Wikimedia's API was rate-limiting this workspace.
- 17:10 UTC: Tal asked Claude (not GPT) to run the news daily. Daily check scheduled 08:00 Toronto (trig_0191oS2BazwGgt8amHPVnzd6, self-rescheduling); routine in docs/DEVELOPMENT-NEWS.md. Scope widened to South Florida; categories now Acquisitions, Financing, Development, Zoning & policy, Land assembly, Construction, Business & tech, Market. First run: published Terra/1789 $94M Bank OZK loan for Belvedere Park, West Palm Beach (Bisnow, Dec 14).
- 17:30 UTC: Tal asked for the last 3 months of news. Added 5 stories from sources read today: Faena Residences $817M Tyko loan (CO, Oct 28); Namdar $345M Brickell rental loan (Bisnow, Nov 23); Playboy buys Freehand Miami for club, HQ move (Bisnow, Nov 9); Related Ross 50% of WPB Transit Village (Bisnow, Dec 7); ATMA two-tower plan (CO Dec 10, Bisnow Nov 10; replaces the held GPT draft, without the unconfirmed Dec 16 outcome). New optional `related` field links stories to our listings and area pages. Archive: 8 stories.

## 2026-12-21 17:22 UTC round — SEO: internal links to news
- Uptime: Supabase up.
- Research idea: today's news work showed Bisnow's South Florida index page is the quickest readable list of dated deals; the daily news check should start there.
- Built: NewsMentions block on project and area pages, fed by each story's `related` links (Faena listing; Brickell, Downtown, West Palm, Miami Beach, Key Biscayne area pages).
- Checks: build clean, chk.js clean, audit:pages 832/0 errors, 1440/390 no overflow or errors.
- Next: non-SEO round.
- 18:10 UTC: Tal: "Cant have missing photos". All 8 stories now have a photo; `image` is now required (build fails without one). Faena uses our listing rendering (developer); the other 5 new ones are Wikimedia Commons photos (Rhododendrites, Phillip Pessar, Farragutful, Adam Moss, P. Hughes; CC BY / BY-SA), cropped to 1600x900 and credited. Runbook step 5 gives the photo order. Firecrawl: 8 more credits (Commons API searches; Wikimedia rate-limits this workspace).

## 2026-12-21 20:23 UTC round — new feature: news RSS feed
- Uptime: Supabase up.
- Research idea: Google News Publisher Center lets a site register its news section and RSS feed for Google News surfaces; it needs Tal's Google account, so it goes on the ask list.
- Built: /news/feed.xml (RSS 2.0 with full text, sources, category and photo per story), linked from /news via rel=alternate. Static, rebuilt on each deploy.
- Checks: build clean, feed parses (8 items), audit:pages 832/0 errors, chk.js clean.
- Next: SEO round.

## 2026-12-21 — Tal's request: five map towers rebuilt (proposal, NOT live)
- Branch `hero-five`: Mercedes-Benz Places, Villa Miami, Aria Reserve, Casa Bella, Delano. Private before/after page sent to Tal; waiting for his yes.
- Before going live: confirm the front side of each and Villa Miami's garage position, light far-off version, environment map in TowerModelViewer, new skyline pictures, check on the real map.

## 2026-12-21 23:25 UTC round — SEO: page speed (listing and news photos)
- Uptime: Supabase up.
- Research idea: a deposit timeline tool (what is due at contract, groundbreaking, top-off, closing) on listings whose developer publishes its schedule; needs a source per project, so check how many listings have one before building.
- Found: phones loaded full-size main photos on listings and full 1600px news photos. Four listings (600 Miami Worldcenter, Hyde, Oasis Hallandale East, 38 West Eleventh) have no -720 copy, so their cards asked for a missing file.
- Built: srcset on the listing main photo and all news photos; 800px copies in public/news (test fails if one is missing; runbook updated); thumbUrl uses the full photo for those four listings.
- Result (local build, slow phone, single runs): Waldorf listing main photo 6.0 s → 2.0 s; news story 3.3 s → 1.9 s; /news photos 661 KB → 144 KB.
- Still open: gallery photos (g-N) have no small copies, 344 KB on the Waldorf listing; needs an upload to storage.
- Checks: npm test 12 passed, audit:pages 832/0 errors, chk.js clean, 1440/390 no overflow or page errors.
- Next: non-SEO round.

## 2026-12-22 01:15 UTC — Tal: "yes touch up every tower" (LIVE)
- TOP PRIORITY for the next rounds: hand-built models for every tower, five per round, tallest first. Two rounds in three go to towers; SEO and site health share the third.
- **Next five: 888 Brickell (Dolce&Gabbana), ORA by Casa Tua, 130 Biscayne, Cipriani, Okan.** Then follow height order in public/tower-models.json, skipping slugs already in HERO_MODELS.
- Live: the five hand-built towers (Mercedes-Benz Places, Villa Miami, Aria Reserve, Casa Bella, Delano).
- Live: `arch/towerFinish.ts`, one finish for all 281 generated models, used by the map, the project-page viewer and the skyline pictures. Windows, blinds and lit rooms drawn in the glass shader on the real floor lines; reflections from cityEnvironment; clear balcony railings (they used to be merged into the dark window glass); deep white bands on profiles with `band`. Light far-off models get their floors from the shader, so they have fewer triangles than before.
- Orientation corrected from sources: Aria Reserve faces 91.6 (developer fact sheet: flow-through, bay views east, sunset west). Mercedes faces 271.4 (floor plans name north and south towers with homes facing east and west; the front rendering looks over it to the bay). Villa Miami's garage moved to 501 NE 29th Street across the street (Florida YIMBY, matches the filed position). Casa Bella and Delano: front side still unconfirmed.
- All 175 skyline pictures redrawn: `NODE_PATH=$(npm root -g):node_modules node scripts/skyline-renders/render.js [slug ...]`. Run it for each new batch.
- Harness: /home/claude/m5 (sheet.sh <offset> <count> gen|fin <out.png> puts each stored rendering above its model; shotmap.js runs the real map layer). It is outside the repo and may vanish. Many main photos are interiors or logos, so look at the gallery and the developer's site for the exterior.
- Checks: tsc, npm test 12/12, chk.js clean, viewers at 1440/390, live map opened on three towers with no errors. The live map does load in this workspace's Chromium: /miami-3d?project=<slug>, wait about 45 s.

## 2026-12-22 — Tal asked: Google Photorealistic 3D Tiles for existing buildings?
- Answered: as a separate "Realistic" view, not inside the Mapbox map (Google's non-Google-map clause). 1,000 free loads a month, then $6 per 1,000. Needs Tal's OK and his own Google Maps key (billing plus daily cap). Do not start without both.
- Free step to do on our side: windows and better materials on the grey existing buildings.

## 2026-12-22 02:20 UTC — Realistic view of Brickell (built, hidden until Tal adds a Google key)
- Tal, 21 Dec: "yes do it" to the Google photorealistic test on Brickell.
- /miami-3d/realistic (noindex) and a "Realistic" button on the 3D map. Both appear only when NEXT_PUBLIC_GOOGLE_MAPS_KEY is set in Vercel AND the site is redeployed (push any commit). Tal sets the key himself; never print it.
- Files: src/components/world/realCity.ts (engine: 3d-tiles-renderer 0.5.3, our towers, lots flattened, street level read from the tiles), RealCity.tsx (controls, cards, Google credits), arch/placeProfiles.ts (tower placement, now shared with the Mapbox map), public/draco (decoder).
- One billed root request per opening (about 3 hours of tiles); none until the view is opened. Covers 1.5 km around Brickell/Downtown. Completed projects are left to the photographs.
- Tested with a fictional city served in place of Google's responses: 1 request per opening, 0 before, refusal shows a message and a link back.
- WHEN THE KEY IS IN: check against the real tiles that towers sit at street level, old buildings are cleared, orientation is right, phone memory and speed are fine, and the Google name and credits are readable. Then report to Tal before widening the area.
- Next free step: windows and better materials on the grey existing buildings of the standard map.

## 2026-12-22 02:26 UTC round — towers, batch 2 (888 Brickell, ORA, 130 Biscayne, Cipriani, Okan)
- Uptime: Supabase up.
- Research idea: published plans now often include uncoloured "clay" model views (Foster's 130 Biscayne). Shape can be matched before colours are published; revisit colours when final renderings appear.
- Built: `arch/heroBatch2.ts`, from the architects' and developers' renderings (JDS, Arquitectonica, Florida YIMBY, Dezeen), viewed for reference only, none stored on the site. Signature features: 888's gold lattice crown and black fins; ORA's two frames with the garden gap and bowed end walls; 130 Biscayne's grid of terraces on a colonnade; Cipriani's waist and stepped crown; Okan's double arch.
- First models with a light far-off version (`lite`, HERO_LITE): 5,100–6,700 triangles against 15,000–56,000. Every new model should have one; the first seven (Faena, Waldorf, batch 1) still need it.
- Facing: 888 103 (Brickell Avenue), ORA 104 (open sides to the bay and west), 130 Biscayne 90 (seen from the water as one plane), Cipriani 178 (terraces step back on the bay side), Okan 358. 130 Biscayne's colours are our choice.
- Fixed: hand-built towers now switch to their night look when the map does; glass pictures are shared instead of redrawn.
- Tools kept in scripts/tower-bench (see its README).
- Checks: tsc, npm test 12/12, chk.js clean, viewers at 1440/390, map layer day and night.
- **Next: SEO round** (last one 23:25 UTC). Then batch 3: 1428 Brickell, 619 Brickell by Nobu, Mandarin Oriental Residences, Baccarat, Miami Beach Club.
- 02:55 UTC, Google key: Tal asked Claude to finish the setup in his signed-in Google Cloud (browser in the Claude app, condowizard.ca account). Project PreConstructionMiami created (ID preconstructionmiami-518502). Stopped at "Verify Account": phone and payment details are Tal's to enter. After that: enable Map Tiles API, make the key (API and website restricted), set root 3D tiles quota to 30 a day, put the key in Vercel (Production), redeploy, check against real tiles.
- 03:15 UTC, Google key, continued: Tal verified the account. Billing (free trial, 90 days) sits on the project "My First Project", ID strong-pursuit-518502-f7, so that one is used; the empty PreConstructionMiami project is not. Map Tiles API is on. Google's own "Maps Platform API Key" is limited to Map Tiles API and https://preconstructionmiami.net/*. The daily quota (3D Tiles root requests, 10,000) cannot be edited during the trial, when nothing can be charged; IF TAL UPGRADES, set it to 30 the same day.
- Waiting on Tal: paste the key into Vercel as NEXT_PUBLIC_GOOGLE_MAPS_KEY (Production). Claude does not type API keys into fields. Then push any commit to redeploy and check /miami-3d/realistic against the real tiles.

## 2026-12-22 03:25 UTC — Realistic view is LIVE
- Tal pasted the key into Vercel. /miami-3d/realistic and the "Realistic" button on the 3D map are on, working with Google's real tiles (no errors, 1 root request per opening).
- After seeing it live: sharper tiles (error target 12 desktop, 28 phone), sky and haze in one colour, and the camera now picks the side of a tower least hidden by its neighbours.
- Checked live: Mercedes, ORA, Faena on desktop; Cipriani at phone size. Towers stand at street level, face the right way, old lots cleared.
- Not yet tested on a real phone. Next: ask Tal how it runs on his phone, then widen to Edgewater, Downtown north and Miami Beach if he likes it.
- Trial ends about 21 March 2027: the view stops unless Tal upgrades. If he upgrades, set the daily quota to 30 the same day. Remind him in early March.

## 2026-12-22 04:55 UTC — Realistic view: coming-soon towers light up, sign-up inside the view, four districts
- Tal: "i really like this view better", make the precons stand out so people click in and sign up. Built in realCity.ts, RealCity.tsx, RealSignup.tsx.
- Planned towers rise out of the ground on opening; mint edge light, a band of light climbing them, a beam above and a pulsing ring at street level (no movement when the visitor has reduced motion on).
- Name tags with "Coming 2029" (overdue or missing dates say "Coming soon" or "Being built now"); clicking a tag opens the card. Chips "By 2026 … 2031" raise and lower towers by expected year.
- Card has photo, price and a short form to /api/leads, source `realistic_3d`. Tested with fictional data and an intercepted endpoint, success and failure; no test lead was created on the live site.
- Districts: Brickell & Downtown, Edgewater & Wynwood, South Beach, Mid & North Beach. Only the nearest seven or so towers carry full detail; phones keep light versions.
- Live check with Google's tiles, all four districts plus Faena, Villa Miami and (phone size) Waldorf: no errors; memory 254 to 361 MB desktop, 132 MB phone size. Not yet tested on a real phone.

## 2026-12-22 05:28 to 07:00 UTC round — Google city becomes the main 3D map, much faster; year wording
- Tal (05:31): make the Google tile map the main one, find every way to make it fast, keep the settings. Tal (06:22): keep THREE maps, Google first ("I wanted to keep 3 options but make the google tiles one the main"), and condo profiles must show on it. Lesson: do not remove a map without asking.
- /miami-3d now has 3D city (Google, opens first), Map, Satellite (MapSwitch.tsx; ?view=map|satellite). /preconstruction-3d and the home night map are unchanged. Listings: "3D city | Model"; neighbourhood pages: "3D city | Night map". If Google fails, the previous map shows by itself.
- Speed (measured live in the test browser, 1280x800): opening view 45 MB over 56 s before; 4 to 11 MB over 3 to 4 s with the new settings alone. What did it: loadAncestors/loadSiblings off, 30 downloads at once instead of 6, detail judged by page pixels, softer far blocks, nothing past the haze, coarse view first then sharp, no logarithmic depth buffer, tile search decoupled from drawing, city starts before our tower data, far fewer ray checks. This workspace draws in software, so "sharp" still takes about 30 s here; tiles are in by about 11 s. A real graphics card is needed for a true figure.
- The scene's origin follows the visitor, so all three counties work (West Palm Beach, Sunny Isles checked live). Towers are built only when near.
- New on it: view from any floor, search, stage, year, other construction, rail, 382 finished-building profiles on by default (name on the real roof, dot when the name does not fit).
- Cost: about $6 per 1,000 openings after the first 1,000 a month (Google price list, checked 22 Dec); one opening = one map start. Listings start it only once a visitor uses the page and reaches it; crawlers never do.
- SEO part of the round (year rollover, built the site as if it were 5 Jan 2027): fixed "Expected completion dates run from 2025/2026", stored sentences that said "expected in 2026" on finished or undated projects. Still open for January: ten older blog titles carry 2026; the "Finishing in 2026" guide; lists dated 21 Nov.
- Vercel's bot challenge blocks this workspace after repeated loads. Do not work around it: at most a few live map loads per round.
- **Next: tower batch 3** (1428 Brickell, 619 Brickell by Nobu, Mandarin Oriental Residences, Baccarat, Miami Beach Club).

## 2026-12-22 07:45 UTC — Tal: "our 3D buildings are slowing it down". Correct.
- Cause: the library's TileFlatteningPlugin redid every loaded tile each time a tower's lot was added (about 60 times) or settled. Replaced with src/components/world/lots.ts, which touches only tiles over a lot, once.
- Also: hand-built towers joined per material (Faena 83 pieces before), beams and rings instanced (425 draws → 287), materials prepared in the background, sharp stage starts at 70% of the rough one, profile names no longer wait for the end.
- Live, same test browser: settled in 31 s → about 17 s; script time spent on lot clearing and visibility checks about 10 s → under 1 s. What remains here is software drawing. Waiting for Tal's word on his own computer.
- 08:00 UTC, "why cant we get the houses?" (Vista Harbor, blurry streets, came up late). A close full-screen view needs about 790 MB of pieces; the library stopped at 430 MB. Room raised (1300 MB desktop, less on small machines, 300 MB phones), with softer detail as the fallback when full. After a jump, recognisable streets load first (target 28), then fine detail (15, was 12). `data-info` on the overlay shows memory, detail and pieces shown.
- about 08:20 UTC, Tal: 5 to 10 s on his own computer until the neighbours of a tower appear (Edge House). Now the destination loads while the camera flies (scout camera placed at the arrival view) and detail comes in steps 60 → 30 → 15, since a blurry block is only replaced once everything beneath it is in; far background softer. Live, software-drawn browser, 1000x850, Edge House: streets and buildings clear by about 9 s, last piece downloaded at 14 s, 21 MB for the jump. No like-for-like figure from before. Waiting for Tal's own time.
- Vercel challenge: one live run per 15 minutes is what it tolerates.

## 2026-12-22 08:28 UTC round — towers, batch 3 (six)
- Built `arch/heroBatch3.ts`: 1428 Brickell, 619 Brickell by Nobu, both Mandarin Oriental towers, Baccarat, Miami Beach Club, each with a light far-off version (4,000 to 8,400 triangles). References (viewed only, none stored): Arquitectonica and ACPV, Florida YIMBY (Foster renderings May 2026; Miami Beach Club approved elevations Jan 2026), KPF, Related's Baccarat book.
- WRONG PLACE, corrected in the database: both Mandarin Oriental towers stood on the mainland. The north point was 500 Brickell AVENUE; the site is 500 Brickell KEY Drive, with the residences on the lot at the island's southern tip (Miami-Dade parcels 01-4207-003-0010 and -0020, owner Swire). Old values in data/corrections/2026-12-22-mandarin-oriental.json.
- Same kind of fault found, not yet corrected: miami-design-residences (39 NE 39th St) and the-links-estates (Fisher Island): the listing point looks right but the stored lot outline is about 5 km away. Find the parcels first.
- Facing: 1428 103, 619 192, Mandarin pair 262 (from the bridge view, approximate), Baccarat 101 (tallest bay toward the river, approximate), Miami Beach Club 88.
- Bug that was live for about two hours: a tower opened directly (link or search) could stay invisible, because its model was swapped while its materials were still being prepared. Fixed, with a time limit as a second guard.
- Phones: shorter card, and the picture moves up so the chosen tower stays visible above it.
- Research idea: published plan sets (Sunny Isles posts approved site plans as PDF) give exact elevations; use them for the next Sunny Isles and Bal Harbour towers.
- **Next: SEO round** (last one 05:28 UTC). Then batch 4: next five by height without a hand-built model; also the two misplaced lots.

## 2026-12-22 11:30 UTC round — SEO: is every listing where we say it is?
- Prompted by the Mandarin Oriental mistake: checked all 175 listings against the US Census geocoder and county parcels. Details and counts in GEO-AUDIT-REPORT.md; old values and sources in data/corrections/2026-12-22-locations.json.
- Moved on the map: Cassia (1.8 km), THE WELL (0.4 km; it is 1177 Kane Concourse, not 1160), Natiivo (0.3 km), Arte (0.2 km). Lots corrected: Fouquet's (Miami Design Residences), The Links Estates, Alana.
- Areas corrected: Faena and Vista Harbor → Downtown Miami (both on the Miami River), Jean-Georges → Design District. Atelier stays under Brickell, the nearest area we have, but its text now says Coral Way.
- Guides corrected: Miami Beach (14 projects now), Downtown (19), and three lists.
- Not confirmed by an address record, position looks right: Icon Beach, W Pompano, Seven Park, Shoma Bay, The Standard Midtown.
- Research: three.js forum reports WebGPURenderer slower than WebGL on scenes with many meshes (r182, r183); stay on WebGL for the city map.
- **Next: tower batch 4** (next five by height without a hand-built model). SEO again after that: gallery photo sizes, or January's blog titles.
- After a correction made directly in the database, pages kept old data for up to 6 hours and mixed old and new. Now: change DATA_VERSION in src/lib/supabase.ts in the same push (once per round at most; the build re-reads everything).

## 2026-12-22 13:00 UTC — daily news check
- Published: Waldorf Astoria tops out at 1,049 ft; Macerich venture buys Westland Mall in Hialeah ($125M).
- Written and held for its photo only: RFR's $77.5M loan for 146 Biscayne (data/news-held.json). Wikimedia refused the skyline photo four times today. Next round: fetch https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Miami_Skyline_2020.jpg/1920px-Miami_Skyline_2020.jpg once, save as public/news/miami-skyline-2020(.webp, -800.webp), move the story into src/content/development-news.json, publish. A better Westland photo is 1920px-JC_Penney_Westland_Mall_Hialeah_2023.jpg (Commons, thumb/7/71). Use 1920px thumbnails, not originals; the originals answer "retry after 600 s".
- Waldorf listing updated from four reports: 1,049 ft (was 1,036), 387 homes (was 360), from $3M (was $1M). Four guides updated to match. Old values in data/corrections/2026-12-22-waldorf-astoria.json.
- 130 Biscayne listing: added the December 2026 figures in its text (75 storeys, about 350 homes, now called 146 Biscayne); its map model and fields still follow the December 2025 filing (87 storeys, 955 ft). Change them when a new filing is public.
- Skipped: Fortune's $50M loan for ORA (3 December, older than the window; ORA adds One United as partner, first quarter 2027 start), Cortland's Kendall sale ($134.5M).
- Firecrawl: 5 credits (daily limit reached).

## 2026-12-22 14:30 UTC round — towers, batch 4 (five)
- Built `arch/heroBatch4.ts`: Bentley Residences Sunny Isles (triangle-cut glass shields round a dark drum), The St. Regis Residences Sunny Isles (both leaf-shaped towers with the open hoops), E11EVEN Residences Beyond, JEM, Anantara. 51,000 to 87,000 triangles close up (E11EVEN 6,500), light versions 1,600 to 10,000. References viewed only, none stored on the site: Florida YIMBY (Bentley Feb 2023, JEM Oct 2023, Anantara Apr 2026), Arquitectonica (St. Regis), our own E11EVEN main image.
- Facing: Bentley 178, St. Regis 89, E11EVEN 358, Anantara 271 (each from a published view, approximate); JEM 88, front side not confirmed.
- St. Regis has no published height in our data; the model uses 205 m to the roof and 228 m to the top of the hoops, an estimate. Its listing still counts one tower's 62 floors.
- 23 towers now hand-built. Skyline pictures redrawn for the five.
- Research idea: sunlight. Redfin added Shadowmap's sunlight tool; we can work out sun hours and shadows per tower, side and floor from our own map at no cost (sun position is a formula). Candidate: a "Sun" slider on the city map and a line on listings such as "morning sun on the ocean side".
- 146 Biscayne story still held: Wikimedia keeps answering 429 to this workspace. Try again tomorrow morning.
- **Next: SEO round** (gallery photo sizes on phones, or January's blog titles). Then batch 5: EDITION Edgewater, Legacy Worldcenter, LILLI, Edge House, Jean-Georges Tropic.

## 2026-12-22 16:15 UTC — Tal: "I cant double click the map to move me left/right"
- 3D city map: double-click (double-tap on phones) flies to the spot clicked, same direction of view, a little closer from far off. A double-click whose first click chose one of our towers keeps the tower. A short how-to shows until the map is first used, and stays under Filters.
- Left-drag still turns the view and right-drag slides it. The Map and Satellite views may do the reverse; swapping is Tal's call.

## 2026-12-22 17:31 UTC round — SEO: gallery photos on phones; Tal's listing-map fix
- Tal, 12:37: "clicking on other listings wont work" on a listing's 3D map. Clicking another tower there now shows its name, stage, price, "Open this listing" and "Back to ..."; the floor tools and "Open the full map" follow the tower chosen.
- Small gallery copies: scripts/gallery-small.py (run it with the new photos' names whenever gallery photos are added; without a copy the original is used). Measurements in GEO-AUDIT-REPORT.md.
- Research idea: AVIF copies would save a little more than WebP on photos; low priority now that sizes are right. Shared script weight is the next speed target.
- Tower count for Tal: 23 of 150 unfinished projects hand-built. About 28 of the 50 tallest (100 m and up) still to do, then mid-rises; 41 are under 35 m.
- **Next: tower batch 5**: EDITION Edgewater, Legacy Worldcenter, LILLI, Edge House, Jean-Georges Tropic. Then batch 6, then SEO.

## 2026-12-22 19:02 UTC — Tal: a profile picture for finished buildings; photos of every building with amenities?
- 3D city map: clicking a finished building (or choosing it in search) now flies in close, so the real building fills the picture beside its card.
- Photos today: 23 of 8,660 finished buildings, all Wikimedia Commons.
- Offered to Tal, waiting for his choice: (1) Google's own services, shown live with credit, never stored: Street View Static for a front photo (10,000 free a month, then $7 per 1,000) and Place Photos for lobby, pool and so on where people have posted them (1,000 free a month, then $7 per 1,000). He would switch on the two services for the existing key. Place content must not be saved. (2) IDX listing photos once the feed is live. (3) Written permission from buildings and developers.
- Free photos no longer need the storage token: small copies can ship with the site in public/ (as the gallery copies do). Wikimedia still answers 429 here.

## 2026-12-22 19:30 UTC — photos of finished buildings (Tal: "ok lets do that")
- Built: Street View picture on the 3D city map's card and on 8,600 building pages without a photo of ours, plus "See photos of the building" (4 posted photos from Google Places, on a click). docs/BUILDING-PHOTOS.md has the rules, prices and daily limits.
- Waiting on Tal: switch on Street View Static API and Places API (New), allow both on the map key, set daily limits 322 and 32. Until then nothing shows and nothing is charged. When he says it is done: check three buildings live, and that the pictures face the building (pitch and field of view may need tuning).

## 2026-12-22, 20:32 UTC round: tower batch 5
- Five more hand-built towers (`heroBatch5.ts`), each with a light version of 3,500 to 5,700 triangles: EDITION Residences Edgewater, Legacy at Miami Worldcenter, LILLI, Edge House and Jean-Georges Miami Tropic. 28 of 150 unfinished projects are now hand-built. Skyline pictures redrawn for the five.
- Facing: EDITION from its site plan; Miami Tropic and Edge House from published views with the bay behind; LILLI from its waterfront lot. Legacy is the least certain (aerial view plus filed outline): recheck if a site plan turns up. The cut in the back of Legacy's base is a guess at an L-shaped outline.
- Checks: tsc clean, npm test 0 fail, page check no errors, 834 pages 0 errors, five towers opened on the fictional test city (not yet on the live map: Vercel's bot check stops our test browser).
- Next: tower batch 6 by height, then the SEO round.

## 2026-12-22, 23:33 UTC round: tower batch 6, and the opening camera on the 3D city map
- Five more hand-built towers (`heroBatch6.ts`), each with a light version of 1,800 to 7,900 triangles: St. Regis Residences Brickell, LOFTY Brickell, Andare, Viceroy Fort Lauderdale (both towers), The Standard Brickell. **33 of 150 unfinished projects hand-built.** Finished towers (E11EVEN Hotel, Una, Five Park, Viceroy Brickell) skipped: Google's photographs may already show them.
- References viewed only, none stored on the site: our own listing images, Florida YIMBY (LOFTY Nov 2021 and Mar 2022, The Standard Nov 2024), The Standard's own key plan.
- LOFTY: the county filing shows two towers on the lot; every published rendering shows one, by the river, with the low base behind it to 7th Street. Built as one.
- Not confirmed: which way Viceroy Fort Lauderdale and Andare face.
- **Map fault fixed:** opening a tower could put the camera inside a planned neighbour that had not been put up yet (The Standard opened inside Faena). The camera now counts every planned tower nearby, also on arrival. Checked on six towers in crowded areas.
- Found, for the SEO round: four finished projects still say "Completion is expected in ..." in their description: viceroy-brickell-residences, oasis-hallandale, e11even-hotel-and-residences, the-well-bay-harbor-islands. Find a source for each finish date, correct, and change DATA_VERSION.
- Research idea: sun by floor. Singapore's UrbanLaunches and others show direct sun for a single home; our floor view already knows the floor, height and compass direction, so a time-of-day slider there would answer "do I get morning or evening sun" from pure geometry, at no data cost.
- **Next: SEO round** (the four texts above, then January titles or script weight). Then tower batch 7: Ombelle (two towers), 501 First, Natiivo Fort Lauderdale, 38 West Eleventh, HUB or Hyde (skip finished ones).

## 2026-12-23, 02:34 UTC round: SEO, move-in ready page
- **Correction to the last entry:** the four finished projects do not show "Completion is expected in ..." to visitors. `currentCompletion` already rewrites that sentence on the page ("It was completed in 2026"). Only the stored text is old; no database change needed.
- Built /new-condos/move-in-ready (see GEO-AUDIT-REPORT.md). Buildings finished before 2022 (Arte, Hyde) are left out.
- Photos missing for Flow House, Domus Brickell Park and Villa Valencia.
- Measured scripts per page; nothing to cut.
- Research idea: Haute Living and Condo Blackbook both refresh a yearly "finishing this year" piece every January; ours can be the 2027 completion page, which updates itself.
- **Next:** tower batch 7: Ombelle (two towers), Natiivo Fort Lauderdale, 38 West Eleventh, HUB, 130 Biscayne neighbours by height (skip finished ones). Then the sun-by-floor idea or batch 8.

## 2026-12-23, 05:35 UTC round: tower batch 7, wrong gallery photos
- Five more hand-built projects (`heroBatch7.ts`), each with a light version: Ombelle (both towers), Natiivo Fort Lauderdale, HUB Miami, One Twenty Brickell Signature, Palm Tree Residences. **38 of 150 unfinished projects hand-built.** Which side is the front is not confirmed for any of the five. 38 West Eleventh skipped: PMG publishes no clear full view of it.
- **Gallery photos corrected** (data/corrections/2026-12-23-wrong-gallery-photos.json has the lists as they were): 38 West Eleventh showed the Sage Intracoastal tower, Sage showed three rooms of Bangkok hotels, Shorecrest showed its architect's portrait and a beach photo. Sage now has its own tower photo. Found by comparing every gallery photo's original file name with all other project names (148 galleries).
- DATA_VERSION moved on so the pages refresh.
- Seen: HUB Miami's main picture is a view of the bay, not the building; g-3 shows its base. Location check wanted: One Twenty Signature versus the first One Twenty tower (the published view suggests the rail line is on the other side).
- Research idea: UrbanLaunches-style sun by floor still the best candidate (see 22 Dec 23:33).
- **Next:** SEO round or the sun-by-floor idea, then tower batch 8: Cove, Icon Beach, HQ, Domus Brickell Center, One Twenty Brickell (Hyde is finished: skip). Sage Intracoastal has a clear view for a later batch.

## 2026-12-23, 06:06 UTC: Tal, "I dont see every building labeled" (finished buildings on the 3D city map)
- State: 8,663 profiles, 8,030 with a map position (633 without: bad or range addresses in the state register). Brickell and Downtown core: about 158. Floors and year for only 54; 23 photos; IDX tables still empty.
- Why names were missing: at most 14 extra names and 40 dots at a time; nothing beyond 2.6 km from the camera; a street address often falls on the pavement, so the name sat at street level behind the building and was counted as hidden.
- Changed (`realCity.ts`): names go to the building's own roof (looks up to 40 m round the address); up to 46 names and 160 dots on a large screen; buildings of 75+ homes or 12+ floors show from 4.2 km and come first, small ones from 1.5 km; pointing at a dot shows its name.
- Added from public sources (Wikipedia, OpenStreetMap): One Miami West, Two Tequesta Point, Paramount Miami Worldcenter (floors left empty: sources say 55 and 60). One Miami East got its position, height, floors, year and street address.
- Offices, hotels and rental buildings have no profile by Tal's own rule (condos only), so they carry no name.
- Still open: other known condo towers missing from the register list (check the tallest-buildings list against profiles); 29 duplicate profiles.

## 2026-12-23, 08:37 UTC round: famous towers under their real names
- Many well-known towers were on the map under the legal or street name from the state register. 23 profiles renamed (web addresses unchanged; the registered name stays in the note): Aston Martin Residences, Porsche Design Tower, Residences by Armani/Casa, The Mansions at Acqualina, Faena House, Miami Beach EDITION, Fendi Château, W South Beach, Eighty Seven Park, The Elser, YotelPad, Gale Miami, both St. Regis Bal Harbour records, Five Park, Viceroy Brickell, NoMad Wynwood, The Standard Midtown, Circ, 580 72nd Street, 2655 South Bayshore Drive, Harbor Villa 1 and 2.
- Floors and year filled in only where the source gives one figure; left empty where sources disagree.
- Continuum North Tower had the South Tower's address: now 50 S Pointe Dr. Added: Continuum South Tower, Solaris at Brickell, Biscayne Beach.
- Old values and sources: data/corrections/2026-12-23-building-names.json.
- Not confirmed yet: 3401 Midtown, 1100 West, 2399 Collins, Green Diamond (shares Blue Diamond's address), Fontainebleau II and III, possible Icon Brickell duplicates.
- Research idea: let search find a building by its registered name as well as its known name.
- **Next:** tower batch 8: Cove, Icon Beach, HQ, Domus Brickell Center, One Twenty Brickell.

## 2026-12-23, 11:38 UTC round: tower batch 8
- Five more hand-built projects (`heroBatch8.ts`), each with a light version: Cove Miami, Icon Beach, HQ Residences, Domus Brickell Center, Sage Intracoastal. **43 of 150 unfinished projects hand-built.**
- Views used: Florida YIMBY's press renderings (Cove, Icon Beach), our galleries (HQ, Domus), PMG's own view (Sage). Reference only, nothing published from them. HQ keeps its county-filed tower and box sizes.
- Sage was drawn too wide before: against its listed height the published view gives about 30 m, not 40.
- Fronts: Cove and Sage face the water (views from it); HQ and Icon Beach are readings of the views; Domus has no clear front. Icon Beach: whether the broad side runs along the beach is not confirmed.
- One Twenty Brickell (first tower) skipped: only close-ups of its balconies are published.
- Seen: opening a Fort Lauderdale tower on the 3D city leaves the area menu on "Brickell & Downtown".
- Research idea: realtor.com's "FlyAround" circles a home slowly on Google's 3D tiles. Ours could have a "Fly around" button on each tower card; no extra data needed, but it loads more tiles, so check the cost first.
- **Next:** SEO round (area rotation: internal links and thin pages), with the area-menu fix. Then tower batch 9 by height.

## 2026-12-23, 13:00 UTC: daily news check
- Published 3: 49-story plan at The Wharf, Fort Lauderdale (reported today); RFR's $77.5M loan for 146 Biscayne (held since yesterday for a photo); PALMA Miami Beach's $60M loan (early December, one of our listings).
- Photos: New River (Wikimedia, CC BY 3.0); Biscayne Boulevard 2010 (Wikimedia, already on our storage); PALMA's own rendering.
- Wikimedia: thumbnails now come from thumb.wikimedia.org. After a refusal, wait about 7 minutes and ask once more; that worked. Identify requests by the website address.
- PALMA: December reports say from about $650,000; our listing says $700,000. Not changed: check the developer's site first.
- Not used: NR Investments' $130M loan (7 December); Kings Meadow Apartments, Kendall, sold for $134.5M (Bisnow, 21 December), a candidate for tomorrow.
- Firecrawl: 1 credit.
- Photo credits on news stories were grey on dark; now white (biscayne.css).

## 2026-12-23, 14:39 UTC round: internal links and thin pages
- Crawl clean (2,750 pages, no broken links). /preconstruction-3d rebuilt under the map; details in GEO-AUDIT-REPORT.md.
- Fixed on the 3D city: the area menu now follows the opened tower wherever it is. It only matched areas within 2.5 km, so Sage Intracoastal left it on "Brickell & Downtown".
- Research: Google's own 3D maps product offers camera fly-around and fly-to as built-in features. It supports the "Fly around" idea from the last round; ours would be done in our own viewer.
- **Next:** tower batch 9 by height.

## 2026-12-23, 17:40 UTC round: tower batch 9
- Five more hand-built projects (`heroBatch9.ts`), each with a light version: Mandarin Oriental West Palm Beach, House of Wellness, The Ritz-Carlton Pompano Beach (tower and marina building), Waldorf Astoria Pompano Beach, Viceroy Aventura. **48 of 150 unfinished projects hand-built.**
- Views used: our own galleries only. Fronts: Mandarin and Waldorf face the water; Ritz from its south view; House of Wellness north, read from its roof views; Viceroy Aventura not confirmed.
- Wrong pictures removed: Ritz-Carlton Pompano showed two other towers from the developer's page of past work; 600 Miami Worldcenter showed a bare logo. Backup: data/corrections/2026-12-23-gallery-other-buildings.json.
- Skipped for now (no clear full view of the tower in our gallery): Continuum Club, Four Seasons Coconut Grove, Pagani, 1250 West Avenue, One Twenty Brickell.
- Research: Redfin and a Singapore condo site show sunlight per home (Shadowmap). Our sun-by-floor idea is worth building: we already have tower heights, facings and the floor slider.
- **Next:** SEO or site-health round; check every listing gallery for pictures of other buildings or logos. Then tower batch 10: 600 Miami Worldcenter, 14 ROC, and the next with clear views.

## 2026-12-23, 20:41 UTC round: every listing gallery looked at
- 612 pictures on 150 unfinished projects checked by eye. 64 entries removed from 32 listings: pictures of other projects (Origin Residences showed a Phuket project, Bay Villas one in Dubai), blanks, a logo, stock people and boats, plain maps, near-copies. Files stay in storage. Backup and reasons: data/corrections/2026-12-23-gallery-cleanup.json.
- 72 Carlyle's main photo was completely blank; now seven renderings from the developer's site, served from public/listing-photos/72-carlyle/ (this session cannot upload to storage).
- 1428 Brickell and One Twenty Brickell: main picture is now the clean version (no title text, brighter).
- No photos now: Origin Residences, Bay Villas (plus those that had none). Ella Miami Beach still shows the developer's drawn artwork.
- The Origin Residences map model was shaped from the Phuket pictures: redo it from the right building ("Origin Residences by Artefacto", 9760 W Bay Harbor Dr).
- Idea: developer sites often list more renderings in their page code than they show first. Do the same for listings with no or one photo (Cove, Tula, Faena, Origin, Bay Villas).
- **Next:** tower batch 10: 600 Miami Worldcenter, 14 ROC, and the next with clear views.

## 23 Dec 2026, 23:42 UTC: tower batch 10, and the map opens on the front
- Hand-built models for 600 Miami Worldcenter, 14ROC, Banyan Tree Residences, Shorecrest and The Berkeley (`heroBatch10.ts`), with light versions and new skyline pictures. **53 of 150** unfinished projects now have one.
- 3D city: arriving at a hand-built tower from a link or from far away now opens about 30 degrees off its front, on the sunnier side. Before, it always opened from the south, so towers facing north showed their back. The check for neighbours in the way still applies.
- Fronts come from the renderings plus the site: 600 Worldcenter north-west corner, 14ROC balconies north, Shorecrest east (lagoon), Berkeley west (Clear Lake). Banyan Tree is set to Hibiscus St and is **not confirmed**.
- Bench note: the bench reads `/home/claude/m5/models.ts` (top folder), not the copy in the batch folder.
- **Next:** an SEO or site-health round, then batch 11 (Olara, Oasis Hallandale, Miami Design Residences, The William, South Flagler House).

## 24 Dec 2026, 02:43 UTC: SEO audit, month pages, share cards
- Audited titles, descriptions, headings, structured data, share pictures and stale wording on all 855 sitemap pages (details in GEO-AUDIT-REPORT.md).
- New: /news/december-2026 (10 stories in one table). Made by code from development-news.json; a month needs five stories (by event date). The daily news check needs no extra step.
- New: share cards for 27 listings with no photo. Rerun `python3 scripts/share-cards.py list.json` if a listing's tower model changes or a new listing has no photo.
- Corrected in the database: four sentences in two guides (data/corrections/2026-12-24-blog-completion.json).
- Research: Condo Black Book publishes a monthly "preconstruction condo updates" post and fills page one for that search; that is where the month page came from.
- Next SEO ideas: share cards for the 376 building pages (from the 3D model), addresses for the 5 buildings without one.
- **Next:** tower batch 11 (Olara, Oasis Hallandale, Miami Design Residences, The William, South Flagler House).

## 24 Dec 2026, 05:44 UTC: tower batch 11, and six positions corrected
- Hand-built models for Olara, Oasis Hallandale (west and east towers), Miami Design Residences, The William and South Flagler House (`heroBatch11.ts`), with light versions and new skyline pictures. **59 of 150**.
- Corrected in the database (backup: data/corrections/2026-12-24-tower-positions.json): Olara stood on Pine Street, the west Oasis point was across NE 10th Avenue, the east one on the shops, Miami Design Residences on 39th Street. Lot outlines replaced for four of them. `SPOT` in placeProfiles.ts pins these towers, because the 3D map otherwise uses the middle of the lot outline.
- Checking method worth repeating: OpenStreetMap streets plus an aerial photo (looked at, never published) against the published aerial rendering.
- Not confirmed: the exact spot of Miami Design Residences inside its block; where Shorecrest's tower sits on its lot (its point is the lot middle, the tower may be nearer the lagoon).
- **Next:** an SEO, site-health or profile round; worth doing: the same position check for the other West Palm Beach and Broward projects. Then batch 12.

## 24 Dec 2026, 08:45 UTC: position check, West Palm Beach to Sunny Isles
- Checked all 37 unfinished projects north of 25.95 (lot outline and tower drawn on an aerial photo with street names; tool: scripts/position-check.py). 32 were right or close enough.
- Corrected five (backup and sources: data/corrections/2026-12-24-broward-positions.json): Waldorf Astoria Pompano stood on the A1A road, Ritz-Carlton Pompano on a neighbour's building, Andare on an office tower, Gaia across Federal Highway, Sereno's point in the street.
- Not settled: The Residences at Shell Bay (our spot is the existing building at 501 Diplomat Pkwy; the rendering shows the tower beside the marina), St. Regis Bahia Mar (still a placeholder outline).
- Tal's Google question (New York project): 23,806 requests are tiles, not billed; only root requests are (Google's usage page, 10,000 a day).
- Research: nothing new worth adopting in 3d-tiles-renderer this round.
- **Next:** SEO or outreach round, then the same position check for Miami-Dade (about 110 projects), then tower batch 12.

## 24 Dec 2026, 11:46 UTC: boutique buildings page
- New: /new-condos/boutique (37 buildings with 50 homes or fewer). See GEO-AUDIT-REPORT.md.
- Supabase's management tool answered "Bad Gateway" this round while the database itself worked, so the addresses of the 5 buildings without one still wait.
- Outreach: still on hold, 12 drafts unsent.
- **Next:** position check for Miami-Dade projects (scripts/position-check.py), or tower batch 12.

## 24 Dec 2026, 13:00 UTC: daily news check
- Published: Bar Invest buys 480 Kendall apartments ($134.5M); Coastal Construction moves its headquarters to 2600 Biscayne. Passed over: 3YOURMIND's move from Michigan to Miami (Dec. 8, no address or jobs given). Firecrawl: 4 credits. The December month page picks both up by itself.

## 24 Dec 2026, 14:47 UTC: position check, Miami-Dade
- Checked all 110 unfinished projects in Miami-Dade the same way as Broward. The 3D position was wrong for three, now corrected: The Standard Brickell (stood on a finished building next door; it is the south tower of LOFTY's site), Six Fisher Island (stood on villas by the marina; now on the cleared site at Government Cut), 7200 Collins (stood on the city car park; now south of 72nd Street).
- LOFTY's filed drawing held both towers, and its model carried The Standard's base. Each listing now has its own half. `SPOT` in placeProfiles.ts also wins over filed positions now.
- 14 map pins that sat in the street moved onto their own lots. Backup and sources: data/corrections/2026-12-24-miami-dade-positions.json.
- Not exact: 7200 Collins' lot depth (worked out from the published 0.57 acres), The Links Estates (outline covers only the east tip of its site), Kempinski (model wider than its two lots).
- Position check is done for every unfinished project.
- **Next:** an SEO or site-health round, then tower batch 12.
- Same round, found on the live check: opening The Standard put the camera against a neighbouring building. The spot was picked while the city out of view was still rough, and never checked again. `sight()` / `face()` in realCity.ts now look both ways, check again on arrival (up to three moves, remembering blocked sides) and end above the roofs if every side is walled in. Moving the map yourself stops this.

## 2026-12-24 16:55 UTC — Daily map task set up
- Tal asked for a daily task on the 3D map's functions and speed, without running up Google costs. Runbook: docs/MAP-DAILY.md; daily 06:10 Toronto, first run 25 Dec.
- **All rounds:** open the live 3D city only with `scripts/live-map.js` (counts every opening; stops at 3 a day, 60 a month). The older live1/live5 scripts are retired.

## 24 Dec 2026, 17:48 UTC: page speed, llms.txt, and a listing in the wrong city
- Page speed and llms.txt audit: see GEO-AUDIT-REPORT.md.
- **Alina Residences** carried a Coral Gables address, OKO Group, 14 storeys, 192 homes and "$1M", with the photos and website of ALINA in Boca Raton. Corrected from the developer's releases: 200-220 SE Mizner Blvd, El-Ad National Properties, Garcia Stromberg, three nine-storey buildings, 303 homes, finished 2021 to January 2025. Unsourced price removed. New developer row (El-Ad). The three ALINA building profiles gained storeys, year, architect and developer. Coral Gables and Boca Raton area texts no longer name it wrongly.
- Earlier status and position checks only covered unfinished projects. Looked over the addresses and developers of all 25 finished listings: no other mismatch seen by eye, but only Alina, 501 First and E11EVEN were compared with outside sources this round.
- Finished projects without a price now say "Resale prices vary", not "Not yet published".
- Research: Condo Black Book now posts monthly Miami-Dade updates for both November and December 2026; our month page covers the same search.
- **Next:** tower batch 12. Then check the other 22 finished listings against sources (units, storeys, year, developer).

## 24 Dec 2026, 20:49 UTC: tower batch 12, and Smart Brickell corrected
- Five more hand-built projects (`heroBatch12.ts`), each with a light version of 2,100 to 9,600 triangles: Rivage Bal Harbour, The Ritz-Carlton Residences West Palm Beach, Mr. C Residences West Palm Beach, Edgeworth (both towers), Smart Brickell Luxe. **64 of 150 unfinished projects hand-built.**
- Fronts: Rivage's long south side (ocean end east), Ritz-Carlton the lagoon, Mr. C west (overhang north), Luxe SW 9th Street; all read from water, coast or street in the renderings. Edgeworth: which tower stands where on its lot is not published; ours are side by side, north and south, facing the lagoon. Mr. C's base and the backs of all five are simplified.
- **Smart Brickell III was wrong:** the listing had Smart Brickell Luxe's pictures with another building's address, storeys and homes, and stood on the finished first tower. Now "Smart Brickell Luxe (Tower III)", 267 SW 9th St, 23 storeys, 131 units, under construction, due March 2028; unsourced $400K price removed. Smart Brickell II moved from the empty lot across the street to its place in the row. Two blog lists and two "nearest projects" lines corrected. See data/corrections/2026-12-24-smart-brickell.json. Open: is II finished? Sources disagree.
- Lesson: aerial checks catch wrong lots but not a listing that mixes two buildings; compare main image, address and storeys together.
- Skipped, no clear full view: Midtown Park by Proper (its own tower is only seen from far above), ELLE, ONE W12.
- **Next:** SEO, site-health or profile round: check the other 22 finished listings against sources. Then batch 13 (W Pompano, Shoma Bay, Kempinski review, St. Regis Bahia Mar, Season One, Tula, Shell Bay).
- **Not confirmed live on Google's city:** Vercel's bot check refused the test browser (403 on the script files), so batch 12 was checked on the bench, the test city and the live listing pages only. Check Smart Brickell Luxe and Rivage with live-map.js in a later round. live-map.js now says so at once when refused; that opening still counts in our tally though Google was not contacted.

## 24 Dec 2026, 23:50 UTC: all 25 finished listings checked against sources
- Each compared with a completion article, developer page or the CTBUH database, its own main photo, and the aerial. No third mixed-up building found: 501 First, 2200 Brickell, Arbor, Aria Reserve North, District 225, E11EVEN, Five Park, NoMad, Oasis, Onda, The Standard Midtown, THE WELL, Una, Viceroy Brickell and Villa Valencia matched as they were. Five Park's 268 homes was not in the source read and stays unconfirmed.
- Corrected: Alana 7 storeys, not 8; Four Seasons Fort Lauderdale 82 residences, not 90; Hyde Resort finished 2017, not 2016; The Crosby is at 601 N Miami Ave, not 640; Flow House is at 697 N Miami Ave (698 NE 1st Ave is its rental sister, Flow Miami). Architects added for Hyde, Flow House and Arte.
- Pins moved: Vita was on the Grove Isle bridge, Casa Bella on the lot next door, Crosby across the avenue, Flow House between two towers, Four Seasons, Hyde and Domus Brickell Park in the road.
- Six finished listings still talked about expected completion; reworded. Backup and sources: data/corrections/2026-12-24-finished-listings.json.
- Noted, not changed: the blog post on Fort Lauderdale names Four Seasons (finished 2022) among top pre-construction projects.
- Research idea: Vita's CoStar entry says 5 Grove Isle Dr, Florida YIMBY says 4; a county-records address check across all 175 projects would settle such cases in one pass.
- **Next:** tower batch 13 (W Pompano, Shoma Bay, St. Regis Bahia Mar, Season One, Tula, Shell Bay; whichever have clear views).

## 25 Dec 2026, 02:51 UTC: database outage; safety net written
- **Outage:** the database stopped answering between 01:40 and 01:50 UTC (first few errors just before 01:00), answered briefly at 02:01, then stopped again. Requests that hour were low (538), but the day had five peaks of 3,000 to 4,600 an hour, each from a data correction: the site's build and the local test build each re-read everything.
- **Safety net** (`src/lib/dataFetch.ts`): a read that fails or takes over 12 s is asked again under the previous data version, whose answers are still saved. Before, a data correction left pages with no saved answers, so they hung (Casa Bella). Lists read in parts now fail as a whole instead of being saved half-read. Proven in a small Next.js app against a fake database: page seen before = old copy in 3 s, then instant; old code = error.
- **From now on:** never edit DATA_VERSION by hand or with sed. Run `node scripts/bump-data-version.mjs`, at most once a round, for all of a round's corrections together. Local builds keep `.next/cache`; never delete it.
- **Map data lock** (Tal, 24 Dec): the five map data files answer only to our own site; fields the maps never use are no longer sent.
- Tower batch 13 not started: no builds while the database is down.
- **Next:** if this is not live yet, test and ship it first; then batch 13.
- **Shipped 25 Dec, about 04:55 UTC.** The database came back by itself around 04:20 (no restart; about 2.5 hours down). Checks before pushing: another site's page is refused, ours reads all five files, 866 pages without errors, six towers in the test city, page weights unchanged. No enquiry was logged as unsaved during the outage and none is in the leads table for the evening.

## 25 Dec 2026, Tal's request: the 3D map inside zekal.ai
- New page `/embed/miami-3d`: the whole map (all three views, search, listing cards, lead form) without our menu, footer or chat. Not indexed.
- It opens behind a cover, so a page view on the other site makes no paid Google request; one click makes one.
- Links open in a new tab. Leads arrive with the source `city_map_embed`.
- Only zekal.ai, www.zekal.ai and localhost may frame it (`FRAME_SITES` in next.config.js). Every other page of ours still refuses framing.
- Tested with stand-in pages on a free fictional city: Zekal shows it on desktop and phone, a stranger's site is refused.
- Zekal's side (its own security rule must allow our address) was handed to Tal as a prompt; no Zekal code touched.

## 25 Dec 2026, round at 05:53 UTC
- Time went to Tal's request: a full plan for a Toronto version of the 3D map on condowizard.ca (project doc `claude/CondoWizard 3D map plan`). No Miami code changed.
- Site health: home, a listing and the embed page all answered 200 in about 0.2 s.
- Research idea for Miami, from the same work: any building could be clickable, by looking up the clicked position in the county's building outlines. The card would open without drawing thousands of labels.
- Next: tower batch 13 (W Pompano, Shoma Bay, St. Regis Bahia Mar, Season One, Tula, Shell Bay; those with a clear view), and check Smart Brickell Luxe and Rivage on the live map through live-map.js.

## 25 Dec 2026, round at 08:54 UTC: tower batch 13, true colours on the city map
- Five more hand-built projects (`heroBatch13.ts`), each with a light version of 1,800 to 6,900 triangles: W Pompano Beach, Shoma Bay, Tula, The Residences at Shell Bay, St. Regis Bahia Mar (both towers). **69 of 150 unfinished projects hand-built.**
- Fronts: W Pompano south (road west, ocean east); Shoma Bay 16 degrees to the causeway, with its garage turned 29 degrees to follow the bend; Tula the bay (west), pool deck south; Shell Bay north to the clubhouse; Bahia Mar south to the marina.
- Not published, so approximate: which spots the two St. Regis residential towers take among the three towers in the renderings, and the exact angle of Shell Bay. Backs are simplified.
- **Two wrong positions corrected** (missed in the 24 Dec Broward check): Shell Bay stood on a finished tower about 350 m south-east of its real site, the cleared pad beside the clubhouse; St. Regis stood on the dock edge. Pins, outlines and the distances in five descriptions updated. Backup and sources: data/corrections/2026-12-25-shell-bay-bahia-mar.json.
- **Highlight colour fixed:** the city map added a flat mint tint to every planned tower, which turned bronze and dark glass green. The mint edge light and climbing band stay, but follow the brightness of the surface (`glow` in realCity.ts). Applies to all planned towers.
- Skipped, no clear full view: Season One (only its base is shown).
- Idea: Florida YIMBY reports topping-outs (Shell Bay, March 2026); a dated "topped out" milestone on listing pages would show real progress. Needs a source per project.
- Live check (1 opening): Shell Bay stands beside its clubhouse with the courts in front, as in the developer's aerial. The live map opened normally for the test browser this time.
- **Next:** SEO or content round. Then batch 14: Kempinski review and the next tallest without a hand-built model.

## 25 Dec 2026, daily 3D map work: the city rests when nobody touches it
- Before, an untouched map redrew the whole city up to 30 times a second for as long as the page stayed open. Now, after 20 s (4 s with reduced motion), it lets the climbing light finish and then draws one picture every 2 s until something wakes it.
- Same test, 30 s left alone, free fictional city, software drawing: desktop 30,846 draw calls to 4,770, main thread 29.5 s to 6.5 s; phone 36,645 to 1,575, 25.8 s to 1.5 s; reduced motion 31,900 to 4,329, 29.4 s to 4.9 s. Real devices will differ.
- Frames in the 4 s after a drag unchanged (27, 85, 23 against 26, 86, 30). Search, floor view and switching maps wake it without any pointer movement. One billed request per visit, as before.
- No live opening used. Openings by us: 1 today, 2 this month.
- **Next daily item (function):** "Fly around" button on a tower card.

## 25 Dec 2026, round at 11:55 UTC: list guides now follow the listings
- 15 buyer guides were lists frozen on 21 November (THE WELL still "under construction", old counts). They are now written from the live listings (`src/lib/live-guides.ts`, `src/lib/guide-projects.ts`): title, summary, facts, table, questions, date. The stored posts are untouched and are the fallback if listings cannot be read. Also used by the blog index, guide links, llms.txt and the sitemap dates.
- "Completing in 2026" is now "New Miami Condos in 2026: What Finished and What Is Left", so it stays true after New Year. Branded projects are a hand-kept list in live-guides.ts: **add new branded projects there**.
- Listing corrections with sources (data/corrections/2026-12-25-bay-harbor.json): La Baia Bay Harbor finished and sold out; La Mare 8 storeys, not 7; 9900 West $3.2M to $5.1M (December 2025), not from $1.2M.
- Found by the way: four data-fetch tests were being cancelled, not run, and "# fail 0" hid it. Fixed; **from now on check "# cancelled 0" too**. 21 tests pass.
- Not confirmed finished, so left alone: 600 Miami Worldcenter, Sixth & Rio, Ritz-Carlton Pompano, Origin, The Avenue, Village at Coral Gables, Indian Creek. Check again in January.
- Research idea: ten older posts still say 2026 in their search titles; go through them in January.
- **Next:** tower batch 14: Kempinski review and the next tallest without a hand-built model.

## 25 Dec 2026, daily news check
- Published: Sunset Place $178M incentive deal; ONE W12 topped out; Nora District $190M loan. Firecrawl: 2 credits. Wikimedia refused one photo twice (429), so the Nora story uses the Nora House rendering from our listing, captioned as such.
- Held for the next days: Baccarat Residences topped out (Florida YIMBY, 20 Dec, gives 848 ft; our listing says about 835 ft), Continua's $16M Little Havana site, Related's $220M Galt East and West.
- To check: ONE W12's storeys. Our listing says 25; Condo Black Book gives 22 and 23.

## 25 Dec 2026, round at 14:57 UTC: tower batch 14
- Five more hand-built projects (`heroBatch14.ts`), light versions of 3,200 to 5,800 triangles: Pagani, Riva Residenze, Four Seasons Coconut Grove, Ocean Terrace (both buildings), Kempinski (both towers and the planted bridge). **74 of 149 unfinished projects hand-built.**
- Fronts: Pagani west to the bay (its key plan); Riva north to the water; Four Seasons south-east to Bayshore Drive; Ocean Terrace east; Kempinski west to Biscayne Boulevard.
- **Positions corrected:** Ocean Terrace stood on the old hotel at the north end of its block, which stays; the tower is about 75 m south, beside 74th Street. Kempinski's outline covered one of its two lots. Ocean Terrace also gets its published height, 235 ft (Urbanize Miami). Backup and sources: data/corrections/2026-12-25-ocean-terrace-kempinski.json. Outlines traced from an aerial photo; the county lot service refused the connection.
- Not published, so approximate: Pagani, Riva and Kempinski heights; Kempinski's upper shape (only partial views exist); most backs.
- Skipped, no full view found: 38 West Eleventh, One Twenty Brickell, Continuum, Midtown Park, ELLE, Season One.
- Checks: 869 pages, 0 errors; city map on desktop and phone, one billed request per visit.
- Live check (1 opening): Ocean Terrace stands beside the existing tower across 74th Street, with the old hotels to its right, as in the developer's aerial.
- Research idea: UrbanLaunches (Singapore) sells sun analysis per unit. Our map already has the floor view; adding "hours of direct sun, June and December" for a chosen floor and side needs no new data.
- **Next:** SEO, site-health or content round. Then batch 15 (Riva-size and below: Shore Club, Aman, Raleigh, The Perigon, NoBe PARC, Avenia, 72 Carlyle; those with clear views).

## 25 Dec 2026, round at 17:58 UTC: wrong facts in the older guides
- Started as "take 2026 out of old titles"; found wrong law, tax and fee facts in the March guides. Seven guides corrected with sources; details in GEO-AUDIT-REPORT.md, backup and sources in data/corrections/2026-12-25-older-guides.json. Twelve search titles changed.
- Article lists had lost their bullets and numbers since the redesign, and a second link in a sentence was pushed out of line. Fixed in biscayne.css.
- **Needs Tal:** three investment guides state unsourced returns and rents ("expect 10-20% appreciation", "200% return on invested capital"). Suggest rewriting them from sourced figures. Not touched.
- Recheck yearly each December: FHFA limit, estate-tax exemption, EB-5 (next change 2032). Recheck when it is decided: the FinCEN appeal (Fifth Circuit).
- Research idea: a closing-cost calculator (price, county, loan) from the state's own rates: deed tax, title scale, mortgage tax, recording. Every number is now sourced, and buyers search for it.
- **Next:** tower batch 15 (Shore Club, Aman, Raleigh, The Perigon, NoBe PARC, Avenia, 72 Carlyle; those with clear views). Then the closing-cost calculator.

## 25 Dec 2026, on Tal's OK: three investment guides rewritten
- "Is Miami a good investment", "rental income" and "pre-construction vs resale" now use only published figures, each linked; our own assumptions are labelled. No promised returns. Originals in data/corrections/2026-12-25-investment-guides.json.
- Figures to refresh each quarter: MIAMI REALTORS® median and supply, Zumper rents, Freddie Mac rate, Manhattan Miami price per square foot. Millage each autumn.
- TSW: the map may go in the search app, but TSW work happens in its own chat. Nothing is scheduled from here. Tal has a prompt for Toronto condo profiles.

## 25 Dec 2026, round at 20:59 UTC: tower batch 15
- Five more hand-built projects (`heroBatch15.ts`), all on the Miami Beach sand: Shore Club, Raleigh, The Perigon, Aman, Ritz-Carlton South Beach. **79 of 149 unfinished projects hand-built.**
- **Positions corrected on the map (SPOT):** Raleigh stood on the old hotel's pool, which stays; its tower goes on the open lot to the south (in the beach view the old hotel is to its right). Aman moved 14 m east, clear of the old Versailles; The Perigon 24 m west, over its foundation pit. Read from an aerial photo and the renderings, so approximate.
- **Shore Club facts:** 20 storeys (was 18), topped out December 2026, expected 2028 (was 2027). Sources and backup: data/corrections/2026-12-25-shore-club.json. A 175 ft height appears on one site only and does not fit 20 storeys, so not used.
- Approximate: all five heights, most backs, the angle of The Perigon's seven towers (OMA says only that they are rotated).
- Ritz-Carlton South Beach: a 2023 proposal gave 17 storeys and 200 ft; our 15 is the later approval. Left alone.
- Possible news story: Shore Club topped out (1 Dec), photo from our listing.
- Research idea: "what will be built in front of me". For a chosen tower and floor, list the unfinished towers inside its view cone. We already have positions, heights and the floor view; no new data.
- **Next:** closing-cost calculator. Then batch 16: Ritz-Carlton Fort Lauderdale Beach, The Delmore, The Rider, Surf House, 7200 Collins (clear views in our own galleries).
- Live position check not done: Vercel's bot check refused the test browser. Retry next round (Raleigh first).

## 26 Dec 2026, round at 00:00 UTC: closing-cost calculator
- New page /closing-cost-calculator: price, county, mortgage, new or resale, developer's fee, association fee, own quotes. Rates from state law, the title-insurance rule and the Miami-Dade clerk; all in `src/lib/closing-costs.ts` with tests. Nothing typed is sent or stored.
- We do not guess lawyer, lender or developer fees: those boxes start empty, with a note that many Miami developers charge a closing fee (Condo Black Book: 1.7% to 2%).
- Each listing with a starting price opens it filled in. Linked from the footer, guides, sitemap and llms.txt.
- The closing-costs guide never mentioned the percentage fee; added with its source. Backup in data/corrections/2026-12-26-closing-costs-guide.json.
- Recheck each January and July (when Florida laws change): deed and mortgage tax, title bands, recording fees.
- Research: Manhattan Miami and Hauseit have calculators; neither opens from a listing with its price. Next idea: monthly cost on a listing (property tax by city, association fee, loan).
- **Next:** tower batch 16: Ritz-Carlton Fort Lauderdale Beach, The Delmore, The Rider, Surf House, 7200 Collins. Raleigh checked on the live map: clear of the old hotels, balconies toward the ocean.

## 26 Dec 2026, round at 03:01 UTC: tower batch 16
- Five more hand-built projects (`heroBatch16.ts`): Ritz-Carlton Fort Lauderdale Beach (two towers on one base), The Delmore, The Rider, Surf House, 7200 Collins. **84 of 149 unfinished projects hand-built.**
- **Positions corrected (SPOT)** from aerial photos: Ritz-Carlton Fort Lauderdale now fills its whole lot (it was one block on the middle third), The Rider 13 m south to include its rear wing, The Delmore and 7200 Collins a few metres.
- **7200 Collins is under construction** (ground broken 11 March 2026, foundations in September); the listing said pre-construction. Sources and backup: data/corrections/2026-12-26-7200-collins.json.
- Approximate: all heights except The Delmore's roof pool (125 ft, Architectural Record). 7200 Collins: only its ocean corner is published. Its eighth-floor pool deck means part of the building is lower, but no public picture shows which part, so the model is one height. Recheck when a full view appears.
- Research idea: three.js is at r186, we are at 0.169. Nothing in it that visitors would notice for our map, so no upgrade for now.
- **Next:** SEO/content: monthly cost on a listing (property tax by city, association fee, loan), or "what will be built in front of me". Then batch 17: Bungalow East, CORA, Rosewood Hillsboro Beach, NoBe PARC, 72 Carlyle.

## 26 Dec 2026, round at 06:02 UTC: monthly cost and property tax
- New page /monthly-cost-calculator: price, city, how the condo is used, association fee, insurance, mortgage. 2026 adopted property tax rates for 20 cities from the three county property appraisers, in `src/lib/property-tax.ts` with tests. Fee, insurance and interest rate start empty; we do not guess them.
- Homestead rules include **Amendment 3, passed 3 November 2026** (up to $150,000 exempt from non-school taxes in 2027, $250,000 in 2028; new residents wait).
- Each unsold listing with a price and a known city now shows its yearly property tax and opens the calculator filled in. The city comes from the address, so Hillsboro Beach and Delray Beach listings do not use Pompano's or Boca's rate.
- Two guides had wrong tax figures: Fort Lauderdale's rate, and the $1.5M Brickell example ($24,000 a year; the 2026 rate gives about $30,000). Corrected; backup in data/corrections/2026-12-26-property-tax-guides.json.
- **Recheck:** each October, new rates in property-tax.ts; January 2028, homestead amount $250,000.
- Research: Miami-Dade's own estimator covers one county and competitors use one flat rate; a table across three counties looks uncommon. Next idea: "property tax by city" line on the area pages.
- **Next:** batch 17: Bungalow East, CORA, NoBe PARC, 72 Carlyle, Rosewood Hillsboro Beach. After that "what will be built in front of me".

## 26 Dec 2026, Tal: "still a little slow to render the surroundings perfectly"
- **Cause 1:** each rough pass had to be 65% in before the next, sharper one began. Now 30%.
- **Cause 2:** pieces were fetched nearest the camera first, so street-level foreground sharpened before the tower being looked at. Now nearest the spot looked at, and that spot stays one step sharper while the rest fills in (`aim`, `order`, LEAD in realCity.ts).
- **Cause 3:** after a move, a slow machine drew every frame while loading. It now spends most of those turns fetching, as it already did on opening.
- Fictional city, three runs, drawing off, 80 ms delay, 15 Mbit: sharp within 250 m on opening 3.3 s → 1.8 s; after a 760 m move 1.1 s → 0.1 s, whole view 1.4 s → 0.9 s. Whole view on opening about the same (3.6 to 3.9 s): that part is download size.
- On a slow line (160 ms, 5 Mbit; same rule in the trial build): opening spot 5.2 → 2.2 s, but the whole view 6.0 → 6.5 s.
- Same number of billed Google requests: one per opening.
- New test, never touches Google: `scripts/city-speed` (server.js, run.js). An earlier version of it let a few requests with a dummy key reach Google; they were refused, so not billed.
- Tried, not used: skipping the middle step, sharpening the spot two steps ahead, a shorter reset on small moves. No clear gain.
- Not measurable here: more decoding helpers on computers with many cores (library default 4).

## 26 Dec 2026, Tal: one 3D map ("yes perfect, go ahead"), and close-ups still about 6 s to sharpen
- **"New towers only"** button on the Google map: the city turns pale and grey, finished buildings lose their names, and each new tower's beam, ring and label take its stage colour (planned, being built, nearly finished).
- **/preconstruction-3d opens on the Google map in that view.** Address, area table and questions kept, wording updated. The old dark map is the "Night" button (?view=night). Switching back does not start a second paid load.
- **Menu:** one link, "3D Map" (/miami-3d). The Precon page is linked from the footer, map page, tallest towers and completion-year pages. Homepage and area pages keep the night map.
- **Google cost:** opening /preconstruction-3d is now one paid opening too. Watch the count.
- **Close-ups:** his screenshot showed the clicked tower sharpening last. While flying, streets on the way are now fetched roughly, and on landing the wider look outside the view waits until the view itself is sharp. Fictional city at 1900x1050: after landing on a building, area sharp 1.5 s → 1.0 s, whole view 2.0 s → 1.2 s.
- Caught in testing: a name clash that would have turned the live map pale after 20 idle seconds. Fixed before publishing.
- Check on the real city when the bot check allows: how the pale city looks in Google's photographs.

## 26 Dec 2026, round at 09:03 UTC: what is being built around each project
- New section on listings with floors, a position and at least one new tower within 2,000 ft: a north-up plan, a floor slider, and which towers would rise above that floor, with direction, distance and feet above eye level. `src/lib/around.ts` (tested), `around-data.ts`, `AroundPlan.tsx`.
- Uses what we already hold: unfinished listings plus the 109 offices, rentals and hotels in data/construction.json. Positions include the SPOT corrections; the eye height is the same sum as "Stand on this floor".
- Limits, stated on the page: not every permit, straight-line distances, many estimated heights, existing buildings not counted.
- **Batch 17 not built.** No full view found in our galleries for Rosewood Hillsboro Beach, 72 Carlyle, NoBe PARC or Ella; CORA has a good one and Bungalow East partial ones. Reference pictures are in the workshop (b17/ref).
- Research: competitors write about checking view corridors, but the search showed no listing page that does it per floor.
- Next idea: the same section on resale building profiles, where "will my view be blocked" matters most.
- **Next:** batch 17 with CORA, Bungalow East and three others that have full published views. Then the pale "New towers only" look on the live city (after 27 Dec UTC).

## 26 Dec 2026, daily map work: "Fly around"
- Button on tower, finished-building and construction cards, and on listing maps: one slow turn round the building (about 30 seconds), then it stops where it began. Drag, scroll, a new choice or Stop ends it. Rises over neighbours in the way. With reduced motion it turns a quarter at once.
- Fictional city: full circle back to the starting side at the same distance; **1 billed request before and after**, the turn adds none. It ends by itself, so the map can rest again.
- On a phone the card shrinks to the name and Stop while it turns.
- Not yet seen on the real city (3 of 3 live openings used on 26 Dec UTC): check that the path clears real neighbours in Brickell.
- **Next (speed):** count visitors' map openings on our side; then the Mapbox maps for needless redraws.

## 26 Dec 2026, daily news check
- Published: Twenty Sixth & 2nd Wynwood topped out; Continua buys the $16M Little Havana site. No Firecrawl credits used.
- Held: $30M bankruptcy sale of a Miami Beach condo-hotel (The Real Deal, 24 Dec; page not readable), Uni Dos $130M HUD loan (7 Dec, only a paywalled preview read), Baccarat, Shore Club topped out (1 Dec), Related Galt.
- **Listing prices need checking:** Tula says $700,000 (published: from $1.995M); Twenty Sixth & 2nd says $400,000 (published in 2026: $500,000 to $1M). Many starting prices are round numbers with no stored source.
- The 12:04 UTC autopilot round did not build: it was stopped while the redesign preview waited for approval to publish.

## 26 Dec 2026, round at 15:05 UTC: tower batch 17
- New hand-built models (`heroBatch17.ts`), **89 of 149** unfinished projects: CORA, Ocean House Surfside, La Baia North, Nora House, Twenty Sixth & 2nd. Chosen because each has a full published view.
- Ocean House moved from the road to the beach end of its lot. Floors corrected 6 → 12 (2022 filing report, broker page, developer's rendering; one 2025 article says six). Before-values in data/corrections.
- Our reading, no picture: the back of CORA, Nora House's back, the court side of Twenty Sixth & 2nd. Nora House is assumed to open toward Dixie Highway.
- 873 pages, 0 errors; 33 tests; 1 billed map request per visit as before. Not seen on the real city (daily test openings used).
- The workshop's `shot.js` was overwritten earlier today and restored from scripts/tower-bench.
- Research: rival sites publish a monthly "new development update" post; ours is still waiting for Tal's OK.
- **Next:** SEO/content round (due), then batch 18: PALMA, Glass House Boca Raton, Six Fisher Island, Cassia, Bungalow East.

## 26 Dec 2026, redesign built on a branch (Tal: "build out the entire site and show me here")
- Branch `redesign`, worktree `/home/claude/pcm-next`. **Not for main until Tal says yes.** Autopilot rounds keep working on main; merge main into the branch when it falls behind.
- New: homepage story, project pages, heights yard, area and developer pages, own card second in results. Styles in `src/app/next.css`, parts in `src/components/next/`.
- `src/lib/sourced.ts` holds every price, deposit plan and date with its source; `src/lib/supabase.ts` on the branch hides any price that is not in it. Area text that describes who lives there is left out at render (`placeOnly`); the same sentences are still on the live site and in the database.
- Preview check: Vercel blocks our headless browser at random (403) when it loads fast. Film and test the local build; check the preview with single slow requests.

## 26 Dec 2026, round at 18:07 UTC: SEO and content
- Area pages: "Property tax in ..." section on 23 of 24 areas (none for Palm Beach: no projects and no rate on file). Rates come from `src/lib/property-tax.ts`; new helper `areaTax`, tested. Update with the October rates.
- Research: ManhattanMiami has one blog post on Miami-Dade rates by city; the county appraiser publishes the source charts. We now put the figure on each area page, across three counties.
- Merge note: the `redesign` branch also changes the area page; keep this section when merging.
- Held: area text that describes who lives there. Tal was asked on 26 Dec whether to remove it from the live site.
- **Next:** batch 18: PALMA, Glass House Boca Raton, Six Fisher Island, Cassia, Bungalow East.

## 26 Dec 2026, round at 21:08 UTC: tower batch 18
- New hand-built models (`heroBatch18.ts`), **94 of 149** unfinished projects: PALMA, Glass House Boca Raton, Six Fisher Island, Cassia, Bungalow East. Cassia and Bungalow East were drawn from the developers' renderings published by Florida YIMBY (looked at only, not stored).
- All five moved onto their real lots (SPOT). Six Fisher Island now bends along the seawall instead of being a small box.
- Our reading, no picture: the backs of PALMA and Bungalow East, Glass House's rear half, the land side of Six Fisher Island. Which street corner PALMA's picture shows (we took 71st Street and Byron Avenue).
- PALMA's listing now opens with the tower instead of its gym (before-value in data/corrections).
- 873 pages, 0 errors; 34 tests; 1 billed map request per visit as before. Not seen on the real city (daily test openings used).
- Research: three.js r188 (23 Dec) is reported to add smooth changes between levels of detail. We are on r169; worth a trial for the towers when distant models swap to near ones.
- **Next:** outreach is on hold (12 unsent drafts), so SEO/content, then batch 19. Check first which of the remaining 55 have a full published view.

## 26 Dec 2026, Tal: "yes might as well" (remove the lines about who lives in each area)
- Removed or reworded in 16 area texts and 8 blog posts: families, professionals, retirees, wealth, nationality, religion, school quality, safety and crime. Places are now described by what is there. Every before and after is in data/corrections/2026-12-26-who-lives-there.json.
- Rule from now on, for new text too: describe a place, never who lives there or who it suits. The `placeOnly` filter on the redesign branch stays as a safety net.

## 27 Dec 2026, 00:09 UTC round: used for Tal's note on the new home page (branch `redesign`, not live)
- Tal, 26 Dec: "i just dont like this scene of the 3d city, it looks cheap. .. we have the best 3d map in the market". The illustrated flyover is out of the hero. The real 3D city runs live behind the headline instead, on the view Tal sent (Bayside marina towards the Waldorf Astoria), and swings slowly to and fro for three minutes.
- While it loads there is a photograph of Brickell (Rhododendrites, CC BY-SA 4.0, already on /news); it stays if Google does not answer, on slow or data-saving connections, and for crawlers. No light beams or glow in this view; a deeper sky on the whole city map.
- `backdrop` and `drift` in realCity.ts, HOME_VIEW in CityMapView.tsx, HomeHero.tsx. One billed opening per home page load by a person who stays at the top for 2.5 s or moves. This raises openings, so it needs Tal's yes together with the go-live. The Google key is only set for the live site, so the private copy shows the photograph.
- live-map.js can now run a script inside a counted opening (STEPS=file). Limits unchanged. 3/3 used on 27 Dec UTC.
- Checked on the test city at 1440 and 390: one opening through hold, explore, night map and back; 34 tests, 873 pages without errors.
- Next: Tal's answer; then SEO/content, then tower batch 19.

## 27 Dec 2026, round at 03:11 UTC: SEO and content (older guides)
- `scripts/check-post-facts.mjs` compares what guides say about a project (floors, homes, year) with its listing. The three project guides still open to readers were badly off: branded residences, Fort Lauderdale, Coconut Grove & Coral Gables. They had wrong developers and architects, unsourced prices per square foot, and unsourced yearly growth forecasts.
- All three rewritten from the listings and named sources (Savills, both county appraisers, The Real Deal, Florida YIMBY). Addresses and page titles kept. Text before: data/corrections/2026-12-27-three-guides-before.json.
- New: `[[projects:<area>]]` or `[[projects:branded]]` in a post becomes a table from the live listings (`fillTables`, tested). No prices in it.
- Research: CondoBlackBook publishes a South Florida update every month; ours still waits for Tal's OK. Savills has an October 2026 branded report behind a download form; update the figures when they can be read.
- **Next:** the same check by eye on the four other old guides without project tables: HOA fees, top 10 developers, how to buy, Brickell vs. Edgewater vs. Downtown. Then tower batch 19.

## 27 Dec 2026, round at 06:12 UTC: SEO and content (the last four old guides without project tables)
- Rewritten from sources: HOA fees (FIU study of 73,369 sales, Realtor.com, Florida Statutes 718.112/116/504), top 10 developers, how to buy (718.202/503, three published deposit schedules), Brickell vs. Edgewater vs. Downtown (Zumper rents, Walk Score, county stations). Gone: invented fees per named building, yields, growth forecasts, "buy one in each" advice, and opinions about named developers and their owners.
- New live tables: `[[developers]]` (count of unfinished projects, partners counted) and `[[areas:a,b]]`. Text before: data/corrections/2026-12-27-four-guides-before.json. The developers guide has a new title, "Top 10 Miami Condo Developers: Who Is Building the Most"; same address.
- Research: FIU publishes condo fee data by building height, age and position. A "typical fee for a building like this" estimate on the monthly cost calculator is possible from its published model; idea only.
- **Next:** still unsourced: the deposit guide says 50% is standard (published plans run 30 to 50%), the financing guide, and the 2026 market report. Then tower batch 19.

## 27 Dec 2026, round at 09:13 UTC: SEO and content (money guides)
- Deposit guide and financing guide rewritten from sources: three published schedules (30, 40, 50%), 718.202, FHFA 2027 limit, Fannie Mae's current rules for new condo buildings (50% sold to main or second-home buyers, reserves 10% rising to 15% in January 2027, not run like a hotel), Freddie Mac rate of 24 December. Gone: "50% is standard", invented grace periods, credit scores, lender names and rate premiums.
- Foreign buyers guide: financing and estate sections replaced (unsourced loan terms, a wrong estate tax sum, "this is not optional" advice to use a company). Text before: data/corrections/2026-12-27-deposit-financing-before.json.
- The 2026 market report needs nothing: its address already leads to the 2027 report.
- Research: Fannie Mae's 50% rule makes "how many homes are sold to investors" a real resale question. A line on listings that allow nightly rentals ("may not qualify for ordinary mortgages") is possible; idea only.
- **Next:** tower batch 19. Old guides are done; the 2027 lists still show listing prices whose source is not recorded.

## 27 Dec 2026, daily map work: the other maps rest when nobody is there
- Map, Satellite (cars, boats, trains) and Night (slow turn) drew every frame for ever: also when scrolled off screen (Map and Satellite) and with nobody at the screen. They now stop after a minute without any movement, scroll or key, or at once when off screen or in a background tab, and start again on the first sign of the visitor.
- Same test before and after (software drawing, screen clears per second): left alone 1440 wide: Map 8.6 → 0, Satellite 7.5 → 0, Night 26.3 → 0; Map on a phone width 24.8 → 0. Off screen: Map 8.4 → 0, Satellite 7.2 → 0, phone width 25.8 → 0. In use: unchanged.
- Test needs `NEXT_PUBLIC_MAPBOX_TOKEN=pk.test` at build time and Mapbox answered with an empty style; no Mapbox or Google cost.
- Google openings by us: 0 for this item. 27 Dec UTC 3/3 used (home hero), 10/60 this month.
- Next (functions): sun by floor slider, or search by registered name.

## 27 Dec 2026, round at 12:14 UTC: tower batch 19 (99 of 149)
- Hand-built: Ponce Park, Seventeen Gables, Parkside Brickell, Bay Harbor Towers, 9900 West (heroBatch19.ts), plus their skyline pictures.
- New way to place buildings: Miami-Dade publishes every lot line (ArcGIS, PaParcelView_gdb layer 0, free). All five stand on their lots from it. Use it for every later Miami-Dade tower instead of guessing from aerial photos.
- Parkside's own map point and the lot outline we draw are on the finished building next door. The model stands on the four empty lots south-west of it (owner: Brickell Park Group LLC; the site at SW 2nd Avenue). The listing's point is not changed: the ownership link to BI Group is not confirmed.
- Our reading, no picture: the backs of all five, the narrow rear wing of Parkside, the courtyard of Seventeen Gables, which end of Parkside carries the taller corner.
- 873 pages, 0 errors; 36 tests. Not seen on the real city (3/3 test openings used on 27 Dec UTC).
- Research: the Downtown Development Authority has its own interactive 3D map of downtown projects; compare its project list with ours for gaps.
- **Next:** SEO/content (compare with the authority's 3D project list), then batch 20: 42 Pine, OPUS Coconut Grove, WOMA Wynwood, Onix Delray, Surf Row.

## 27 Dec 2026, daily news check
- Published 2: Veneto Aventura's $96M construction loan (Commercial Observer, 22 Dec); Nexo Residences open and its $73M loan repaid (opened 30 Nov, grand opening 9 Dec). Archive: 22 stories. Firecrawl: 3 credits.
- Sources disagree on Veneto's street number (2270 or 2770 to 2850) and land size (nearly two or three acres), so we print 2850 NE 187th Street and no land size. Neither project is one of our listings; Nexo is over 90% sold.
- Held: Terra and BH Group's two 30-story towers, 218 condos, 2085 N. Flagler Drive, West Palm Beach (filed November, land not closed; Bisnow 2 Dec): next quiet day. Photos: Wikimedia needs about 10 minutes after a refusal, then 3 minutes between files.

## 27 Dec 2026, round at 15:15 UTC: SEO and content (projects we were missing)
- Compared our 175 listings with four competitor lists. Missing and on sale or about to be: 75 Broadway, OLIN Palm Beach, The Darwyn, Beach House by Turnberry, Alma, Mila; announced: ATMA Miami, B Residences, The Stanton. Details in docs/missing-condos.md.
- /construction now opens with "Condos just announced or new to the market" (9 projects: size, last reported price, due date). New kind "Condominium" and new stage "Open". Added with sources and a map model: ATMA, B Residences, The Darwyn, 419 NE 19th Street, Beach House, The Stanton, Veneto Aventura (rental). 75 Broadway and Nexo brought up to date. 116 towers in the list.
- No new listings were made: docs/missing-condos.md says each needs Tal's OK. Asked him.
- `CONSTRUCTION=1 node scripts/skyline-renders/render.js <slugs>` now draws the All construction pictures too.
- Research: every competitor list names a "last checked" date per project; we have it only per page. A date per listing is possible from updatedAt, idea only. The downtown authority's 3D map is from 2016: not useful.
- **Next:** tower batch 20 (42 Pine, OPUS Coconut Grove, WOMA Wynwood, Onix Delray, Surf Row). If Tal says yes: listings for the missing condos.

## 27 Dec 2026, 13:00 Toronto: THE NEW SITE IS LIVE (Tal: "yes go ahead")
- Branch redesign merged into main. The old site is kept on branch `before-redesign` (1be13643d554f38bcc5824c77cd1e941d70612fa). Way back: `git revert -m 1 <merge commit>` on main and push.
- Changed on the day: phones and tablets show the photograph and open the 3D city only on a tap (saves data and Google openings); computers start it by themselves 2.5 s after the page has loaded, never for crawlers. "Every tower starts as an empty lot" (drawn film) replaced by the four buying steps beside a real photo of a Miami tower going up (Benoît Prieur, 2022, CC0). Our own result card uses the same photo.
- Prices: a price shows only when src/lib/sourced.ts names its source. The stored prices in the database are unchanged. New prices go into that file, never into the database alone.
- Checked against the old site: 882 addresses the same, titles and headings the same; only descriptions with prices differ. Main picture, simulated: phone 3.1 to 2.4 s, computer 0.6 to 0.8 s.
- Still advised: a Florida lawyer reads the price and deposit wording. Real 3D city on the new homepage to be looked at on 28 Dec UTC (openings used up today).
- From now on all work goes to main; do not use the redesign branch.
- Live phone check: Vercel's bot protection refuses files halfway when Playwright pretends to be an iPhone (devices['iPhone 13']), which looks like a broken page. A plain 390-wide window loads fine; use that, one page at a time.

## 27 Dec 2026, round at 18:16 UTC: sourced prices (content)
- The new site shows a price only with a source, so 54 more were found and added to src/lib/sourced.ts: 115 listings now show a price. Each names its publisher and date on the listing page. Prices from Miami Luxury are labelled "as given at launch" (that page says they come from sales teams at launch).
- Left out because sources disagree: 888 Brickell, South Flagler House, Edgeworth, Shore Club, Lofty, E11EVEN Beyond, Sixth & Rio, 42 Pine, Ritz-Carlton Pompano Beach. Nothing found for: Aman, Surf House, Silver Sands, Villa17, Cassia, Botanic, Bungalow East, La Baia North, La Maré, Bay Villas, Millux, Riva, Natiivo, Vista Harbor, Viceroy Aventura and others.
- Recheck: Baccarat ($1.1M from March; others now say $1.6M and up), Olara ($1.7M; two sources now say $2M).
- "Under $1 million" guide: 17 to 48 projects; "under $500,000": 2 to 11. New test: every price names a source (38 tests). 882 pages, 0 errors.
- Research: Condo Black Book publishes two updates a month (Miami-Dade; Broward and Palm Beach). Reading both each month keeps prices and dates current: do it in the first round after the 15th.
- **Next:** tower batch 20 (42 Pine, OPUS Coconut Grove, WOMA Wynwood, Onix Delray, Surf Row); after 00:00 UTC look once at the real 3D city on the new homepage.

## 27 Dec 2026, afternoon (Tal: "just go and do it"): speed, compare pages, three listings, map counter
- **Speed:** listing and neighborhood pages now give phones a small upright opening picture (scripts/hero-phones.py, public/hero, src/lib/hero-phone.ts). Slow-phone main picture: Anantara 4.2 s to 2.5 s, TULA 4.0 to 2.0, Brickell 3.7 to 2.1. Run the script again when a listing gets a new main picture.
- **New: /compare** (two or three of all unfinished condos; the choice stays in the address, `?p=a,b,c`) and written comparison pages (/compare/a-vs-b). Pairs are hand-picked in src/lib/compare-pairs.json; sentences are worked out from the listings by src/lib/compare.ts.
- **Listings:** 75 Broadway and OLIN Palm Beach added; Alchemy Wynwood Residences renamed The Darwyn. See docs/missing-condos.md.
- **Counter:** table `map_openings`: one per day and kind of page, no visitor data. Shown on the admin dashboard.
- **Recheck:** Ritz-Carlton Residences South Beach is listed as planned but due 2027.

## 27 Dec 2026, evening: every 3D building redone (Tal: "1 more run on allll the buildings")
- **All towers** (177 condos, 114 construction) now share arch/realism.ts: darker undersides and wall feet, uneven plaster, varied plants, shop-front ground floors, panes that each reflect a little differently, and a new reflected sky with a skyline in it (cityEnvironment).
- **Plants** (arch/plants.ts): arched palms and rounded hedges replace the old spikes, in the hand-built towers too.
- **Generated towers** (arch/builder.ts wraps towerGeometry.js): pavement, street palms and hedges, and a pool deck on the base where there is room. Import buildTower from arch/builder, not towerGeometry.
- **Live 3D city:** the tower being looked at throws one real shadow, on itself and the ground, drawn once per tower (shadeOn in realCity.ts). The mint edge light is weaker, so façades keep their own colour.
- **Listing page model:** real shadows, drawn once.
- **Pictures:** scripts/skyline-renders averages 28 exposures (sun and sky lamps with shadows). All of public/skyline, public/construction, public/next/tower and public/share redrawn. The construction pictures had been out of date since the 14 December models.
- **Shape fixes:** loose ribs and arches at rounded corners, roof posts hanging in the air, purple hotels.
- Still generated rather than hand-built: 78 condos (batch 20 onward).

## 27 Dec 2026, 21:17 UTC round: tower batch 20
- **Built by hand:** 42 Pine, OPUS Coconut Grove, WOMA Wynwood, Onix Delray Beach, Surf Row (heroBatch20.ts), from their official renderings, lots and an aerial. 104 of 177 are now hand-built.
- **Facing:** 42 Pine W 42nd St (north, 8.6 degrees), OPUS SW 27th Ave (west), WOMA NW 5th Ave (west; the side shown in its one rendering is our reading), Onix SE 5th Ave (east), Surf Row 88th St (south).
- **Research:** three.js r188 (Dec 2026) adds smoother switching between detail levels; worth a look when we next update three.js, for towers changing from light to full.
- **Data question:** Surf Row is listed with 2 floors; its rendering shows three levels on the Collins side.
- **Next:** SEO/content round, then batch 21.

## 27 Dec 2026, 21:45 UTC: the MRGNYC look is live (Tal: "Publish the new design")
- PR 1 merged into main (merge commit 5a5a344). How it works: docs/MRG-LOOK.md. **All new work starts from this main; do not restyle it and do not bring back the previous design.**
- Checked on the merged code: type check, 38 tests, build; desktop and phone in Chromium and in WebKit 2.52 (Safari's engine, apt webkit2gtk-driver); 3D page in the practice city. 27 page types compared with the old live site: titles, descriptions, canonicals, H1s and structured data identical; only a few new H2s and links.
- Live: server answers and Google text match on all 27. Vercel's bot protection stopped the test browser part-way (403), so phone size was not seen live.
- **Still to do:** one look at the real Google 3D city in this design after 00:00 UTC (scripts/live-map.js; 3 of 3 used today).
- **Way back:** Vercel Instant Rollback to dpl_nMbq2WvEoDTDnfAaArFeBDXQnrHH (commit 6b4a8c9), then revert merge commit 5a5a344 on main (`git revert -m 1 5a5a344`).

## 27 Dec 2026, chat assistant taught the whole site (Tal: "teach this chat bot everything from A-Z")
- Fixed: listing questions came back empty. The model thinks before it answers and the 1,024-token limit ran out first. Now 8,000 with low effort, and an empty turn always gives a useful line instead.
- New `src/lib/chat-knowledge.ts`: all listings in every question, plus four lookups (find_condos, search_site, open_page, estimate_costs) over listings, 8,666 finished buildings, other construction, news, guides, developers, architects, rental rules, taxes and closing costs. Prices only from sourced.ts; fair-housing and no-advice rules in the prompt.
- It knows which page the visitor is on. "[a local licensed agent](#agent)" in an answer opens the lead form in the chat. Answers now show bold and bullets properly.
- Live data refreshes by itself (hourly). After changing About, Contact, buyer rights, safety law, the two calculators, privacy or terms: run `node scripts/chat-pages.mjs http://localhost:3111`.
- Tests: tests/chat-knowledge.test.ts.
- Quizzed live with 19 questions (prices, deposits, taxes, buildings, news, Spanish, trick requests). It mentioned one internal "duplicate, awaiting removal" profile; those are now skipped and lead to the main profile.
- **Recheck next round:** Faena Residences Miami is listed as planned, due 2029, but sourced.ts says building began November 2026 and completion is early 2030. Aston Martin Residences' profile has no architect or developer.
- **Existing buildings (Tal asked):** all profiles use the new design. 8,637 without duplicates; only 75 have more than name, address and residence count, 68 have storeys, 23 have a photo. Best next step: year built and storeys from county records, tallest buildings first.

## 27 Dec 2026, year built for existing buildings (Tal: "yes")
- 5,768 profiles gained the year built, from the condo-unit records of the Miami-Dade, Broward and Palm Beach property appraisers. Only the three missing pieces were asked for (address, building name, year), never owners. 48 buildings whose year we already knew: 40 the same, 8 one year apart, none further.
- A year counts only when the address or exact name matches, and the name or unit count agrees. Left out: mixed years, years more than three after the state registration, and The Mercury South Beach (county says 1921, doubtful).
- Kept in `data/building-years.json` with `lib/building-years.ts`, not in the database. To undo: revert the commit. Refresh: `scripts/county/years`.
- Shown on building pages with the county as source, building search, 3D map cards, new-condo pages ("finished condos nearby") and the chat. Titles, descriptions, structured data, noindex and sitemap (402 buildings) unchanged.
- **Storeys not filled:** the counties publish none for condos, and Miami-Dade's building heights are wrong too often (0 ft for Brickell Flatiron, 264 ft for the 538 ft Vizcayne). Next source to try: the State's reserve-study (SIRS) dashboards, linked from the DBPR SIRS reporting page, which may also give each building's filing date.
- **Recheck:** two addresses in the state register differ from the county's: Murano Grande at Portofino (ours 40 Alton Rd, county 400 Alton Rd) and Akoya (ours 6395 Collins Ave, county 6365 Collins Ave). The county file can check every profile's address the same way.

## 28 Dec 2026, 00:15 UTC: building addresses and reserve studies (Tal: "work dont wait on me")
- **125 addresses corrected** in the database from county records, with ZIP and map position (Murano Grande, Trump Palace, 1800 Club, Opera Tower, Regalia, L'Hermitage I and II swapped...). Only where the county has the same exact name and number of homes at one address. Two had been 15 km off on the map. Originals: `data/corrections/2026-12-27-building-addresses.json`. 141 less clear differences left alone.
- **Reserve studies (SIRS):** 2,082 buildings now say the State's database lists a reserve study, and whether before or after July 2025. From the State's own export (4,507 + 6,086 filings), matched by exact name and ZIP. Never write "not filed": a miss can be a spelling difference. Data `data/sirs-filings.json`, code `lib/sirs.ts`, refresh `scripts/county/sirs` (every month or two).
- **Storeys:** that database has none, so storeys stay open. Counties do not publish them for condos either.
- **Real Google 3D city in the new design:** opened once (11 of 60 this month). Loads fully, one billed request, panels and tower card fine, county years already on the labels ("The Axis on Brickell II, Built 2008").

## 28 Dec 2026, 00:20 UTC round
- **New page `/condo-reserve-studies`:** 2,082 condos with a SIRS in the State's database, search by name or ZIP, city filter, totals by city, four questions. In footer, sitemap, llms.txt, chat, safety-law guide and building pages. Audit: 950 pages, 0 errors.
- **Listings that contradicted their own sourced timeline (10):** completion year changed on LILLI 2030, Seventeen Gables 2028, 619 Brickell 2030, Pagani 2028, Ritz-Carlton South Beach 2028, Jean-Georges 2028, Faena 2030; now under construction: Mandarin Oriental North Tower, NoBe PARC, Twenty-Nine Indian Creek, Faena. Before values: `data/corrections/2026-12-28-status-and-years.json`.
- **Research idea:** the State list plus the county's recertification search could give each resale building a small "paperwork" panel (study on file, next milestone year = year built + 30, then every 10). The milestone year can now be worked out for 5,841 buildings, but only applies to three storeys or more, so storeys come first.
- **Next:** tower batch 21; storeys for existing buildings (no source yet; try city recertification lists, which often give storeys); the ~2,800 profiles without a year.

## 28 Dec 2026, 01:00 UTC: first look at Tal's Search Console exports (report date 24 Dec)
- 757 indexed, 1,281 not. "Not found" 989: 979 are fake shop addresses (/products/, /ctg/) that this site never had; they now answer 410 Gone. The real old addresses all redirect.
- **Crawled, not indexed 198:** 114 are live listings last crawled 21 October, before the November rewrite. Today none is noindex, canonicals are right, about 450 words each are their own. Sitemap date for listings is now at least 27 December (sun, view and new-design sections were added then). Tal asked to press "Validate fix". 26 more are the fake shop, 19 are style files (harmless).
- **Check again:** new export around 10 January; if listings are still out, add more of their own facts to the thinnest (una-residences, vita-at-grove-isle, 42-pine, bay-villas, ziggurat).
- Old CRM Gmail key erased from the database with Tal's yes; he changed that Google password.

## 28 Dec 2026, 03:20 UTC round: database freeze, saved copy, tower batch 21
- **Database froze about 02:55 UTC** (free plan, same as 30 Nov, 1 Dec and 25 Dec). Likely cause: about eight publishes and data updates in one evening, each reading the whole database about 2,400 times. Fewer publishes per evening from now on.
- **Saved copy of the public data** (`data/saved-copy.json.gz`, `lib/saved-copy.ts`, `lib/dataFetch.ts`). Builds read it instead of the database, building profiles always use it, and every other page falls back to it after 7 seconds without an answer. Checked against 2,483 real answers; with the database down the whole site passed the audit (950 pages, 0 errors).
- **Runbook:** after any data change run `node scripts/bump-data-version.mjs` (it refreshes the copy too) and commit both. It refuses to save fewer rows unless told `--allow-fewer`.
- **Tower batch 21** (`heroBatch21.ts`): 75 Broadway, 38 West Eleventh, One Twenty Brickell, Continuum Club, Midtown Park by Proper. Light versions 3,900 to 14,900 triangles. Facing worked out from renderings and an aerial photo. **109 of 177 hand-built.**
- **Database back 04:25 UTC** (about an hour and a half down). Copy refreshed from the real database (177 listings, 8,666 buildings), checked again and published.
- **When MLS listings (IDX) arrive:** they must not go into the saved copy; take `idx_listings` out of `scripts/saved-copy.mjs` first.
- **Next:** SEO/content round (thinnest listings: una-residences, vita-at-grove-isle, 42-pine, bay-villas, ziggurat), storeys from city recertification lists, tower batch 22.

## 28 Dec 2026, 06:21 UTC round: thin listings
- **Ten listings got their own sourced section, "The homes and the building"** (`lib/listing-details.ts`: text, sizes for the facts table, source and date; the chat reads it too): Una, Vita at Grove Isle, 42 Pine, Ziggurat, Gaia, Nora House, Mandarin Oriental West Palm, Raffles Coconut Grove, Edgeworth, Botanic. Kept in code, so no database change.
- **Fixed:** "Completion is expected in TBD" on four listings, "also due in TBD", TBD in structured data and tables, and "Allen Morris Co..".
- **Next thin ones:** arte-surfside, duos-wynwood, millux-place-miami, one-twenty-brickell-signature-residences, residences-at-the-boca-raton, silver-sands-residences, nobe-parc-miami-beach, the-william-residences, woma-wynwood, villa-valencia, palm-tree-residences-miami.
- **Recheck Bay Villas:** agents now sell "Bay Harbor Villas" at the same address (four levels, from about $2.65M, completion 2028); ours says 20 homes, three floors. Needs a developer or town source before changing anything.
- **Research idea:** Planpoint (Commercial Observer, October 2026) sells clickable floor plans to developers. Ours could be a floor-by-floor chooser on the tower model showing which plans sit on the chosen floor, for listings where plans are published.
- Tests 49, audit 950 pages with 0 errors, desktop and phone fine.

## 28 Dec 2026, 09:22 UTC round: tower batch 22
- **Six towers rebuilt by hand** (`heroBatch22.ts`): E11EVEN, Five Park, Una, Viceroy Brickell, 501 First, 1250 West Avenue. All but 1250 West are finished in our data; Five Park and Viceroy were read from press photographs. Light versions 2,900 to 12,500 triangles. **115 of 177 hand-built.**
- **Position:** the listing point of Five Park, Viceroy and 501 First is 17 to 21 m away from the real tower (aerial photo). The models now stand where the towers do, and `TOWER_OFFSET` in MiamiWorld.tsx hides the plain base-map block there.
- **Not checkable here:** the Map and Satellite views need Mapbox, which this workspace cannot reach. Look at these four towers on the live map when a browser is linked. Finished towers use Google's own photographs in the 3D city.
- **Recheck:** Una is 156.6 m in our data; press reports put it near 176 m (579 ft). Find a filed or CTBUH figure.
- **Research:** three.js is at r186; the newer WebGPU renderer has open reports of being slower than WebGL with worse shadows. No reason to move from 0.169 yet.
- **Next towers:** flow-house, hyde-resort, district-225, the-crosby, elle, smart-brickell-ii, one-w12, season-one. **Next round:** SEO/content, more thin listings.

## 28 Dec 2026, 11:10 UTC: daily 3D map work, search by address
- **Search on all three maps now finds a building by street address**, "Ave" or "Avenue", "NE" or "Northeast", a number inside a building's range, a street without a number, words in any order, and one wrong letter when nothing else fits. Addresses were already on the page, so nothing more is downloaded.
- **300 random buildings, before and after:** by address 0% to 99%, words swapped 5% to 100%, one letter dropped 1% to 81%, by name 100% both times. A keystroke takes 9.5 ms instead of 3.3 ms here.
- Desktop and phone fine, one map request per opening in the fictional city, 950 pages 0 errors, 55 tests. Google openings by us: none this round, 1 on 28 Dec, 11 this month.
- **Next:** speed (time to first towers, light versions of the first seven towers).

## 28 Dec 2026, 12:23 UTC round: thin listings, second batch
- **Twelve more listings got a sourced "The homes and the building" section** (22 in all): DUOS Wynwood, Millux Place, Residences at The Boca Raton, Silver Sands, NoBe PARC, The William, WOMA, Palm Tree, HQ, LILLI, Banyan Tree West Palm, Ritz-Carlton West Palm.
- **Differences seen, not changed:** Silver Sands 13 floors in the press, 14 here; Boca Raton 75 homes against 76; Millux nine floors against eight. Need a filing or the developer.
- **Research:** Google ran a core update 2 to 18 December 2026 and a spam update 8 to 9 December (seroundtable.com). Compare Search Console clicks before and after with Tal's next export.
- **Next thin ones:** arte-surfside, villa-valencia, arbor-coconut-grove, the-standard-residences-midtown (finished), oasis-hallandale-east-tower, legacy-at-miami-worldcenter, anantara, ritz-carlton-residences-south-beach, both One Twenty Brickell phases. **Next round:** towers (flow-house, hyde-resort, district-225, the-crosby, elle).

## 28 Dec 2026, 13:00 UTC: daily news check
- **Two stories:** The Mark Coral Gables (1,115 student beds, start January 2027) and Baccarat Residences topped out at 848 ft. 24 stories in the archive. Firecrawl: 3 credits.
- Baccarat: our listing height is 835 ft (254.5 m); two reports give 848 ft (258.5 m). Total homes 360 here and in Florida YIMBY, 324 in Traded.
- WebFetch now opens a site's front page only after a search has shown it: search "Bisnow South Florida" and "Florida YIMBY" first, then open their index pages.
- Held: Terra and BH Group's two West Palm towers (The Real Deal page did not open), $30M Miami Beach condo-hotel sale, Uni Dos $130M loan, Related Galt $220M, Shore Club topped out.
- Palm Tree Residences now carries the same "check the condo documents" line on short-term rentals as the others.

## 28 Dec 2026, 15:24 UTC round: tower batch 23
- **Five towers rebuilt by hand** (`heroBatch23.ts`): Flow House, Hyde Resort, The Crosby, ELLE, Season One. Light versions 4,600 to 11,700 triangles. **120 of 177 hand-built.** Season One's middle floors are our reading: only the base and an open terrace are published.
- **The Crosby's pin moved 54 m** to its real building (it stood on the Okan Tower site); before and after in `data/corrections/2026-12-28-crosby-position.json`. Saved copy refreshed.
- Checks: 55 tests, 952 pages with 0 errors, ELLE in the test city without page errors.
- **Research idea:** Realtor.com's "FlyAround" circles a home on a satellite map. A "circle this tower" button in our 3D city would need no extra Google opening, since the city is already loaded. Added to the daily map list.
- **No exterior picture yet:** District 225, ONE W12, Smart Brickell II. Look for one before building them. **Next round:** SEO/content (third batch of thin listings) or building profiles.

## 28 Dec 2026, 18:25 UTC round: thin listings, third batch, and a stalled tower
- **Ten more listings got a sourced "The homes and the building" section** (32 in all): Legacy, both One Twenty Brickell towers, Oasis Hallandale East, Anantara, Ritz-Carlton South Beach, The Standard, Arbor, Villa Valencia, Arte.
- **Legacy at Miami Worldcenter was wrong here** ("under construction, 2027, from $500,000"). Work stopped in March 2024, the condos were sold out, and the lender filed to foreclose in July 2025. Listing, chat, guides and lists now say so. `ON_HOLD` in `src/lib/listing-details.ts`: remove the entry when a restart is reported.
- **One Twenty Brickell (first tower):** under construction since 30 April 2025, sold out, 266 homes and 37 floors (was planned, 240, 34). Before and after for both in `data/corrections/2026-12-28-legacy-one-twenty.json`.
- Checks: 55 tests, 952 pages with 0 errors, four page and size checks without page errors.
- **Still to do:** the maps and the "what is being built around" lists have no "on hold" stage, so Legacy still shows as being built there. Check other projects for stalled work or foreclosure: nobody rechecks that now.
- **Research idea:** Planpoint (Commercial Observer, October 2026) counts 15.3 million floor-plan downloads against 24.7 million home views: plans are what buyers take away. A "save this home" button on our plan pages would fit; needs developer plans first.
- **Next round:** towers or building profiles; add the "on hold" stage.

## 28 Dec 2026, 21:26 UTC round: stalled and disputed projects
- **New "On hold" stage** (`src/lib/on-hold.ts`): the 3D city card and tag, map cards, listing cards, tables, neighbor lists, guides, pipeline page and its download, llms.txt and the chat all use it. Legacy is the only entry. The "Being built" filter on the 3D city leaves it out; the same filter on Map and Satellite still shows it (reads the raw status).
- **Checked the news for other stalled projects.** Mercedes-Benz Places: foreclosure suit, new $1.11B financing signed as term sheets but not closed on 30 September 2026; the 2027 date had slipped, now 2028. One broker page says work stalled in 2025, the developer says it is active: not marked "on hold". Mandarin Oriental West Palm Beach: pre-sales reported paused in November 2026; listing says so (`SALES_PAUSED`).
- **Error fixed:** three pages credited JDS with the Waldorf Astoria Residences Miami, which PMG develops. Before and after in `data/corrections/2026-12-28-mercedes-jds.json`.
- llms.txt gave starting prices for sold-out projects; stopped.
- Not listed by us, so nothing to change: Solina Bay Harbor, Mandarin Oriental Boca Raton (both in foreclosure disputes).
- Checks: 56 tests, 952 pages with 0 errors, four pages at two widths, test city.
- **Recheck in early January:** did the Mercedes-Benz loan close? Did Mandarin Oriental restart sales? Did Legacy restart?
- **Research idea:** a public "stalled and disputed projects" page, dated and sourced. Two broker sites already publish one; ours could link each to its place on the map. Needs a lawyer's read first because it names companies in court.
- **Next round:** tower batch 24.

## 29 Dec 2026, 00:27 UTC round: tower batch 24, and a pin on the wrong building
- **Five more hand-built towers** (125 of 177), `heroBatch24.ts`: Four Seasons Fort Lauderdale (from an aerial of the finished building), Casa Cipriani Miami Beach and Gaia (one full published view each), Armani/Casa Pompano and 72 Carlyle (close views only, so the outline is our reading). Skyline pictures, two listing drawings and two share cards redrawn.
- **Four Seasons Fort Lauderdale stood on the Conrad**, one block north. Pin, outline and 3D position moved about 80 m; before and after in `data/corrections/2026-12-29-four-seasons-position.json`. This is the second wrong pin found while building towers (The Crosby was the first): check the pin against the aerial for each remaining one.
- Avenia left out: only rooms are published in what we could open.
- Checks: 56 tests, 952 pages with 0 errors, two towers in the test city, three listings at two widths.
- **Research:** three.js is at r187; the core work goes to the new WebGPU renderer. Our city view uses the older renderer and the tile library that goes with it, so staying on 0.169 is still right.
- **Next round:** SEO and content, listings with short descriptions, fourth batch.

## 29 Dec 2026, 03:28 UTC round: thin listings, fourth batch
- **Eleven more listings got a sourced section** (44 in all): Natiivo Fort Lauderdale, W Pompano Beach, Mr. C West Palm Beach, St. Regis Bahia Mar, Ritz-Carlton Fort Lauderdale Beach, Armani/Casa Pompano, Domus Brickell Center, Ritz-Carlton Pompano Beach, Olara, St. Regis Brickell, Five Park.
- **Natiivo Fort Lauderdale was wrong here** ("pre-construction, 2028"): the lender won foreclosure of the site in January 2026, work never started and deposits were being returned. Now "On hold" everywhere. The 28 December check for stalled projects missed it, because that search went by news of stalled work and not project by project. The remaining thin listings get a "canceled or foreclosure" search each.
- **W Pompano Beach** is under construction (December 2026). **Five Park** has 227 homes, not 268 (The Real Deal; Elliman says 226). All in `data/corrections/2026-12-29-natiivo-w-five-park.json`.
- Unresolved: Ritz-Carlton Fort Lauderdale Beach from $2.5M (Haute Residence, ours) or $3.4M (Florida YIMBY, July 2026). St. Regis Bahia Mar: 79 resort homes are not in our count of 160.
- Checks: 56 tests, 952 pages with 0 errors, two listings at two widths. The build took over two minutes this time (normally 35 to 90 seconds); the database answered in 2 to 5 seconds. Watch it.
- **Research idea:** a short "Is this project still going ahead?" line on every unbuilt listing, with the date we last checked and the source. No other Miami site we saw dates this.
- **Next round:** towers, or the dated "last checked" line.

## 29 Dec 2026, 06:29 UTC round: every pin laid over an aerial photo
- **All 177 projects' pins and outlines checked against an aerial** (tool: /home/claude/m5/pins; Esri picture for viewing only). Lots that are empty or under construction in the picture can only be checked for being the right lot, not the exact spot.
- **Faena stood on Wind by Neo**, an existing condo tower. Moved about 100 m south to the empty riverfront lot at 24 SW 4th St. Outline traced from the aerial; the model now faces 142 degrees, square to the river, so both towers fit the lot. The model is a little wide for it (113 m, measured off a rendering).
- **The Crosby's 3D tower was still one block south.** Its pin moved on 28 December, but the 3D tower stands on the middle of the *outline*, which had not. Lesson: always move pin and outline together, and look at `placeProfiles.ts` (SPOT).
- Eight pins stood on a street or a neighbor's lot, 18 to 60 m out: Meliá, JEM, Palma, Ocean House, The Avenue, The Village, The Links, Miami Design Residences. Moved to the middle of their own outline.
- **Two listings were one building:** Visions at Brickell Station was renamed Meliá in October 2025. The row stays in the database; `src/lib/merged.ts` leaves it out everywhere and its address leads to Meliá. 176 projects now. Meliá got a sourced section.
- Everything before and after: `data/corrections/2026-12-29-pins-and-outlines.json`.
- Checks: 56 tests, 950 pages with 0 errors, three pages at two widths.
- Looked at Faena once in the live 3D city: on its riverfront lot, Wind behind it (1 of 3 openings used on 29 December).
- No outline yet: 130 Biscayne, 1250 West, 9301 East Bay Harbor. The Standard Midtown's outline is slightly skewed.
- **Research idea:** the same overlay for the construction-sites list (offices, rentals), which has not been checked this way.
- **Next round:** SEO and content, thin listings, fifth batch, each with a "canceled or foreclosure" search.

## 29 Dec 2026, 09:30 UTC round: thin listings, fifth batch
- **Twelve more listings got a sourced section** (56 in all): E11EVEN Beyond, The Standard Brickell, Ocean Terrace, The Cloud One, Atelier, 72 Carlyle, Alhambra Parc, Frida Kahlo Wynwood, Vista Harbor, Seven Park, HUB Miami, Season One.
- **Facts corrected** (`data/corrections/2026-12-29-thin-listings-5.json`): Seven Park is under construction (ground broken November 2025). HUB Miami no longer shows 2027: no start, loan or progress found since its 2023 launch. Alhambra Parc 2028. Atelier 146 homes, no confirmed date. Vista Harbor 2029. The Standard Brickell 46 floors.
- **HUB Miami is not marked "On hold"**, because only one brokerage page calls it halted. Its listing says plainly what we did not find. Move it to `ON_HOLD` if a newspaper or the developer confirms.
- Unresolved: E11EVEN Beyond 449 (developer), 456 (contractor), 461 (launch, ours) or 550 (Florida YIMBY) homes. Vista Harbor 234, 242 or 253 homes. Seven Park 121 or 124.
- **Research idea:** six of these twelve had a published start date that passed with no report of a start (HUB, Cloud One, Alhambra Parc, Frida Kahlo, Ocean Terrace, 72 Carlyle). A "start date passed, no start reported" note could be a small standard line on every unbuilt listing.
- **Next round:** towers, or the dated "last checked" line.

## 29 Dec 2026, daily map work: tower code arrives when it is needed
- The code of all 125 hand-built towers used to come as one lump, on the maps and on every listing with a turnable model. Each file of about five towers is now fetched when one of them is about to be shown, nearest first. A link to one tower also no longer waits for three data files before the city starts, only for one.
- Same test before and after (`scripts/city-speed/start.js`, fictional city, 3 Mbit line, middle of 3 runs): script before the city starts 557 → 445 KB; city asked for 3.1 → 2.7 s; first tower 4.3 → 3.9 s, tenth 4.7 → 4.4 s. Link to one tower: first tower 3.9 → 3.7 s. Turnable model on a listing: 348 → 260 KB, 4.0 → 3.5 s. At 10 Mbit the gain is about 0.1 to 0.2 s.
- **Adding a tower batch from now on:** put its file in `FILES` and its towers in `HOME` in `arch/heroIndex.ts` (also HERO_LITE and HERO_FACING), and its file in `arch/heroModels.ts`, which only the drawing scripts use. Faena and Waldorf moved to `heroFirst.ts`, unchanged.
- If a tower's file cannot be fetched, it is tried once more, and then the plainer generated tower stands in (tested by blocking HUB's file).
- Checks: 56 tests, 3D city, Map and Satellite at 1440 and 390, one city start per visit, no page errors. Mapbox test needs a `composite` source in the empty style, or the detailed towers never load.
- Google openings by us: 0 for this item.
- Next (functions): sun by floor slider, or registered-name search. "Circle this tower" is already there ("Fly around").

## 29 Dec 2026, 12:31 UTC round: "Is it going ahead?" on the listings
- **97 of the 150 unfinished projects now answer "Is it going ahead?"**: begun, not begun as far as we have found, or a warning, with the last published word, its source and the day we last looked (`src/lib/progress.ts`; section `#progress` on the listing; the chat has it too). A test fails when that line and the listing's status disagree.
- **Collecting it showed seven listings that were wrong** (`data/corrections/2026-12-29-is-it-going-ahead.json`). Raleigh at Rosewood was shown as under construction for 2027 by SHVO: the site was sold to Nahla Capital in October 2025, nothing has begun, 52 homes, 2031, and its old price is gone. Bungalow East has not begun. Onix Delray Beach and Shoma Bay have. The Berkeley 2029, ORA 2030, EDITION Edgewater 2029.
- The best source by far: CondoBlackBook's monthly tables of groundbreaking and completion dates (Miami-Dade, and Broward with Palm Beach). Go through both each month, then change `LOOKED`.
- **53 still without a line.** Check these first, because we call them under construction with no source read: rosewood-residences-hillsboro-beach, botanic, nobe-parc, riva, glass-house-boca-raton, andare, villa17, millux-place, smart-brickell-iii, one-w12, palma, the-delmore, ocean-house, la-mare, cassia, waldorf-astoria-pompano-beach.
- Unresolved: Shoma Bay completion late 2027 (developer) or mid-2028 (CondoBlackBook, October 2026). Ombelle: work on the ground reported before the official start.
- Checks: 57 tests, 950 pages with 0 errors, three listings at two widths, five guides read.
- **Research idea:** the same last word as a column in the pipeline table and its CSV download. No other site we saw offers that list, and reporters could link to it.
- **Next round:** the 16 unverified "under construction" listings, then the pipeline column. After that, towers.

## 29 Dec 2026: daily news check
- Published three: Mount Sinai's Little Havana hospital plan; Atlas Air to the former Spirit campus in Dania Beach; Industrious at Miami Worldcenter. Photos from Wikimedia Commons, 4 Firecrawl credits.
- New good source: https://www.groundbreak.city/miami (dated stories, reads with WebFetch). The Real Deal does not open from here.
- Not used: Flow's full control of the Biscayne 85 site (first reported 4 December), T3 FAT Village office finished, the year-end lists. Shorecrest closed a $157M construction loan in February 2026 (Haute Residence): check that listing's status.

## 29 Dec 2026, 15:33 UTC round: the "under construction" listings with no source, checked
- All 16 checked, and Shorecrest and Ombelle too (`data/corrections/2026-12-29-under-construction-check.json`). **Not begun after all:** NoBe PARC, Villa17 and Riva Residenze. **Begun, though we said planned:** Shorecrest (April 2026; now 98 homes, 28 floors, 2027, from $3.5M) and Ombelle (August 2026).
- **The Delmore, Surfside:** work reported halted since February 2026 for want of construction insurance; DAMAC says it is going ahead for 2029. The listing gives both sides. It is not marked "On hold", because the developer disputes it.
- "Is it going ahead?" now covers 119 projects. The pipeline CSV has four new columns: last report, source, date and link.
- Villa17 sources disagree: RehubMiami (October, county roll shows a parking lot) against OFTMW ("broke ground 2024, estimated"). We follow the first.
- New good source: https://www.miamibuilds.com/blog/B7, 66 towers with the stage reached and a date.
- Checks: 57 tests, 953 pages with 0 errors, two listings and the pipeline page at two widths, CSV read back.
- **Research idea:** a link from each unbuilt listing to the city's own permit search (Miami has iBuild, the county its own), so a buyer can check the building work without us.
- **Next round:** towers (52 left without a hand-built model). Then the rest of the projects without a line.

## 29 Dec 2026, 18:34 UTC round: tower batch 25
- **Five more hand-built towers** (130 of 177), `heroBatch25.ts`, all finished buildings: Arte Surfside, Villa Valencia, The Standard Residences Midtown, NoMad Residences Wynwood and Onda. Shapes from published views and an aerial photo of each lot; every outline was laid over the aerial and fits. Skyline pictures redrawn; Villa Valencia's listing drawing and share card too.
- The Standard's roof sign is left out on purpose (a brand mark).
- Not done, no usable outside picture: The Well Bay Harbor, Domus Brickell Park, District 225, ONE W12, Smart Brickell II, Avenia. Rosewood Hillsboro Beach has only close views, and its pin is on the Intracoastal side.
- Checks: 57 tests, 953 pages with 0 errors, three listings opened at 1440 and 390 with no page errors.
- Found on the way: 11 of Onda's 12 pictures sit on ondaresidences.com, whose security certificate is for another name, so browsers show them broken. The listing page now skips that host (`GONE_HOSTS`); the database still holds the links. A check of every listing picture was stopped by a safety check and not run; one picture per host was tested, and the other three hosts answer.
- **Research idea:** copies of outside listing pictures on our own storage, where the source allows it, so a developer's site going down cannot break a listing.
- **Next round:** SEO/content: the 31 unfinished projects without an "Is it going ahead?" line, then listings without their own text.

## 29 Dec 2026, 21:35 UTC round: "Is it going ahead?" on the last listings
- **30 more unfinished projects have the line**: 149 of 150. Each names its source and date. The pipeline CSV and the chat use the same lines.
- **Corrected from sources** (`data/corrections/2026-12-29-is-it-going-ahead-2.json`): Surf House was called nearly finished, but the town's own July report has it at the foundation, so it is under construction now. Elle 2027 to 2028. Midtown Park 2028 to 2029. Sereno 76 to 88 homes, with 113 hotel rooms. 130 Biscayne (now "146 Biscayne"): newest plan 77 storeys, about 1,008 ft, 354 homes, 200 hotel rooms, given in the text; the filed 87 storeys and 414 homes stay in the fields.
- **Left without a line:** Smart Brickell II. A loan closed in December 2023 with delivery in late 2025, and nothing was found since. Its address is 258 SW 9th St, but its pin sits on the county's 243 to 259 lots across the street: check.
- **Sources disagree:** The Avenue Coral Gables (built 2025 against no proof of it; the county layer gives no year for its lot), One Twenty Signature (work begun against planned), Atelier (the developer says ground was broken, no permit seen), The Village at Coral Gables (finished against no certificate found).
- **New good sources:** Surfside Town Manager's reports (June and July 2026 have a table of every project and its stage; November has none), the county parcel layer in `scripts/county/years/q.py`, which answers live with the year built, and Citizen Portal for Bay Harbor Islands committee votes. Search in "extended" mode finds far more than "standard".
- Checks: 57 tests, 953 pages with 0 errors, four listings at 1440 and 390 with no page errors.
- **Research idea:** ask the county layer once a month for the year built on every unfinished Miami-Dade lot. The day one appears, that building is finished, and we would know before the guides do.
- **Next round:** towers or that monthly county check. Then listings without their own text.

## 30 Dec 2026, 00:36 UTC round: monthly county check, and four pins moved
- **New tool: `scripts/county/finished-check.py`.** Asks the county property layers for the year built on every unfinished project's lot. First run saved in `data/county-finished-check.csv` (150 projects). Run it at the start of each month (about 7 minutes) and compare: the day a new year appears, that building is finished. Today none of the 150 shows a new building.
- **It found four projects standing on a neighbour's finished building**, now moved to their own lots (`data/corrections/2026-12-30-four-pins.json`): Mr. C West Palm Beach (was on One City Plaza), W Pompano Beach (was on a 1970 condo, now the old beach parking lot), Rosewood Hillsboro Beach (was on a 1982 condo, now the ocean half of its site) and Sereno (was on a 1969 condo). The "nearest projects" distances were redone.
- **Five "Is it going ahead?" lines refreshed:** Bay Harbor Towers (early 2027), 9900 West, Sixth & Rio, Origin, The Avenue.
- **Not moved:** Armani/Casa Pompano. We stand on 1504 N Ocean Blvd (a 1964 condo). The empty lot at 1550, its address, is next door but only 79 by 31 m, too small for our two towers. Needs a source for the site.
- Checks: 57 tests, 953 pages with 0 errors, four listings at 1440 and 390 with no page errors.
- **Research idea:** joshsteinrealtor.com has a delivery tracker, first promised date against the date now. We have the dated reports to show the same on each listing: "first promised 2025, now 2028".
- **Next round:** towers (47 left without a hand-built model; Rosewood and Sereno now stand in the right place, so they can be built). Then the promised-against-now dates.

## 30 Dec 2026, 03:38 UTC round: tower batch 26
- **Four more hand-built towers** (134 of 177), `heroBatch26.ts`: Rosewood Hillsboro Beach (from February 2026 drone photos of the building at full height), Sereno, The Darwyn and Ella. Skyline pictures redrawn; The Darwyn's and Sereno's listing drawings and share cards too.
- **Limits:** Rosewood's lower sister building across the road is not drawn. Sereno follows the published first plan of 76 homes; no picture of the larger plan approved in May 2026 was found. The Darwyn's painted stripes are our own, not the mural in the rendering.
- Shared helpers moved to `arch/heroFaces.ts` (`heroKit.ts` is an older file with other helpers: do not mix them up).
- Small thing seen: on Sereno the "Floor 8" marker floats beside the tower, because the tower stands at one end of its lot. The viewer could take the tower's own middle.
- No usable outside picture found yet for Frida Kahlo, NoBe PARC and Vista Harbor. Alina (Boca Raton) has a good one and is next.
- Checks: 57 tests, 953 pages with 0 errors, three listings at 1440 and 390 with no page errors.
- **Research idea:** three.js r188 (December 2026) fades between near and far versions of a model, but only with its newer renderer. We already have near and far versions; a simple fade of our own would hide the jump on the map.
- **Next round:** SEO/content: first promised date against the date now, on the listings.

## 30 December 2026, 06:39 UTC round (Tal's question: "do we not have a tower for everything thats proposed?")

- Cause: the 3D city drew towers for homes on our own list only. The 114 other projects (offices, rentals, hotels, homes with no stated tenure) had models but showed only a name there; on Map and Satellite they were behind a switch that was off.
- Now 112 of them stand in the 3D city, switched on from the start in all three maps ("Other proposed towers: offices, rentals"). Not drawn: the one that is finished, and 635 S. Dixie Highway, which is Banyan Tree Residences West Palm Beach on our own list (same developer, 88 homes, same corner; source added).
- 78 pins moved onto their own lots with the county and state parcel registers, and models turned or slimmed to fit (`scripts/county/construction-lots.py`, `scripts/construction/lots.py --save`, then `models.py`). Before and after: `data/corrections/2026-12-30-construction-pins.json`. 3350 Biscayne had stood on 3333 Biscayne.
- Clicking one flies to the tower; search finds them; the switch also puts back what stands on their lots today. Not shown behind the home page headline until the map is used, nor on listing maps.
- Weak fits to look at some day: The HueHub, Arch Creek, Terrasse, Croissant Park, 125 N Birch (no lot found).
- Checks: types, 57 tests, 953 pages 0 errors, 1280 and 390 wide, Map view. First tower 2.2 s, tenth 2.6 s on a 10 Mbit line.
- Parked: first promised completion date against today's.
- Live look in the real city at 150 SW 7th Street (one billed opening, 13 of 60 this month): the towers stand on their lots.

## 30 December 2026, 09:41 UTC round: first finish date found against the date now
- **31 unfinished listings** say, under "Is it going ahead?", the first finish year we found, with the Florida YIMBY article and its date, and the year listed now (`src/lib/first-dates.ts`). The line disappears by itself if the date stops being later. Three new columns in the pipeline CSV; the chat knows it too. On purpose no ranking or "most delayed" page.
- **Left out:** Domus Brickell Center (the article is about the other Domus), La Maré (two phases, two dates), Shore Club and The Raleigh (hotel openings), Okan and Rivage (the magazine's own guess), Oasis Hallandale (whole site), Legacy and 42 Pine (no date now).
- Checks: types, 57 tests, 953 pages with 0 errors, one listing at 1440 and 390 with no page errors, CSV read back.
- **Research (CondoBlackBook, 17 December 2026):** names three projects we do not have: 14 ROC (Arts & Entertainment District, groundbreaking June 2026, 2028), Bayshore Point (Upper East Side, 2028), The Estate Residences Coral Gables (sales 2027). First check whether they are in `data/construction.json` under an address. It also has The Well Coconut Grove for late 2028, ORA for 2030, Pagani for winter 2028.
- **Next round:** towers (Alina Boca Raton first), or those three projects with their own sources.

## 30 December 2026, 13:00 UTC: news check, and GitHub access lost
- **Nothing can be pushed since about 10:00 UTC:** GitHub answers 403 and shows this session with read access only. Local commits wait. A request for push access was opened at 12:43 UTC and got no answer. No rounds were built at 11:10 or 12:43.
- Two stories written and checked, held in `data/news-held.json`: Mondrian South Beach (36 stories, 179 homes) and MiLine II ($84M loan). Only the photos are missing: Wikimedia answered 429, so wait before asking again.
- 14 ROC is on our list already (`14roc-miami`).

## 30 December 2026, 18:45 UTC round: Alina, Boca Raton, built by hand (135 of 177)
- `heroBatch27.ts` `createAlina`: six blocks round the garden, laid out from an aerial photo, with cream bays, tiled roofs, terraces with pergolas and glass canopies, after the listing's own photo. It had been three plain blocks. SPOT is the middle of the whole campus. The 3D city does not draw finished buildings; it shows on the listing, Map and Satellite. `hip` (tiled roof) moved to `heroFaces.ts`.
- Checks: types, 57 tests, 953 pages 0 errors, the listing at 1440 and 390 with no page errors.
- **Still no push access (403). Three commits wait.** Wikimedia still refuses us; the two news stories wait for photos.
- 15:43 UTC round built nothing.

## 30 December 2026, 21:47 UTC round: one missing project checked, held
- Still 403 on push, Wikimedia still 429. Nothing built that needs publishing.
- `data/new-listings-held.json`: Bayshore Point, Upper East Side (5 storeys, 20 homes, from $675,000, 2028) is ready to add. Not put in the database, so that the live site never shows a listing without its picture and map pin. The Estate Residences Coral Gables has no address or numbers yet.

## 31 December 2026, 00:48 UTC round: county check repaired
- Miami-Dade renamed the address field in its parcel layer (`TRUE_SITE_ADDR` is now `TRUE_SITE_ADDR_NO_UNIT`). `finished-check.py` and `construction-lots.py` would have failed in January; both fixed. A partial run (99 of 150 projects) matches the saved baseline, apart from Mr. C West Palm Beach, whose pin was moved on 30 December. `years/pull.py` still has the old name, and its parent-folio field is gone as well: rework before using it again.
- Bayshore Point now has its two lots and pin in `data/new-listings-held.json` (both vacant in the register). It still needs a permitted picture.
- Push still 403, Wikimedia still 429.

## 31 December 2026, 02:40 UTC: push access back
- The five waiting commits are published and checked live (first finish dates, Alina, county-check fix, held news and Bayshore Point notes).

## 31 December 2026, 03:49 UTC round: the site read as if it were 2 January 2027
- New `scripts/as-of-date.js` builds and serves the site on another date. Used it for all 953 pages: 0 errors. Listings, cards and guides already say "Originally due 2026" by themselves.
- Four places would still have called 2026 a future date, now fixed: comparison pages (table, answers and description: "was due in 2026 and is not listed as finished yet"), the home page's "skyline, year by year", the year links on the completing-in pages, and the chat's project list. Nothing changes until midnight on 31 December.
- The home page takes the year from the server, so a page kept over New Year does not break in the browser.
- Checks: types, 57 tests, 953 pages, nine pages at 1440 and three at 390 with no page errors.
- Photos for the two held stories: Wikimedia and Openverse still answer 429 to this workspace. Good candidate for the Mondrian story: File:Flamingo_South_Beach_apartments.jpg (public domain, neighbour on the same bayfront, 960 x 1280). Glenvar Heights has only File:Sunset_Drive.jpg.
- **Research idea:** in January, a short "finished in 2026" picture row on Move-in ready, from the finished statuses.
- **Next round:** towers (heights and shapes), then the held Bayshore Point listing once there is a picture.

## 31 December 2026, 06:50 UTC round: tower batch 28 (138 of 177)
- **Built by hand:** Vita at Grove Isle (half-ring traced from the finished building in an aerial photo), 2200 Brickell and Seven Park, `heroBatch28.ts`, from the listings' own renderings and aerials. Light versions 7,500 / 5,300 / 4,900 triangles.
- **Facing:** Vita 45 (the bay), 2200 Brickell 143 (Brickell Avenue), Seven Park 180 (its garden side; the bar runs along SE 7th Street to the north).
- **Vita's pin was wrong:** it stood by an older tower at the other end of the island, about 365 m away. Moved; before/after in `data/corrections/2026-12-31-vita-pin.json`.
- Skyline pictures redrawn, saved copy refreshed. Checks: types, 57 tests, 953 pages, three listings at 1440/390 with no page errors.
- **39 left without a hand-built model.** No outside view on the listing for The Avenue, The Well Coconut Grove, Alhambra Parc and Botanic; no picture at all for Silver Sands, Twenty-Nine Indian Creek, Indian Creek Residences, La Mare, Melia and Olin. Raffles Coconut Grove shows its top floors only. The Lincoln and Sixth & Rio have a small far view.
- **Research idea:** ROOV (Japan) lays train lines and hazard maps over the photorealistic city; we have rail lines and flood zones, so a flood-zone layer in the 3D city is worth a trial.
- **Next round:** SEO or content; then The Lincoln and Sixth & Rio models.
- **Seen live in Satellite view:** all three stand on their lots; Vita fits the shoreline. Its first new pin fell inside the older tower beside it and hid that tower in the map; the pin is now on the building itself. That last change is live but not looked at: Vercel's bot check refused the test browser (six loads in a row was too many; plain requests answer 200). Look once at Vita next round.

## 31 December 2026, 09:52 UTC round: six well-known towers get their own text
- **"The homes and the building"** written from dated sources for Bentley Residences, Waldorf Astoria Miami, Cipriani, Baccarat, The Perigon and 1428 Brickell (`listing-details.ts`, now 63 listings; the chat reads it too).
- **Baccarat was behind its own news story:** the listing still said 40th floor. It now says the tower reached 848 feet in December 2026.
- **Final heights:** Baccarat 848 ft (was 835), Cipriani 950 ft (was 925), in the database, the 3D models and the skyline pictures. Before/after: `data/corrections/2026-12-31-topped-out-heights.json`.
- **Vita checked live** in Satellite view: its three older neighbours are back and the picture matches the rendering.
- Checks: types, 57 tests, 953 pages, four listings at 1440/390, no page errors.
- Open: WLRN counts 360 condos at Waldorf Astoria, the developers 387 (kept).
- **Research:** nothing new worth building; competitors add building-by-building fee and rental guides, which we have.
- **Next round:** towers (The Lincoln, Sixth & Rio). Then text for Aman, Mandarin Oriental, Shell Bay, 888 Brickell, St. Regis Sunny Isles, Rivage: 113 listings left.

## 31 December 2026, 11:10 UTC: daily 3D map work (a function)
- **Direct sun by floor and side, in the 3D city.** Standing on a floor of a planned tower, the panel now gives June and December hours with clock times for the side being looked at. It changes with the floor slider and when turning. Shade comes from the planned and finished towers named on the map (their heights, within 1.2 km, taken as 32 m wide); other buildings are not counted, and the panel says so.
- `src/lib/sun.ts` holds the sun sums, moved out of `MiamiWorld.tsx` (the second map uses the same). New `tests/sun.test.ts`: 4 tests.
- Example, Cipriani facing east in December: about 3 hours on floor 3, 3.5 on floor 60.
- Checks on the fictional city: 1440 and 390, no page errors, three maps switch, one city request per visit as before; 61 tests, 953 pages. No live Google opening used: today 0 of 3, December 13 of 60.
- **Next (speed):** what else sits in the 445 KB before the city starts.

## 31 December 2026, 12:54 UTC round: tower batch 29 (140 of 177)
- **Built by hand:** The Lincoln Coconut Grove (faces 0, Lincoln Avenue; the slanting panels are on the SW 27th Avenue side) and Sixth & Rio (faces 270, Smoker Park; river end north), `heroBatch29.ts`, from the listings' own aerial renderings and photos of the lots before building. Light versions 3,300 / 5,100 triangles.
- Sixth & Rio: how far the south block reaches west is read from the lot and the rendering's perspective, not a plan.
- Checks: types, 61 tests, 953 pages, both listings at 1440/390, no page errors.
- **37 left.** None of them has a usable outside view on its listing; more towers now need new pictures or filed drawings. So the next tower rounds should improve older models instead.
- Noted: developer's 16 June 2026 release has Sixth & Rio finishing in November 2026; no proof of completion found, so it stays "nearly finished".
- **Research:** nothing new; Realtor.com's flood, fire and noise layers support trying a flood-zone layer in the 3D city.
- **Next round:** text for Aman, Mandarin Oriental, Shell Bay, 888 Brickell, St. Regis Sunny Isles, Rivage.

## 31 December 2026, 13:00 UTC: daily news check
- Published 4: SoMi Walk financing ($139.2M, Commercial Observer; TRD and SFBJ headlines say $108M, not readable), 616 Palm Beach County apartments ($160M, two loans), and the two held stories (Mondrian South Beach, MiLine II with the ZOM Chapter 11 note). 31 stories in the archive.
- Photos reused from our own free-licence set, with captions saying they are not the buildings: Wikimedia still answers 429. `data/news-held.json` now holds only Aragon Avenue.
- Firecrawl credits used: 0.

## 31 December 2026, 15:55 UTC round: seven more listings get their own text, and old numbers cleared out
- **"The homes and the building"** for Aman, both Mandarin Oriental towers, Shell Bay, 888 Brickell, St. Regis Sunny Isles and Rivage (70 listings now, 106 left).
- **Rivage had the wrong size:** 56 homes on 24 floors, not 88 on 25; height 275 feet from the architects. **Aman is sold out** (since 2021); it was still shown with a price.
- **Old numbers in other text fields:** a listing keeps its numbers in four places (description, longDescription, faqJson, metaDescription). Seven listings had been corrected in one and not the others, among them this morning's Baccarat and Cipriani heights. All fixed. New `scripts/text-vs-facts.mjs` finds these; run it after every change of floors, homes or height.
- Before/after: `data/corrections/2026-12-31-rivage-aman.json`. Checks: types, 61 tests, 957 pages, four listings at 1440/390, no page errors.
- 888 Brickell: the developer's own page says "under construction"; no report of a start found, so the status is unchanged.
- **Research idea:** a January page on what 2027 holds for condo buyers, from our pipeline numbers (homes due, homes unsold where published).
- **Next round:** improve older tower models; then text for the next six.

## 31 December 2026, 18:56 UTC round: older tower models looked at again, Waldorf Astoria rebuilt on the outside
- Looked at the first 20 hand-built models beside their listing pictures. **Waldorf Astoria** (the first one, now Miami's tallest building) stood out: its cubes read as white panels. It now wears bronze-grey glass with a fine pale grid, scattered darker balconies and a few lit windows; same cubes, positions and height. 12,800 to 30,000 triangles, below most others. Skyline picture redrawn.
- The other 19 read well. Many listing pictures show only a base or an interior, so they cannot be checked further without a new source.
- Checks: types, 61 tests, 957 pages, the listing at 1440/390, no page errors.
- **Research:** nothing new in Google's or Mapbox's release pages that we need.
- **Next round:** text for the next six listings; then models from batches 5 to 10.

## 31 December 2026, 21:57 UTC round: text for six more listings
- **"The homes and the building"** for Six Fisher Island, The Delmore, South Flagler House, Shore Club, Four Seasons Coconut Grove and Villa Miami (76 listings now, 100 left).
- **Two status lines were too vague and are now dated:** South Flagler House reached full height in November 2025, Shore Club by December 2026.
- The Delmore's text says plainly that work was reported halted and no homes sold (Insurance Business, 23 June 2026). Villa Miami's says the dock, floating pool and helipad still needed permits in the developer's own fact sheet.
- Sources disagree on: homes in Shore Club's Cromwell building (4 or 6, left out), Villa Miami's number of homes on the Terra page (49; all newer reports say 70). No database change.
- Checks: types, 61 tests, 957 pages, all six listings at 1440/390, no page errors.
- **Next round:** tower models from batches 5 to 10; then the January page on what 2027 holds for condo buyers.

## 1 January 2027, 00:58 UTC round: tower models from batches 5 to 10 looked at again
- All 30 set beside their listing pictures. Three did not match and were redone; same height, position and facing:
  - **Mandarin Oriental West Palm Beach:** the two halves now open out toward the top and share one thick crown that dips where they meet; thinner terraces with darker glass between.
  - **Ritz-Carlton Pompano Beach:** both buildings had a white grid; now smooth blue glass fronts with balconies at the corners.
  - **Shorecrest West Palm Beach:** was balconies all round; now tall flush glass bays with two columns of set-back balconies, and an all-glass end.
- The other 27 read well, or their listing picture shows only an interior or a base and cannot settle it. Triangles 16,000 to 37,000 full, 3,300 to 4,900 light. Skyline pictures redrawn.
- **Research:** four Miami agents' sites have published 2027 outlooks (Haute Residence ranks 15 buildings due in 2027; miamibeachrealestateblog has a pipeline report). Ours can be better with live counts: homes due in 2027 by area, sourced status of each, and what closings mean for a buyer.
- Checks: types, 61 tests, 957 pages, the three listings at 1440/390, no page errors.
- **Next round:** the 2027 page.

## 1 January 2027, 03:59 UTC round: the 2027 page
- We already had /new-condos/completing/2027, so it was made better instead of starting a rival page. Title, heading and address unchanged. 2029 and 2030 get the same.
- **New on it:** how far along each building is (19 of 44 at full height, 22 started, 3 with no report of a start), each with the last report and its source; homes planned (6,165) and homes per area; five plain points for someone buying in a building due that year, built from our sourced guides.
- `atFullHeight` in src/lib/progress.ts reads the report ("near its full height" does not count); test added (62 pass). Projects whose work stopped are not grouped or named there; their own page says it.
- **Research:** Haute Residence's 2027 list covers 11 towers and was last touched in December. Ours covers 44 with a source for each. Idea: the same progress groups on the larger area pages.
- **Next round:** outreach check (replies in Gmail), then tower models or the next six listing texts.

## 1 January 2027, 07:00 UTC round: tower models from batches 11 to 19 looked at again
- All 46 set beside their listing pictures. Three did not match well and were improved; same height, position and facing:
  - **Surf House at The Surf Club:** the arches between the columns, its best-known feature, now show from a distance; columns moved nearer the slab edge, warmer stone, darker glass behind. The far-away version has them too.
  - **Six Fisher Island:** was pale; now bronze-brown frames, wider terraces, tall blue glass bays and a dark cornice.
  - **Ritz-Carlton Residences Fort Lauderdale Beach:** darker set-back balconies, blue glass rails, thinner white frames round the sliding glass bays.
- The rest read well, or their listing picture shows only an interior or a detail. St. Regis Bahia Mar has no listing picture to compare.
- **Research:** the 3D tools now sold to developers let a buyer click one home in the building and see its plan, price and view. We have floor views and sun; click-a-home needs unit plans from developers, so it waits on the floor-plan requests.
- Checks: types, 62 tests, 957 pages, the three listings at 1440/390, no page errors.
- **Next round:** text for the next six listings (Surf House has none yet), then batches 20 to 27.

## 1 January 2027, 10:01 UTC round: text for six more listings
- **"The homes and the building"** for Surf House, Casa Cipriani Miami Beach, Ocean House Surfside, Surf Row, Kempinski Residences and Faena Residences. 82 listings have it now; 76 unfinished projects are left.
- Sources disagree on: Kempinski's finish (end of 2029, or early 2030 on its own website; the text gives both); Surf House's homes (17, 16 or 19; kept 17); Faena's homes (434 or 440; kept the newer 434). No database change.
- **To watch:** Surf House is listed for 2027 everywhere, but the town said in July 2026 that the foundation was only being closed. Recheck with the next Surfside town manager's report.
- Research: that town report is monthly and names every Surfside project, so it is a good free source for status lines. Check it each month.
- Checks: types, 62 tests, 957 pages, all six at 1440/390, no page errors.
- **Next round:** tower models from batches 20 to 27, or flood zones in the 3D city.

## 1 January 2027, 11:10 UTC: daily 3D map work, speed
- **Found:** on the 3D map page, things nobody had asked for were fetched in the same moments as the city: eight to eleven other pages (Next.js fetches every visible menu link ahead) and the big picture in the footer, far below the map.
- **Changed:** header links on the map pages are fetched ahead only once the header is pointed at or focused; links under the map not at all; the footer picture waits until the reader is 500 px away (`LateImg.tsx`, every page).
- **Before and after**, same test (all data that arrives before the city is asked for, fictional city, middle of 5 runs, building file left out): 1440 wide at 3 Mbit 3.3 → 2.1 s and 1,043 → 545 KB; at 10 Mbit 1.4 → 1.1 s. 390 wide at 3 Mbit 2.4 → 2.1 s and 681 → 545 KB; at 10 Mbit no real change (1.04 → 1.00 s). First tower at 3 Mbit 3.8 → 2.8 s (single run each).
- Checks: types, 62 tests, 957 pages, maps switch, header links work and are fetched on pointing, footer picture appears on scroll at both widths, no page errors. No Google opening used; billed requests per visit unchanged.
- **Next (functions):** the "circle this tower" item in MAP-DAILY.md looks done on the Map view ("Circle the building"); check the 3D city, then keyboard control. **Next (speed):** styles are 54 KB before the city; the same early fetching happens behind the home page's city.

## 1 January 2027, 13:00 UTC: daily news check
- **Published:** judge approves $29.7M sale of the closed Sixty Sixty Resort, Miami Beach (condo-hotel; buyers plan to end the association). **Updated and corrected:** the Seaquarium lease story said the lease rights had been bought; the sale has not closed, its deadline moved to 1 March 2027, and an amended lawsuit was filed.
- **Held:** Alton Cutler Bay, 330 apartments in Princeton (no permitted photo; Wikimedia still answers 429). Facts and the wanted photo are in data/news-held.json.
- The Real Deal's daily deal pages and Bisnow's index could not be read today. Firecrawl: 3 credits.
- Recheck: Sixty Sixty closing (due 15 Jan), Seaquarium appeal deadline (19 Jan) and closing (1 March).

## 1 January 2027, 13:02 UTC round: last tower batches looked at again
- Batches 1 to 4, 20 to 27 and the first hand-built towers (58) set beside their listing pictures. With the earlier rounds every hand-built tower has now had this second look. Two were improved, colours and details only; shape, height, position and facing unchanged:
  - **Faena Residences:** was too dark; outer faces now silver-blue glass, the sides toward the gap a lighter bronze, and the amenity floors and bridge pale warm white instead of gold.
  - **Delano Residences:** the black-and-white balcony strips looked like a ladder; now glass-coloured, with the dark bronze line along the building's edge.
- Many listing pictures show only an interior or a detail, so those towers could not be settled from them.
- **Research:** Mapbox GL JS can now be loaded as modules (`mapbox-gl/esm`, 3.32 and later; we are on 3.34), up to 27% less code. Worth trying in the next map speed round for the Map and Satellite views and the area maps.
- **Found on the way and fixed:** eleven listings still gave an old completion year in their written text and questions (Faena said 2029, its facts 2030). The text now matches the sourced year; list in data/corrections/2027-01-01-completion-years-in-text.json. `scripts/text-vs-facts.mjs` checks years too now. Faena's "from $6.9M" is right: it is for the homes left (CondoBlackBook, December 2026).
- Checks: types, 62 tests, 958 pages, both listings at 1440/390, no page errors.
- **Next round:** content or SEO: text for the next six listings.

## 1 January 2027, 16:09 UTC round: text for six more listings
- **"The homes and the building"** for Pagani, Rosewood Hillsboro Beach, The Raleigh, Waldorf Astoria Pompano Beach, Andare and Delano. 88 listings have it now; 70 unfinished projects are left.
- Left out because sources disagree: Andare's bedroom range (2 to 4, or 1 to 5) and Delano's height (850 or about 985 feet in our facts). No database change.
- **Recheck:** The Raleigh's design vote at the historic preservation board (early 2027).
- **Research:** Haute Residence prints a monthly calendar of South Florida board votes. Ours could list the votes that touch projects on this site, from the cities' own agendas.
- Checks: types, 62 tests, 958 pages, all six at 1440/390, no page errors.
- **Next round:** towers still without a hand-built model, or the upcoming-votes list.

## 1 January 2027, 19:10 UTC round: Ziggurat built by hand
- **Ziggurat, Coconut Grove** (`heroBatch30.ts`): the five-story office block of coral-stone piers and planted terraces at Grand Avenue and Matilda Street, and the three-story house of 18 homes along Florida Avenue facing Kirk Munroe Park, round a garden court. From the developer's five published views on the listing and an aerial photo. The old pin had it on the east edge of the lot; the model now stands on the middle of the 1.7-acre block. Heights are not published, so the model uses ordinary floor heights. 26,400 triangles, 7,100 light.
- Where the two buildings stand: the developer says the homes overlook the park (north), and the press pictures are named for their street corners.
- 35 projects are still without a hand-built model. Of those with a good outside picture only La Baia, Arbor and Alana are left, all finished, so the 3D city already shows the real buildings.
- **Research:** RehubMiami's Ziggurat guide gives sold share by date. It dated the groundbreaking to 23 February 2026; PROFILEmiami confirms it, so our page now says February, not January.
- Checks: types, 62 tests, 958 pages, no page errors.
- **Next round:** content: text for the next six listings.

## 1 January 2027, 22:11 UTC round: text for six more listings
- **"The homes and the building"** for The Links Estates, Shorecrest, 9900 West, Riva Residenze, Glass House Boca Raton and 619 Brickell by Nobu. 94 listings have it now; about 63 unfinished projects are left.
- **Prices with a source:** Riva from $3.5M (Traded, August 2025; no sourced price was shown before), Glass House from $3.8M for the homes still for sale (Mann Report, November 2026; was $2.7M).
- **Wrong place names fixed in the database text:** both Fisher Island listings said Key Biscayne, Waldorf Astoria Pompano said Fort Lauderdale. Record: data/corrections/2027-01-01-place-names-in-text.json. `scripts/text-vs-facts.mjs` now checks the place name too.
- Checked: about 100 listings still hold an old unsourced starting price in their database text. None of it reaches a page or the chat (`withoutPrices` and `honest` in sourced.ts), so it was left alone.
- Recheck: 9900 West's certificate of occupancy; whether Riva has started; 619 Brickell's start in spring 2027.
- **Research:** Million Luxury compares projects by when each deposit falls due. We hold sourced deposit plans for some projects, so a "what you pay and when" line for a chosen price could go on the compare pages.
- Checks: types, 62 tests, 958 pages, seven listings at 1440/390, no page errors.
- **Next round:** something other than listing text: the deposit dates idea on the compare pages, or the city-votes list.

## 2 January 2027, 01:13 UTC round: deposit plans for 36 projects
- **Deposit plans with a source went from 3 to 36** (src/lib/deposits.ts): each payment, when it is due, the source and its date. They show on the listing ("What you pay, and when"), in the compare tool with dollar amounts, as a "Deposits" line on comparison pages and in the chat.
- **New page /miami-condo-deposit-schedules:** every plan side by side, grouped by the share paid before closing, with the amount at the starting price. In the sitemap, llms.txt, footer, new condos page and the deposit guide. Most common total: 40%.
- Listings without a sourced price now show the plan in percentages.
- Sources: duPont Registry Realty, Gaby Fruch Team (dated pages), WIRE Miami, The Alvarez Group, Luxury Folio, In Miami Real Estate, South Florida Agent Magazine. Left out: Atelier and Frida Kahlo (sources disagree), Mercedes-Benz Places (work stopped). Notes show where two sources differ (619 Brickell, Tropic, Olara).
- Test added: every plan adds up to 100% and names a link and a date.
- **Research / next batch:** the English index at gabyfruchteam.com/en/pre-construction/ still has plans to read for Ponce Park, The Standard Brickell, Viceroy Aventura, Edge House, Elle, Hub, Ella, Palma, 1428 Brickell, JEM, St. Regis Brickell, ONE W12, Season One, Parkside (too many fetches this round; fetch the index first). Its pages also give dated starting prices for listings that have none: Vista Harbor $590,000, Waldorf Astoria Miami $1,000,000, 888 Brickell $1,600,000.
- **Next round:** that second batch of deposit plans, or the city-votes list.

## 2 January 2027, 04:15 UTC round: deposit plans, second batch
- **58 projects now have a sourced deposit plan** (was 36). Added: 1428 Brickell, St. Regis Brickell, Baccarat, Mandarin Oriental on Brickell Key and in West Palm Beach, Pagani, Edge House (the developer's own fact sheet), Ponce Park, The Standard Brickell, Viceroy Aventura and Fort Lauderdale, Palma, Ella, JEM, Parkside, ONE W12, Rivage, South Flagler House, Four Seasons Coconut Grove, Armani Casa Pompano, Mr. C West Palm Beach, Andare.
- **Vista Harbor** has a sourced starting price for the first time: $590,000, a studio.
- Still none found: EDITION Edgewater and Villa Miami (their pages say to ask), 888 Brickell (on request), Smart Brickell III (page does not say which tower), Hub, Season One, Elle.
- Note: pages must come up in a search before they can be opened; search the site by project name first.
- Checks: types, 63 tests, 959 pages, 1440/390, no page errors.
- **Research idea:** Haute Living answers "what happens to my deposit if the building is delayed?" Our buyer-rights page covers the law but has no section under that question. Add one from sections 718.202 and 718.503 and the federal two-year rule.
- **Next round:** that section, or the city-votes list.

## 2 January 2027, 07:16 UTC round: deposits when a building is late or cancelled
- New section and two questions on /florida-condo-buyer-rights#late-or-cancelled. Key point: a late building does not by itself get a deposit back; the contract's wording decides. Sources: Florida Statutes 718.202, 718.504, 718.506; Parque Towers v. Pilac (January 17, 2024) and Pilac v. Parque Towers (October 14, 2026), Third District Court of Appeal; 15 U.S.C. 1702.
- Linked from each listing's dates section, the deposit schedules page and llms.txt. General information only; a Florida lawyer has not reviewed it (same open item as the price and deposit wording).
- Recheck: what the trial court decides after the October 2026 ruling.
- Checks: types, 63 tests, 959 pages, 1440/390, no page errors.
- **Research:** nothing new found in Mapbox releases; the smaller "modular" Mapbox build (up to 27% less code) is still the best speed idea for the daily map work.
- **Next round:** the city-votes list, or text for six more listings.

## 2 January 2027, 07:55 UTC: weekly blog posts (Tal asked)
- One new post every Friday from now on: scheduled task "Weekly blog post", runbook and topic list in docs/BLOG-WEEKLY.md.
- First one is up: /blog/miami-new-condo-update-january-2027. The blog had nothing new since 11 December.
- /blog cards for the 15 guides that rewrite themselves from the listings now show "Updated <date>", as the posts already did, instead of 21 November.

## 2 January 2027, 10:17 UTC round: text for six much-searched listings
- **"The homes and the building"** for EDITION Edgewater, ORA by Casa Tua, LOFTY Brickell, Okan Tower, JEM and Cove Miami. 100 listings have it now; 57 unfinished projects are left.
- **LOFTY:** sourced price and dates for the first time (seven penthouses left, $2.4M to $3.5M, June 2026; delivery August 2027). **JEM:** newer progress line. Useful finds for buyers: JEM's condos sit above about 530 rental apartments; Okan's 236 suites are run by Hilton.
- Sources disagree, said on the page: JEM 259 or 273 condos; Okan starting prices.
- Recheck: Okan full height (expected late 2026 to early 2027), ORA and EDITION groundbreaking (first quarter 2027), JEM tower progress.
- **Research:** buyers ask agents for monthly fees and few projects publish them. Cove's listed homes show real figures. A "published monthly fees" line on listings, with source and date, would be new; also feeds the condo-fee blog post.
- Checks: types, 63 tests, 960 pages, six listings at 1440/390, no page errors.
- **Next round:** something other than listing text: tower realism, or the city-votes list.

## 2 January 2027, 11:10 UTC: daily 3D map work (functions): keyboard control
- The 3D city can be used without a mouse: before, Tab skipped it and no key moved it; now Tab reaches it (6th stop on /miami-3d) and arrows, Shift + arrows, + and −, Enter and Esc work, also from a floor. A short hint and a clear outline show only for people using the keyboard. Same on the home page and on listings.
- Turning goes the same way round as on Map and Satellite.
- Checked on the fictional city at 1200 and 390: one map opening per visit as before, the page does not scroll, no errors. 960 pages pass. Google openings by us: 0 today, 0 in January.
- "Circle this tower" on the list turned out to be built already (Fly around).
- **Next map day (speed):** the 54 KB of styles loaded before the city, or the modular Mapbox build.

## 2 January 2027, 13:00 UTC: daily news check
- **Published:** two Miami-Dade school sites (Little River, North Bay Village) pitched for 1,178 homes on 99-year leases; school board review 13 January.
- **Held:** four warehouses on Beckman Coulter's 49-acre Kendall campus (no permitted photo). Facts in data/news-held.json.
- **Photos:** Wikimedia answered 429 twice and Openverse's free limit was used up, so the school story uses the Edgewater photo we already hold, labelled as such. Better one when Wikimedia answers: "North Bay Village 20100813.jpg" (Averette, CC BY 3.0).
- **Fixed on the way:** the dark "Following new development in Miami?" box under every news story had dark text on dark green; it is readable now.
- The Real Deal's pages could not be read; Business Journal articles only as previews. Firecrawl: 4 credits today. Checks: 63 tests, 961 pages, no errors.
- **Recheck:** school board vote on 13 January.

## 2 January 2027, 13:18 UTC round: city votes to watch
- **New section /miami-condo-pipeline#votes** (`src/lib/votes.ts`): nine large projects waiting for a city decision (who decides, when, what, source) and five decided since October. Dated lines leave the page by themselves once the day has passed. On phones each row is one block. Also in the FAQ data, llms.txt, the chat's links and on /news.
- **Two listings corrected, our progress line was wrong or old:** The Raleigh's larger plan is NOT approved yet (first vote in October, final vote moved to the first commission meeting of 2027, which the city's list gives as 3 February); 619 Brickell got its second historic-board approval on 3 November, 6 to 1.
- Good sources: miamibeachagenda.com (Miami Beach agendas, item by item; a board's page must be opened from a search result first), apps.miami.gov/Calendar/publicmeetings.aspx (City of Miami dates), coralgablestoday.com.
- **Recheck (results go to DECIDED):** HPB 12 Jan (is the Stanton moved to 9 Feb? then shorten its line), school board 13 Jan, Raleigh 3 Feb, Stanton 9 Feb. Not read yet: Miami Beach Planning Board 5 Jan (11 items), Design Review Board 14 Jan (13 items), City of Miami HEPB 5 Jan and UDRB 20 Jan agendas.
- **Research:** the December CondoBlackBook page lists condos we do not have: a 55-story tower at 419 NE 19th Street (285 homes, approved), 14 ROC, a 12-story condo at 1008 East Ponce de Leon, 1771 West Avenue. Check them against All construction. The Downtown authority's 3D pipeline map is the only other 3D approvals tracker found.
- Checks: types, 65 tests, 961 pages, 1440/390, no page errors.
- **Next round:** those missing condos, or tower realism.

## 2 January 2027, 16:19 UTC round: four projects added to All construction
- **Correction to the last round:** 419 NE 19th Street, 1008 East Ponce, B Residences and the Stanton were already on All construction, and 14ROC is a listing. Search data/construction.json and the projects table by address before calling something missing.
- **Added, with sources, a page, a map tower and a picture each (118 in the list):** the Mondrian site (1100 West Avenue), 1771 West Avenue, Mr. C Residences Boca Raton, Portofino Hollywood. Towers are the plain illustration block, standing on the county's or state's own lots. The Stanton and B Residences were brought up to date; the city-votes table now links to these pages.
- **Sources disagree:** Mondrian height 519 ft (Commercial Observer, used) or 552 ft (Floridian Development, shown beside it), and 179 or 180 homes; rental per Commercial Observer. Portofino's August to October reports (30 storeys, 126 condos and 84 rentals) replace the spring plan of 27 storeys and 111 condos. Mr. C: from $1.7M in January, $2.2M in October.
- New pins only: fit one entry with the functions in scripts/construction/lots.py and do not rerun `--save` for all, which would nudge the other 114. Hollywood and Boca lots come from the state's parcel layer; search it by map box, address searches fail.
- **Research:** the monthly CondoBlackBook pages remain the best competitor list; January's is not out yet.
- Checks: types, 65 tests, 965 pages, 1440/390, no page errors.
- **Next round:** tower realism (Portofino and the Mondrian tower have published designs), or a full listing for Mr. C Residences Boca Raton, which is on sale and half sold (needs the developer's own site and a permitted picture).
