# Status sweep, 11 Dec 2026

Changed in the projects table after checking each against a dated source. Before → after.

## Marked Completed
- district-225: Near completion 2025 → Completed 2025. BH Group project page: "100% sold out and completed". https://www.bhgroupmiami.com/projects/district-225/
- the-crosby-miami-worldcenter: Near completion 2025 → Completed 2025. Described as a completed building and operating as The Crosby by Nomada (2026). https://www.rehubmiami.com/blog/crosby-miami-worldcenter-guide
- viceroy-brickell-residences: Near completion 2026 → Completed 2026. Florida YIMBY, 6 May 2026: construction complete, residents moving in (cited in) https://www.rehubmiami.com/blog/viceroy-residences-brickell-guide
- e11even-hotel-and-residences: Near completion 2026 → Completed 2026. Closings began Feb 2026; TCO May 2026. https://www.miamicondoinvestments.com/miami-news/e11even-hotel-residences-closings-start-this-month
- oasis-hallandale (west tower): Near completion 2026 → Completed 2026. Florida YIMBY, Aug 2026: full TCO issued, closings begun. https://floridayimby.com/2026/08/full-tco-issued-for-oasis-hallandales-west-tower-as-closings-begin.html
- the-well-bay-harbor-islands: Under construction 2026 → Completed 2026. CoStar: condos opened; closed sales May and June 2026. https://www.costar.com/article/743388635/new-york-based-wellness-company-opens-its-first-branded-condos-in-miami-area-island-town

## Marked Near completion (topped out)
- 9900-west: Under construction → Near completion, 2026. Topped off Dec 2025; developer: move-in Q4 2026. https://www.instagram.com/9900west/
- surf-house-at-the-surf-club: Under construction 2026 → Near completion 2027. Contractor: topped out, completion slated for 2027. https://www.instagram.com/p/DWy9uqFjfsG/
- bay-harbor-towers: Under construction 2026 → Near completion 2027. Topped off 18 Nov 2025; developer site: delivering early 2027. https://bayharbortowers.com/

## Dates and prices
- millux-place-miami: 2026 → 2027. https://www.miamicondoinvestments.com/millux-place-miami-condos
- 42-pine, smart-brickell-ii: passed 2025/2026 dates → TBD (topped out, no CO or closings found as of Oct 2026).
- delano-residences-miami: Pre-launch, from $900K → Pre-construction, from $800K (sales launched March 2026). https://southfloridaagentmagazine.com/2026/03/09/delano-supertall-sales/
- viceroy-residences-fort-lauderdale: from $600K → from $715K (developer availability page). https://viceroyfortlauderdale.com/availability/

## Area
- waldorf-astoria-pompano-beach: Fort Lauderdale → Pompano Beach (1350 S Ocean Blvd is in Pompano Beach).

## Left as they were (evidence too thin), to recheck
- indian-creek-residences-and-yacht-club, the-avenue-coral-gables, the-ritz-carlton-residences-pompano-beach: likely finished, but only broker, MLS or Instagram sources. A county records check would settle them.
- the-village-at-coral-gables, sixth-and-rio, 600-miami-worldcenter, origin-residences, la-mare-bay-harbor-islands, la-baia-bay-harbor: no CO found; kept.
- the-links-estates and the-residences-at-six-fisher-island are on Fisher Island but filed under Key Biscayne; there is no Fisher Island area yet. Needs a new area (Tal's call).

Descriptions and meta descriptions had their status word ("nearly finished", "under-construction") updated to match.

# Photos and blog, 11 Dec 2026 (afternoon)

## Photos and floor plans from other brokers' sites removed
47 listings had their main image, gallery or floor plans loaded from broker or listing sites (miamiresidential.com, miamicondoinvestments.com, condoblackbook.com, manhattanmiami.com, newconstructioncondomiami.com, miamiresidence.com, condosandcondos.com and others, including a tracking link and an MLS unit photo). Those images were taken out; images in our own storage and on developers' own sites stay. Listings left with no photo lead with the 3D tower instead (existing ListingHero behaviour).
Backup of every changed row: table backup_project_images_20261211 (id, slug, mainImageUrl, images). To undo one: update projects p set "mainImageUrl"=b."mainImageUrl", images=b.images from backup_project_images_20261211 b where b.id=p.id and p.slug='...'.
Listings now without photos, to source official renders for: alchemy-wynwood-residences, atelier-residences-miami, casa-cipriani-miami-beach, colette-residences, domus-brickell-park, flow-house-miami, frida-kahlo-wynwood-residences, indian-creek-residences-and-yacht-club, la-mare-bay-harbor-islands, melia-residences-miami, ombelle-residences, sereno-fort-lauderdale, smart-brickell-ii, the-cloud-one-hotel-and-residences, the-links-estates, twenty-nine-indian-creek, villa-valencia, villa17, visions-at-brickell-station, vista-harbor-residences-and-yacht-club.

## Blog
- 20 posts written on 29 Mar 2026 showed invented Jan-Apr dates; they now show 29 Mar 2026.
- Their excerpts were "---" (the list pulled a raw paragraph with link markup); excerpts now use each post's planned summary. Stray "**" removed from their meta titles and descriptions.
- The three 2026 area round-ups (Brickell, Miami Beach, Downtown and Edgewater) are unpublished and redirect to the 2027 versions.
- Backup: table backup_blog_posts_20261211 (slug, title, excerpt, publishedAt).
- Still to refresh for 2027: buyer's guide, market report, Sunny Isles round-up and the other evergreen posts that say "2026".

## 2027 posts (11 Dec, evening)
- New: /blog/pre-construction-condos-miami-2027-buyers-guide and /blog/miami-condo-market-report-2027 (every figure and legal rule cited inline; written from the 2025 Florida Statutes, MIAMI REALTORS releases, Freddie Mac PMMS of 10 Dec 2026).
- Retired (unpublished, kept in the table) and redirected: 2026 buyer's guide → 2027 guide; 2026 market report → 2027 report; Sunny Isles 2026 round-up → /new-condos-sunny-isles-beach.
