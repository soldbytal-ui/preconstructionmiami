# SEO and AI-search audit: preconstructionmiami.net

> **28 Dec 2026:** keyword gap closed: "condo SIRS / reserve study lookup" (`/condo-reserve-studies`, state data, 2,082 buildings). Ten listings with a status or completion year that contradicted their sourced timeline corrected. Crawl: 950 pages, 0 errors.

Audit date: November 20, 2026. Method: every URL in the sitemap (359) plus three extra pages was fetched from the live site and checked for status, title, description, canonical, headings, structured data, word count, image alt text and internal links. Scores are my judgement against that crawl, not a third-party tool's.

**Update, December 25, 2026 (year change).** 866 pages checked on a local build of the live data: 0 errors, 0 warnings. The 15 list guides ("All 25 Compared", "Under $500K", "Tallest") had been frozen since November 21; they are now written from the live listings on every build, with titles, counts, dates and sitemap dates to match. Content quality moves from 80 to 84 by my judgement; the other scores below are unchanged and were not re-measured.

**Update, December 26, 2026 (area content).** 23 area pages gained a "Property tax in ..." section with the city's 2026 rate, the bill on $1 million of taxable value and its rank among 20 cities. 873 pages checked on a local build: 0 errors, 0 warnings. Content quality 84 → 85 by my judgement; other scores not re-measured.

**Update, December 27, 2026 (older guides).** Three guides with wrong or unsourced project facts were rewritten from the listings and named sources, with tables that follow the listings. 873 pages checked on a local build: 0 errors, 0 warnings. Content quality 85 → 86 by my judgement; other scores not re-measured.

**Update, December 27, 2026, second round.** Four more old guides rewritten from named sources (HOA fees, developers, how to buy, three areas compared). Content quality 86 → 88 by my judgement; other scores not re-measured. Left to do: deposit guide, financing guide, 2026 market report.

**Update, December 27, 2026, third round.** Deposit, financing and foreign buyers guides corrected from named sources. Every guide open to readers has now been checked by eye since December 11. Content quality 88 → 89 by my judgement. Open: starting prices on listings and the 2027 lists often have no recorded source.

**Update, December 27, 2026, fourth round (coverage gaps).** Our listings were compared with four competitor lists. Five missing condos plus two other towers were added to All construction with sources, and that page now opens with a table of condos just announced or new to the market. 882 pages checked on a local build: 0 errors. No score change.


## Update, 2 January 2027 (13:18 UTC): question gap
The pipeline page now answers "Which Miami projects are waiting for a city vote?" with dates, deciders and sources, and FAQ data. Two listings' approval status corrected. Scores unchanged.

## Update, 2 January 2027 (10:17 UTC): thin content
Sourced write-ups on six much-searched listings (100 in total). Scores unchanged.

## Update, 2 January 2027 (07:16 UTC): question gap
The buyer-rights guide now answers "What happens to my deposit if the condo is delayed?" and "...if the project is cancelled?", with statutes, two appeals court rulings and FAQ data. Linked from every listing's dates section and the deposit schedules page. Scores unchanged.

## Update, 2 January 2027 (01:13 UTC): keyword gap
New page for "Miami condo deposit schedule" searches: /miami-condo-deposit-schedules, 36 sourced plans with FAQ, ItemList and breadcrumb data. Linked from the footer, listings, new condos page and the deposit guide. Scores unchanged.

## Update, 1 January 2027 (22:11 UTC): thin content
Sourced write-ups on six more listings (94 in total). Place names in the text of three listings corrected and now checked by script. Scores unchanged.

## Update, 29 December 2026 (evening)

Thin or template content: 149 of 150 unfinished listings now answer "Is it going ahead?" with a named, dated source (119 before). Five listings corrected from sources. No titles, headings, addresses or structured data types changed. Scores unchanged until the next full audit.

## Update, 31 December 2026

Freshness at the year change: all 953 pages built and read as if it were 2 January 2027. Four places that would have presented 2026 as a future date were fixed. No titles, headings, addresses or structured data types changed. Scores unchanged.

## Update, 31 December 2026 (content)

Six high-demand listings gained original, dated and sourced text; two published heights corrected. 113 unfinished or recent listings still rely on the standard description. Scores unchanged.

## Update, 31 December 2026 (content, second batch)

Seven more listings gained original, dated text. FAQ answers and search descriptions on seven listings contradicted the page; all now match, with a script to catch it. Scores unchanged.

## Scores

| Area | Before | After fixes | Notes |
|---|---|---|---|
| Structured data | 70 | 88 | Developer pages had only breadcrumbs; area pages lacked a page-level type |
| Titles and descriptions | 72 | 90 | Stale counts and prices in descriptions; a few over-length titles |
| AI discoverability | 80 | 90 | llms.txt and crawler rules were already good; pages lacked plain stated facts |
| Content quality | 55 | 80 | 131 developer pages were thin; 143 listings used template wording |
| Technical | 88 | 92 | All 362 URLs returned 200; canonicals consistent; www and http redirect correctly |
| Indexation | 85 | 92 | One empty area page and empty developer pages were indexable |

## What was already right

- Every sitemap URL returned 200. No broken pages, no redirect chains.
- Every page has one H1, a canonical URL and an Open Graph image.
- All 172 listings carry RealEstateListing, BreadcrumbList and FAQPage data.
- robots.txt allows the main AI crawlers; llms.txt and llms-full.txt exist and list every project.

## Issues found and what was done

### Fixed in this pass

1. **Area pages stated stale or unsourced numbers.** Descriptions said things like "Browse 24+ condos in Brickell" (there are 29) and "from $500K to $50M+". The pages also showed an "average price by unit type" table whose figures had no source. Titles, descriptions, the opening summary, a full comparison table and the questions on each area page are now generated from the live listings, so they cannot drift. The unsourced average-price table is removed.
2. **Area prose contained unsourced price claims and one outdated name.** Ten sentences such as "prices 40-50% below Miami Beach" were removed, and "AmericanAirlines Arena" is now "Kaseya Center".
3. **Developer pages were thin (median 85 words) with no organisation data.** Each now has a facts summary, a comparison table of its projects, questions answered from the data, and Organization, ItemList and FAQPage structured data. A single firm's page now also gathers the projects it builds with partners (Related Group goes from 3 projects to 19).
4. **Listing descriptions in search results could be stale.** They were read from stored text written months ago (Okan Tower still said 70 storeys after the listing was corrected to 72). Search descriptions are now built from the listing's own fields. Four listings whose body text disagreed with their own storey or unit count were corrected.
5. **Empty pages were indexable.** The Palm Beach area page has no projects; it is now excluded from search and from the sitemap until it has one.
6. **Smaller items.** Pre-construction 3D page had 71 words and no structured data (now has an explanation and WebApplication data); the neighborhoods index gained a comparison table and ItemList data; two titles over 60 characters were shortened; the account page pointed its canonical at the home page; robots.txt now names the search and answer crawlers (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Perplexity-User and others) explicitly; "150+" became "170+".

7. **143 of 172 listings used near-identical template wording** ("one of South Florida's most sought-after neighborhoods", plus an "Investment Outlook" paragraph that read as a promise of appreciation). All 143 were rewritten from each listing's own facts: what it is, storeys, residences, price, completion, address, the nearest other new projects, amenities and the developer. The investment paragraphs are gone. The old text is backed up. Each listing page also gained a "How it compares" section worked out from the other projects in its area. Trade-off: the rewritten listings are shorter (about 430 words on the page, down from about 700), because the filler was not replaced with more filler.

### Still open

1. **36 listings load photos from other websites** rather than our own storage, mostly broker sites. This is a sourcing and reliability problem more than an SEO one, but image search and link previews depend on it.
2. **No author or review signals on blog posts.** Posts have BlogPosting data but no named author with credentials. Needs a decision on whose name goes on them.
3. **About and Contact pages are short** (258 and 123 words) and say little about who runs the site. For trust signals they should name the operator and the licensed partners.
4. **Not measured here:** page speed (Core Web Vitals), actual Google index coverage and rankings. Those need Search Console access.

## Update, 7 December 2026 (autopilot): AI discoverability

- llms.txt and llms-full.txt "Key pages" grew from 4 to 10. They now also point at existing condo buildings, tallest buildings, the condo pipeline, condos that allow Airbnb, architects and the pre-construction 3D map. Descriptions match each page's own title and meta description.
- robots.txt is unchanged: all search and answer crawlers are already allowed.
- AI discoverability score: 90 → 92.

## Update, 7 December 2026 (autopilot): titles on building profiles
- Sampled 30 of the 382 indexable building profiles. Titles and descriptions are within length and unique.
- Titles no longer promise resales the page does not have: "Facts" now, "Facts and Resales" once live listings exist.
- Titles and descriptions score: 90 → 91.

## Update, 8 December 2026 (autopilot): structured data on building profiles
- Residence → ApartmentComplex, with unit count, ZIP, image, and storeys, height and year built as PropertyValues (the invalid `yearBuilt` key is gone).
- Structured data score: 88 → 90.

## Update, 8 December 2026 (autopilot): internal links and sitemap
- Orphans: 0 of 789 sitemap URLs (260-page crawl from the home page).
- Sitemap lastmod now reflects real data changes. It was "today" on 441 URLs because of a timestamp-parsing bug and build-date defaults.
- Indexation score: 92 → 93.

## Update, 8 December 2026 (autopilot): thin content
- Word counts on 407 non-building pages: median 683 for listings, 911 for areas, 1,611 for the blog.
- Developer pages with no new projects and at most one finished building (around 100 words each) are now noindex and out of the sitemap.
- Content quality score: 80 → 81.

## Update, 9 December 2026 (autopilot): keyword coverage (market-seo)
- All 23 area pages carry "new condos in [area]" and "pre-construction condos in [area]" in the title or H1; every neighbourhood with projects has a page; 36 blog posts cover the skill's long-tail list (pre-construction vs resale, deposits, financing, closing costs, HOA fees, under $500K and $1M, market report).
- Accuracy fix: area and developer titles and descriptions counted finished buildings as "new" or "pre-construction" projects (Brickell said 29; 26 are still selling or building). Counts now use active projects only, "Tallest" names the tallest active project, and developers with only finished buildings get a "Developer Profile" title and a description naming what they built instead of "1 New Condo Project".
- Gap left for a later round: a buyer's guide to Florida's condo safety laws (milestone inspections, SIRS), which competitors cover and which needs sourcing from statute and DBPR pages.
- Titles and descriptions score: 91 → 92.

## Update, 9 December 2026 (autopilot): freshness signals
- Orphans were checked on 6 Dec (0 of 789), so this round looked at freshness. Area pages, the pipeline page and the Tallest page printed today's date as "Updated" and as schema dateModified, which says nothing true about the data.
- Fixed: a shared helper (src/lib/freshness.ts) takes the newest updatedAt of the projects a page shows. Area pages use their own area's projects; the pipeline and Tallest pages use all projects. The visible "Updated" line and dateModified now match the data; the Tallest list gained both.
- Content quality score: 81 → 82.

## Update, 9 December 2026 (autopilot): content gap filled
- New page /florida-condo-safety-law: milestone inspections and SIRS explained for buyers, every statement taken from the Florida DBPR inspections and FAQ pages, s. 553.899 and HB 913 (2025), with a sources list and a "checked on" date. A short direct answer opens the page; four questions carry FAQPage schema; Article schema cites the sources.
- Linked from every existing-building profile's safety box, from llms.txt and from the sitemap.
- Content quality score: 82 → 84; AI discoverability 92 → 93.

## Update, 10 December 2026 (autopilot): titles and descriptions, full sweep
- All 786 sitemap URLs fetched from a local build: 0 duplicate titles, 0 duplicate descriptions, 0 errors, every page one H1, no noindex pages in the sitemap.
- 20 titles ran past 65 characters with the site name added, 18 of them architect pages ("Kobi Karp Architecture & Interior Design: Miami Condo Towers | PreConstructionMiami", 83). Architect titles now pick the longest option that fits 42 characters before the site name (for example "Arquitectonica: 55 Miami Condo Towers", 60 in all). The other two are blog titles set in the database (68), left as written.
- /buildings description shortened from 181 to 147 characters.
- Titles and descriptions score: 92 → 94.

## Update, 10 December 2026 (autopilot): llms.txt and AI crawler rules
- robots.txt allows every major AI crawler (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Amazonbot, meta-externalagent, CCBot, Bytespider) and keeps /admin and /api out. No change needed.
- llms.txt and llms-full.txt said "175 pre-construction and under-construction" developments and counted area projects including finished ones (Brickell 29), and printed today's date as "Updated". Now: 156 active plus 19 completed, area counts of active projects only (Brickell 26), and the date the project data last changed.
- Note: during this round the live site briefly answered automated requests with Vercel's Security Checkpoint (403), including /robots.txt and /sitemap.xml, after a burst of checking requests from one address; an hour later all returned 200. Live checks are now spaced out.
- AI discoverability score: 93 → 94.

## Update, 10 December 2026 (autopilot): internal links and on-page facts
- 51 new-project listings appear on the rental-rules page, but their own pages said nothing about renting out a unit and did not link back. Building profiles already did.
- The rental-rule box is now a shared component (RentalRuleCard) shown on both building and project pages: the rule, each source linked with its date, a "confirm with the association" line, and a link to the full rental page. That adds a sourced, buyer-relevant fact and a two-way link on 51 project pages.
- Content quality score: 84 → 85.

## 11 Dec 2026: structured data check (sample of 72 pages, every page type, local build)
- Valid JSON on every page; 36 schema types in use. Found and fixed: area pages' Place had no geo (23 pages, now the same centre the area map opens on); developer "brand" on project pages had no url (now links the developer page); the Florida condo safety Article had no author or image (added).
- Left as is: terms and privacy pages carry no JSON-LD (low value).
- Structured data score: 92 (was 88). Other scores unchanged: titles 94, content 85, AI discoverability 94.

## 11 Dec 2026 (4 am Miami): sitemap and indexation
- Sitemap: 874 URLs, no duplicates, all return 200, every canonical matches its URL, none carry noindex. lastmod from 17 Nov to 11 Dec.
- Crawl of 2,500 pages from the home page: no indexable page missing from the sitemap (the /areas/* pages canonicalise to /new-condos-*).
- Found: the All construction index and its 87 profiles had no plain HTML link anywhere (only the map's client-side legend). Fixed: footer link on every page, and a "Other towers going up in and around <area>" block on area pages (14 of 23 areas, linking 61 of the 87 profiles); the rest are reached from the index.
- Internal links score: 90 (was 86). Other scores unchanged.

## 11 Dec 2026 (10 am Miami): thin and template content
- Word count of the main content on all 874 sitemap pages. Under 300 words: 77 of 88 construction pages (median 254), 32 of 135 developer pages, 15 of 21 architect pages, plus /contact-us, /miami-3d and /preconstruction-3d (tool pages, fine).
- Fixed this round: construction profiles now explain what their stage means, how the tower ranks by storeys on the 87-tower list and in its county, and the nearest Metrorail or Metromover station (county data). Median now 334 words; 18 still under 300.
- Next content batch: architect and developer pages under 300 words (portfolio facts from our own data).
- Content score: 86 (was 85).

## 12 Dec 2026 (7 pm Miami, 11 Dec): thin content, architect and developer pages
- Architect and developer pages now list the firm's other towers from the All construction list (architects matched on the firm's distinctive words; developers on their full name only, so Related Group never picks up Related Companies or Related Ross). Arquitectonica gains 8 towers, Related Group 3.
- Architect pages under 300 words: 15 to 11. Developer pages unchanged in count (most developers on the construction list are not listing developers here).

## 12 Dec 2026 (1 am Miami): titles and descriptions, all 893 sitemap pages
- No duplicate titles or descriptions; no description over 160 characters.
- Found: 80+ construction pages and several architect pages had titles over 60 characters once the " | PreConstructionMiami" suffix is counted (the 60 limit had been applied before the suffix). Fixed: construction titles now fit 36 characters before the suffix, with short use words (Rental Tower, Office Tower, Hotel); the area is added when it fits. Architect titles likewise. /construction and /architects index titles shortened.
- Over 60 now: 6 pages (2 long project names, 2 architect names, 2 blog posts). Titles score: 96 (was 94).

## 12 Dec 2026 (7 am Miami): llms.txt, AI crawlers, internal links
- robots.txt allows GPTBot, Google-Extended, ClaudeBot, PerplexityBot, Amazonbot, anthropic-ai, CCBot and others; llms.txt (48 KB) lists the 109-tower construction page.
- Found: llms-full.txt (156 KB) did not include the construction towers. Fixed: a section with every tower (area, storeys, units, use, stage, developer) and its first two source links.
- Internal links: construction profiles now link to their area's new-condos page where one exists (66 of 109).
- AI discoverability score: 95 (was 94).

## 12 Dec 2026 (1 pm Miami): page speed (first audit of this area)
Measured on a local production build with Playwright at 1440 and 390 wide (LCP, CLS, bytes per resource type; byte counts are uncompressed).
- **Critical, fixed:** every page on the site downloaded the 3.2 MB tower data (`/api/buildings-geojson`), even pages with no map (building profiles, construction pages, blog, tallest buildings). Cause: `DynamicMap.tsx` and `DynamicWorld.tsx` started the download at module level, and Next runs those modules when it prefetches the home and area routes from links. The download now starts when a map is actually rendered. Data fetched on non-map pages fell from about 4.2 MB to 0.2–1.4 MB; map pages are unchanged.
- **Fixed:** /blog layout shift at 1440 was 0.13 (over Google's 0.1 "good" line) because the featured image was lazy-loaded and set the box height. It is now positioned inside a fixed box and loaded with high priority: CLS 0.007, and it is the LCP element.
- **Already good:** LCP under 0.7 s locally on every page tested; page JS 96–115 kB first load except /buildings (156 kB).
- **Open:** /buildings sends a 667 kB HTML document (the full building list inline) and /construction a 266 kB one; /construction at 390 wide has CLS 0.14 (not yet traced); blog cards load 250–360 kB Supabase images that could be resized.
- Score: page speed 88 (new category).

## 13 Dec 2026 (7:18 pm Miami, 12 Dec): page speed, second batch
- **Fixed, site-wide:** layout shift from web fonts. The Google Fonts stylesheet (display=swap) made text reflow when Bricolage Grotesque and Instrument Sans arrived, which was the 0.14 CLS on /construction at 390 wide. The fonts now come through next/font (self-hosted on our domain, with size-matched fallback fonts), and the external stylesheet and preconnects are gone. CLS measured 0 on /, /construction, /blog, /areas/brickell and /buildings at 1440 and 390.
- **Fixed:** /buildings sent the full building rows (notes, sources, photo lists) to the browser. It now sends only the table's columns: HTML 667 kB to 500 kB (uncompressed).
- Open: blog card images (250–360 kB each from Supabase) could be resized.
- Score: page speed 88 → 92.

## 13 Dec 2026 (1:21 am Miami): titles and descriptions recheck (893 sitemap URLs)
- Found: 6 titles over 60 characters (2 construction, 2 architect, 2 blog) and 1 description under 70 characters.
- **Fixed:** new `pickPageTitle` in src/lib/seo.ts. When no title option fits with the site name, the shortest option is shown on its own (for example "Grand Hyatt Miami Beach Convention Center Hotel"), used by construction and architect pages. `fitTitle` (blog) now keeps the part before a colon when a single title is still over 60.
- **Fixed, bug:** construction descriptions always dropped their last word and added "…", even when short. Now only long summaries are cut, and short ones gain the address.
- Result: 0 titles over 60, 0 under 25, 0 duplicate titles; 0 descriptions over 160 or under 70, 0 duplicates.
- Score: titles and descriptions 96 → 99.
- Not done: resizing blog card images, because the site deliberately avoids paid image optimisation. It needs resized copies uploaded to our storage, to be planned as its own item.

## 13 Dec 2026 (7:23 am Miami): structured data and internal links recheck
- Structured data: 73 sampled pages across all 43 page groups (893 sitemap URLs). No missing required fields. /terms and /privacy have no JSON-LD, which is acceptable.
- Internal links: 2,521 pages crawled. Every sitemap URL has at least one internal link (0 orphans). The 8 "/areas/x" URLs the crawler flagged are fine: they carry a canonical to their /new-condos-x page. One internal link points to a blog URL that redirects (/blog/top-pre-construction-condos-sunny-isles-beach-2026 → /new-condos-sunny-isles-beach). It sits in blog post content in the database, so it is left as is: a 308 passes the link on.
- **Improved:** construction pages' Place/ApartmentComplex schema now adds `containedInPlace` (area and county), `numberOfAccommodationUnits` for residential and rental towers, and the 3D render as `image`, captioned as an illustrative model and not a photo.
- Scores: structured data 92 → 94; internal links 90 (unchanged).

## 13 Dec 2026 (4:27 pm Miami): llms.txt and AI crawler rules recheck
- llms.txt (47 kB) and llms-full.txt (195 kB) are current: 150 condo projects plus 25 completed, 109 construction towers, neighbourhoods, developers and guides.
- **Fixed:** robots.txt gave 8 AI crawlers (GPTBot, Google-Extended, ClaudeBot, PerplexityBot, Amazonbot, anthropic-ai, Bytespider, CCBot) their own group with only `Allow: /`. A named group replaces the `*` rules, so those bots were allowed into /admin and /api/ (including the 3 MB tower data). Every named group now repeats the /admin and /api/ exclusions. All 18 groups are consistent.
- Score: AI discoverability 95 (unchanged; this was a crawl-budget and hygiene fix).

## Sitemap and indexation — 14 Dec 2026 (autopilot)
**Score: 97/100** (was not scored separately before)
- Live sitemap.xml: 893 URLs (383 building profiles, 175 projects, 135 developers, 110 construction towers, 32 blog posts, 25 neighbourhoods, 21 architects, hubs). No duplicates, no http, no trailing slashes, lastmod on 889 of 893 (static pages about/contact/terms/privacy have none, which is fine).
- Every sitemap URL checked on a production build: 893/893 return 200, none carry noindex, all have a self-referencing canonical.
- Full internal crawl (2,733 pages): every sitemap URL has at least one internal link (0 orphans). Register-only building profiles stay out of the sitemap and noindex, as intended.
- Indexable pages missing from the sitemap: 9, none a real gap. 7 were `/areas/<slug>` links inside 7 "best new condos" blog posts (those pages canonicalise to `/new-condos-<slug>`), 1 was a retired blog slug linked from 4 posts (308 to `/new-condos-sunny-isles-beach`), 1 is the pipeline CSV download.
- **Fixed:** the blog renderer now rewrites those links to the canonical URLs (`canonicalLinks` in src/app/blog/[slug]/page.tsx), so readers and crawlers no longer hop through a duplicate or a redirect. Stored articles unchanged.

## Page speed after the Biscayne redesign — 15 Dec 2026 (autopilot)
Local production build, Playwright at 1440 and 390 wide, 9 page types (home, /new-condos, an area page, a project page, tallest, construction, buildings, blog).
- CLS 0 on every page at both widths; LCP under 0.9 s locally everywhere (the new Playfair font and biscayne.css cause no shift).
- **Fixed:** phones downloaded the full 1152-wide flyover film on the home page (about 6 MB of video on a 390-wide screen). Phones now get a 720-wide encode (`/flyover/coast-720.mp4`, 1.4 MB); measured video bytes at 390 wide fell from 6.1 MB to 1.7 MB. Desktop is unchanged.
- **Small fix:** the area-page map can now wait until it nears the screen (`DynamicMap lazy`). On a 390×844 phone it already sits in the first screen (top at 656 px), so it still loads there; this only saves data on shorter screens.
- **Open:** blog index card images are full-size Supabase files (250–360 kB each, 4.1 MB on /blog at 1440); resizing needs either pre-made thumbnails on our storage or an image service (Supabase image transforms and Vercel image optimisation are paid features, so not started). Stylesheets are 190 kB uncompressed (gpt.css plus biscayne.css); worth trimming unused rules once all pages are ported.
- Score: page speed 92 → 93.

## Structured data after the Biscayne redesign — 15 Dec 2026 (autopilot)
Checked 33 pages (two of every template in the sitemap) on a local production build: JSON-LD types, parse errors, one h1, self-canonical.
- All 33 parse cleanly, have exactly one h1 and a self-referencing canonical; the redesigned pages (tallest, construction index and towers, buildings, area pages) kept their schema through the port.
- **Fixed:** /blog only had a BreadcrumbList. It now also has a `Blog` with its 31 posts as `BlogPosting` items (headline, URL, dates, image, author), so the whole archive is visible from the index page.
- **Fixed:** /miami-3d and /preconstruction-3d had no BreadcrumbList; both now have one.
- Open: post dates are stored without a time zone (same on the post pages); /privacy and /terms carry no schema (fine).
- Score: structured data 95 → 96.

## Keyword gap filled — 15 Dec 2026 (autopilot, market-seo)
- Gap: searches like "cancel pre-construction condo contract Florida", "Florida condo 15 day right to cancel" and "is my pre-construction deposit protected" had no page on the site; the deposit-structure blog post explains payment schedules but not the law behind them.
- New page /florida-condo-buyer-rights (about 1,100 words): the 15-day right to cancel from s. 718.503, deposit escrow rules from s. 718.202 (10% escrow, the bold construction-use legend, what developers may never spend deposits on, who can be escrow agent, refunds), reservation deposits, a pre-signing checklist. Every statement from the 2026 Florida Statutes on flsenate.gov; Article (with citations), BreadcrumbList and FAQPage schema; "checked on" date.
- Linked from the footer on every page, from every project page that shows a deposit structure, from llms.txt and the sitemap; it links to the deposit-structure post and the safety-law guide.
- Content quality score: 85 → 86; AI discoverability 94 → 95.

## Titles, descriptions and social tags — 16 Dec 2026 (autopilot)
Every URL in the sitemap (894) fetched from a local production build.
- Titles: none duplicated; one over 65 characters (the new buyer-rights guide at 75 with the site suffix), now set as an absolute 53-character title.
- Meta descriptions: none duplicated, none under 70 or over 165 characters.
- Open Graph and Twitter: every page has og:title, og:image, og:url equal to its canonical, and a twitter:card.
- Headings: every page has exactly one h1 and no two pages share one (short h1s are building names, with the context carried in the title).
- Score: titles and descriptions 97 → 98.

## llms.txt and AI crawler rules — 16 Dec 2026 (autopilot)
- robots: every AI search and training crawler we know of is named and allowed (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, meta-externalagent, Amazonbot, Bytespider, CCBot), each with the admin and API exclusions. No change needed.
- llms.txt "Key pages" was missing two indexable hub pages: /areas (neighborhood guides) and /about (methodology and corrections). Both added; /about is the page AI engines need to judge how the data is sourced.
- llms-full.txt had developers but no architects: added an "Architects" section with the 20 firms that have a profile page and their counts of new projects and completed buildings.
- Score: AI discoverability 95 → 96.

## Thin and template content — 16 Dec 2026 (autopilot)
Main-content word count for every URL in the sitemap (local production build).
- Healthy: project pages median 703 words (min 486), area pages median 935 (min 640), blog posts median 1,507, guides 1,000+.
- Thinnest indexable template was developer profiles: 83 firms have a single project and no description, so their page (about 190–230 words) only repeated the project's own page. Rule added in src/lib/developerIndex.ts: a developer page is noindex (follow) and left out of the sitemap when it has a single project, no description of the firm, no finished buildings and no other towers going up (joint-venture projects count toward each partner). The page stays reachable from the directory and its project.
- Result: 60 developer pages indexed, 74 noindex; sitemap and robots tags checked to agree for all 134 pages.
- Left as is: building profiles (median 383 words, every indexed one carries at least one sourced fact), construction towers (median 322 words with sources), the two map tools (/miami-3d, /preconstruction-3d), whose value is the map.
- Score: content quality 86 → 87.

## Internal links and orphans — 16 Dec 2026 (autopilot)
Full crawl from the home page (2,726 internal URLs) against the 820-URL sitemap.
- Orphans: none.
- Weakly linked: 11 sitemap URLs had a single internal link, eight of them buyer guides reachable only from /blog (under $500K, under $1M, most expensive, finishing in 2026, branded residences, tallest new towers, best of Fort Lauderdale, best of West Palm Beach).
- Fixed: new RelatedGuides block (src/components/blog/RelatedGuides.tsx) links published guides from the hubs that match them: /new-condos (six city-wide guides), every area page (guides whose slug names the area, e.g. Fort Lauderdale, West Palm Beach, Brickell), /tallest-buildings and /construction. Each of the eight guides now has 2 or more inlinks plus links from every relevant area page.
- Left: one architect and two construction towers with a single inlink (reached from their index pages; fine).
- Score: internal linking 95 → 96.

## Sitemap and indexation — 17 Dec 2026 (autopilot)
Local production build; every sitemap URL fetched, plus a full crawl from the home page (2,725 URLs).
- 820 sitemap URLs, no duplicates, none returning an error, none noindex, every one self-canonical (the 74 thin developer pages taken out on 16 Dec are correctly absent).
- No indexable, self-canonical page reachable by crawling is missing from the sitemap.
- Fixed: /about, /contact-us, /terms and /privacy had no lastmod; they now carry their last change date (12 Dec 2026), so every sitemap entry has one.
- Score: sitemap and indexation 97 → 98.

## Page speed: blog images — 17 Dec 2026 (autopilot)
- The 15 Dec open item: /blog card images were the full-size project photos (about 180 kB each).
- Fixed without any paid image service: blog cards now use the 720-wide versions that already sit beside each project's main image on our storage (the same `thumbUrl` helper the project cards use). The large featured post keeps its full image. Posts whose cover is a gallery image (g-N) have no 720 version yet and stay full size.
- Measured, all images after scrolling the whole page: 5.5 MB → 1.8 MB. LCP unchanged or better (local 0.5 s desktop, 0.3 s phone).
- Score: page speed 93 → 94.

## Keyword coverage after the redesign — 17 Dec 2026 (autopilot, market-seo)
- Area pages keep the primary terms in title and h1 ("New Condos in Brickell: 25 Pre-Construction Projects" / "New Pre-Construction Condos in Brickell"), and use "pre-construction" 14–59 times in the body.
- Gap from the redesign: two hub headings had lost the main term. /new-condos h1 was "Every project, in one list" (now "Every pre-construction condo, in one list"); the home lead said "new condo towers" (now "new pre-construction condo towers"). The home h1 tagline stays as designed; the title already reads "Pre-Construction Condos in Miami".
- Content gap noted, not built: Midtown/Wynwood (7 active projects), North Bay Village, Pompano Beach, Surfside have no buyer guide post. New posts are database content, so they wait for Tal's go under the "don't touch production data" rule.
- Score: keyword coverage 90 → 91.

## Structured data: comparison posts — 17 Dec 2026 (autopilot)
- Found: 15 blog posts compare or list projects (8 to 73 linked projects each) but only carried BlogPosting and BreadcrumbList, so AI engines had to infer the list from prose.
- Fixed: posts linking 3+ project pages now also emit an ItemList (name, position, project URL, in article order) built from the article's own links; no new facts. Chips under the article list the first 12.
- Checked: under-1-million (73 items), Edgewater (8), market report (none, as expected); 1440/390 clean.
- Score: structured data 96 → 97.

## Titles, descriptions, headings and image alt text — 18 Dec 2026 (autopilot)
- Checked all 820 sitemap URLs live: 0 titles over 60 characters, 0 descriptions over 160 or under 70, 0 duplicate titles or descriptions, exactly one h1 on every page. Nothing to fix after the redesign.
- Found: developer logos (61 indexable pages: /developers and developer profiles) rendered with an empty alt inside a labelled wrapper, so search engines saw no text for 59+ logos.
- Fixed: a single logo now carries alt "<Developer> logo" on the image; joint-venture tile groups keep one labelled wrapper. 0 unlabelled content images on the checked templates.
- Score: titles and descriptions 98 (unchanged); image alt text 95 → 98.

## llms.txt and AI crawler rules — 18 Dec 2026 (autopilot)
- robots.txt: 17 named crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Amazonbot, meta-externalagent, CCBot, Bytespider, Bingbot, Googlebot, anthropic-ai) plus *, each allowed with /admin and /api/ blocked; sitemap listed. No change.
- llms.txt: 245 links, all in the sitemap. No change.
- Found: llms-full.txt linked 74 thin developer pages that are noindex and out of the sitemap, pointing AI crawlers at pages we tell search engines to skip.
- Fixed: one shared rule (indexableDevelopers in lib/developerIndex) now feeds both the sitemap and llms-full.txt. llms-full.txt: 508 → 434 links, all in the sitemap; 60 developer links match the sitemap's 60.
- Note: 10:10–13:03 UTC on 18 Dec every URL returned a Vercel security challenge to the audit workspace (see autopilot log); worth confirming in the Vercel firewall that verified AI and search crawlers are not challenged.
- Score: AI discoverability 96 → 97.

## Structured data: contact — 18 Dec 2026 (autopilot)
- Found: /contact-us carried only a BreadcrumbList; the Organization schema (on /about) had a contactPoint without hours.
- Fixed: /contact-us now emits a ContactPage whose mainEntity is the Organization; contactPoint gains hoursAvailable (Mon–Fri 09:00–18:00, as published on the page). Kept as Organization, not RealEstateAgent or LocalBusiness, because the site is not a brokerage.
- Score: structured data 97 → 98.

## Internal links and orphans — 19 Dec 2026 (autopilot)
- Crawl from the home page (local build): 2,726 URLs reached, 820 sitemap URLs, 0 orphans; 3 sitemap pages with a single inlink (down from 8 on 16 Dec).
- Found: area pages capped "construction nearby" at the 8 towers closest to the area's centre, so a tower filed in that area but far from the centre (Flagler House, West Palm Beach) dropped off its own area page.
- Fixed: every tower filed in an area now stays listed on that area's page; nearby towers from other areas still fill up to 8. Brickell 10, Edgewater 11, West Palm Beach 9 construction links.
- Left: The Waterway (Riviera Beach, no area page) and J. Scott Architecture (one project) keep one inlink each from their index pages.
- Score: internal linking 96 → 97.

## Page speed: pages ported 17–19 Dec — 19 Dec 2026 (autopilot)
- Live check (image bytes after scrolling, LCP): /areas and /about 114 KB (five 3D tower renders), LCP 0.24–1.2 s; /contact-us, /account, /terms no images, LCP under 0.6 s.
- Found: blog articles loaded the full-size cover (about 365 KB) on phones, and images inside the article text were full size and not lazy.
- Fixed: cover and article images offer the 720 px copy where one exists (srcset), article images load lazily; an article image identical to the cover uses the same choice so the browser reuses it. Phone image weight: Edgewater post 703 → 416 KB, under-$1M post 548 → 429 KB; desktop unchanged.
- Score: page speed 94 → 95.

## Sitemap and indexation — 19 Dec 2026 (autopilot)
- Live check of all 820 sitemap URLs: every one returns 200 with no redirect, is indexable (no noindex) and self-canonical; all carry a lastmod (554 from November, 266 from December).
- Found: /areas, /miami-3d, /about and /contact-us were rebuilt 18–19 Dec with new content (county sections, map guide, live counts, contact hours) but their lastmod still showed the 11–12 Dec data dates.
- Fixed: those four use the later of their data date and their rebuild date. Terms and Privacy keep 12 Dec (wording unchanged).
- Score: sitemap and indexation 98 (unchanged; freshness signals corrected).

## Thin content — 19 Dec 2026 (autopilot, local build)
- Word count of the main content on all 820 sitemap pages (local build, not live): 57 under 300 words. 35 are All-construction tower pages (factual records with sources, around 250–265 words), 14 architect profiles, 5 developer profiles, plus /contact-us and the two 3D map pages, which are tools rather than articles.
- Found on architect profiles: joint-venture developers were listed twice ("Mast Capital, Starwood Capital and Mast Capital"), and the developer list was plain text with no links.
- Fixed: joint ventures split into partners, each counted once per project; developers shown as chips linking to their profiles where one exists; new "Other architects in {areas}" block linking up to 8 firms with work in the same areas (facts from our own records, no new claims). OMA 167 → 284 words, Zyscovich 162 → 284, J. Scott 136 → 253.
- Left: construction tower pages stay as short sourced records; padding them would add nothing true.
- Score: content quality 84 → 85.

## Keyword gaps: completion year — 20 Dec 2026 (autopilot)
- Found: searches like "new Miami condos completing 2027" had no page. 2026 and 2028 have written guides, but 2027 (the largest year: 57 projects), 2029 (22) and 2030 (7) had none.
- Built: /new-condos/completing/2027, /2029 and /2030, generated from each project's developer-published completion date. Each has an intro with live counts, a stats row, a table (area, developer, stage, storeys, starting price, completion), area chips, ItemList and BreadcrumbList schema, and links between years (2026 and 2028 go to the existing guides, so the pages don't compete with them). Linked from /new-condos, the sitemap and llms.txt.
- Score: keyword coverage 82 → 85.

## Titles, descriptions, headings, schema and alt text — 20 Dec 2026 (autopilot, local build)
- All 823 sitemap URLs (820 plus the three completion-year pages) on a local build: 0 titles over 60 characters, 0 duplicate titles or descriptions, one h1 everywhere, every JSON-LD block parses, 0 images without alt.
- Found: the three new completion-year pages had descriptions of 175–176 characters.
- Fixed: shortened to 131–132 characters, keeping the count, the year and what each row shows.
- Score: titles and descriptions 98 (unchanged).

## Internal links: completion-year pages — 20 Dec 2026 (autopilot, local build)
- Found: the new completion-year pages were linked only from /new-condos and each other; the 2026 and 2028 guides only from a few posts.
- Fixed: each project page's "How it compares" section now links to its completion year's list (year pages for 2027/2029/2030, the guides for 2026/2028), only when the project is not finished and its date has not passed. Inbound links from project pages: 2027 page 54, 2028 guide 36, 2029 page 21, 2026 guide 9, 2030 page 6.
- Score: internal linking 97 → 98.

## 2026-12-21 05:18 UTC: structured-data audit (local build, one page per template, 44 templates)
- Every template already had JSON-LD except /terms and /privacy. Required fields on BlogPosting, RealEstateListing, ApartmentComplex and ItemList present.
- Fixed: /terms and /privacy gain WebPage + BreadcrumbList; /about's Organization now sits inside an AboutPage; architect Organization schema gains a description built from our records (tower count, tallest).
- Remaining (info): completion-year pages use ItemList only; a CollectionPage wrapper is optional.

## 2026-12-21 11:20 UTC: llms.txt and AI crawler rules (local build)
- robots.txt: all major AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, meta-externalagent, CCBot, Amazonbot, Bytespider) allowed, /admin and /api blocked, sitemap declared. No change needed.
- llms-full.txt covered every sitemap section except the 382 researched building profiles. Fixed: new "Existing condo buildings" section (city, floors, height, year built where known), same set as the sitemap, so register-only profiles stay out. Now 819 of 823 sitemap URLs are listed (missing only home, contact, privacy, terms).
- llms.txt: added Contact to key pages.
- Note: Ahrefs' 137K-site study found most llms.txt files are rarely fetched, so this stays a low-cost extra; page HTML, schema and the sitemap remain the main levers.

## 2026-12-21 17:22 UTC: internal links to the new /news section
- News stories were linked only from /news, the nav and the sitemap. Added an "in the news" block to project pages and neighbourhood pages that stories point to (via each story's `related` links): Faena Residences, Brickell, Downtown Miami, West Palm Beach, Miami Beach, Key Biscayne. New stories add links automatically.
- audit:pages: 832 pages, 0 errors, 0 warnings.

## 2026-12-21 23:25 UTC: page speed, listing and news photos (local build, slow-phone simulation, single runs)
- Listing main photo now offers its 720px copy to phones: largest paint on the Waldorf listing 6.0 s → 2.0 s. News photos gain 800px copies: story page 3.3 s → 1.9 s, /news photo weight 661 KB → 144 KB.
- Fixed: four listings whose cards pointed at a small photo that does not exist.
- Other templates measured (areas, new-condos, construction, architects, buildings): largest paint 0.9–2.2 s, layout shift 0.
- Open: gallery photos have no small copies. Score: page speed 95 → 96.

## 2026-12-22 05:30 UTC: year rollover (site built as if it were 5 January 2027)
- Found: area and developer summaries said "Expected completion dates run from 2025/2026"; stored listing text and FAQ answers said "expected in 2026" on projects that are finished, undated or overdue.
- Fixed at display: only years still ahead count as expected; stored completion sentences follow the project's present date and stage (also in llms-full.txt).
- Open for January: ten older blog titles with 2026, the "Finishing in 2026" guide.

## 2026-12-22 11:30 UTC: location accuracy (address, area, GeoCoordinates) on all 175 listings
- Method: every listing's coordinates and lot outline compared with its street address (US Census batch geocoder; Miami-Dade and Broward parcels for the rest).
- Found: 3 listings filed in the wrong area, which put a false place in titles, descriptions, FAQ data and area pages (Faena Residences Miami in "Miami Beach", Vista Harbor in "North Bay Village", Jean-Georges in "Downtown Miami"); 4 points 130 m to 1.8 km off (Cassia, Natiivo, THE WELL, Arte); 3 lot outlines up to 5 km away; 2 wrong addresses or ZIP codes and 1 missing address; "nearest project" sentences on 29 listings built on the old points.
- Fixed all of these, plus five guides that repeated the wrong areas. Titles of finished towers no longer say "Pre-Construction". Towers in Delray Beach and Hillsboro Beach are named by their own town.
- Kept: scripts/check-locations.py, to run whenever listings are added.
- Score: structured data 98 (unchanged; the values in it are now right), content quality 85 → 86.

## 2026-12-22 17:31 UTC: page speed, gallery photos on phones (local build, single runs, 390 px wide)
- Gallery photos had no small copies, so phones loaded originals of up to 400 KB. 605 copies, 720 px wide, now ship with the site (public/gallery, 23 MB) and are used by galleries, listing headers, cards and blog images.
- Photo weight on first load: Cipriani 1,394 → 289 KB, Faena 753 → 193 KB, The Perigon 718 → 143 KB; /new-condos 415 → 240 KB.
- audit:pages: 834 pages, 0 errors, 0 warnings. Score: page speed 96 → 97.
- Open: about 13 photos still hosted by Onda's own site; script weight 435–497 KB on every page is now the largest part.

## 2026-12-23 02:34 UTC: keyword gap, finished new condos (local build)
- Gap: competitors rank for "move-in ready new condos Miami"; our 25 finished projects were only reachable one by one. New page /new-condos/move-in-ready lists the 23 finished since 2022 by year, with four questions answered from our own records, ItemList, FAQ and breadcrumb data. Linked from /new-condos, the completion-year pages, every finished project's page, the sitemap and llms.txt.
- Fixed: finished projects carried "Estimated completion" in their structured data and "When will … be completed?" in their questions; now "Completed" and "When was … completed?".
- Closed, nothing to fix: script weight. The 435–497 KB noted on 22 Dec was not what visitors download; measured over the network a page carries 145–170 KB of script (the 3D map about 497 KB, without the older map library).
- Score: keyword coverage 91 → 93, structured data 98 → 99.

## 2026-12-23 14:39 UTC: internal links, thin pages (local build, every page reachable by links)
- 2,750 pages crawled, 855 in the sitemap: 0 broken links, 0 redirected internal links. Thinnest sitemap pages: /contact-us (147 words, fine) and /preconstruction-3d (160).
- /preconstruction-3d had one link from page content and claimed every tower is drawn "at its real height and footprint", which is not true of all. Rebuilt the text under the map: live counts, a table of 23 areas linking to the area pages and each one's tallest tower, five questions with FAQ data, an honest accuracy answer. Links added from the completion-year pages and /tallest-buildings.
- Still low: one content link each to /construction/the-waterway-riviera-beach, /buildings/solaris-at-brickell and /architects/j-scott-architecture (all reachable from their index pages).
- Score: thin content 97 → 98.

## 2026-12-23 20:41 UTC: listing pictures
- 612 gallery pictures checked; 64 wrong, blank or stock entries removed on 32 listings; 72 Carlyle's blank main and share picture replaced by a real rendering with descriptive alt texts.

## 2026-12-24 02:43 UTC: titles, descriptions, structured data and share pictures (local build, all 855 sitemap pages)
- Clean: no duplicate or over-long titles or descriptions, one H1 each, canonicals right, structured data parses with its required fields, every image has alt text.
- Fixed: 27 listings without a photo shared the site logo when posted or messaged; they now have a share card with our own tower illustration, labelled as such (scripts/share-cards.py). Origin Residences and Bay Villas still use the logo, because their map models may be shaped from the wrong buildings.
- Fixed: two guides still said "completion expected in 2025" about four entries (three buildings).
- Keyword gap: "Miami new development update, December 2026" is held by competitors' monthly posts. New page /news/december-2026, built from our own stories (table, key figures, status, sources), linked from /news, each story, the sitemap and llms.txt. Later months appear by themselves once they have five stories.
- Open: 5 buildings have no street address in their data (Plaza on Brickell I and II, Missoni Baia, Reach, Rise). 376 building pages and 109 construction pages still share the logo picture.
- Score: titles and social tags 97 → 98, keyword coverage 93 → 94.

## 2026-12-24 11:46 UTC: keyword gap, boutique buildings (local build)
- Gap: "boutique condos Miami" had no page here. New /new-condos/boutique lists every unfinished building with 50 residences or fewer (37 today), grouped by number of homes, with four questions answered from our own records, ItemList, FAQ and breadcrumb data. Linked from /new-condos, the completion-year pages, each small building's page, the sitemap and llms.txt. It updates itself.
- Score: keyword coverage 94 → 95.

## Page speed and llms.txt, pages added since 19 Dec — 24 Dec 2026 (autopilot, local build, phone size)
- Measured 15 page types. All between 320 and 990 KB except /news (1,628 KB): phones picked the 1600 px photos, one of them 585 KB.
- Fixed: phones now pick the 800 px copies on /news, month pages and "more news"; the three heaviest photos re-saved smaller. /news 1,628 to 643 KB, /news/december-2026 725 to 452 KB. No layout shift on any page.
- /miami-3d asked for the finished buildings and the filed drawings twice when it fell back to, or switched to, the second map. Now each is downloaded once.
- llms.txt: complete, includes the new pages. Finished projects said "est. completion 2025"; now "completed 2025". "TBD" no longer printed.
- Facts: Alina Residences was listed in Coral Gables by OKO Group; it is in Boca Raton by El-Ad National Properties. See data/corrections/2026-12-24-alina-residences.json.
- Scores: page speed 95 → 96; AI discoverability 97 (unchanged).

## Accuracy of the older guides — 25 Dec 2026 (autopilot, local build, 869 pages, 0 errors)
- The March guides carried wrong or outdated law, tax and fee facts. Corrected against statutes, IRS, FHFA, the state revenue department and the Miami-Dade clerk in seven guides: "no restrictions on foreign buyers" (Florida has restricted buyers from seven countries since July 2023); Miami-Dade deed tax (0.60%, not 0.70%); title insurance scale and the three worked examples; loan limit ($855,400 in 2027, not $766,550); estate-tax exemption; EB-5 minimums from 1 January 2027; federal cash-purchase reporting rule (struck down, under appeal); ITIN timing; and the claim that a bond must cover deposits above 10% (the law does not require one).
- 12 search titles changed: 11 lose "2026", and all are now under 60 characters. Lists in articles show bullets and numbers again.
- Three investment guides that gave unsourced returns were rewritten the same day with sourced figures, with the owner's OK.
- Scores (my judgement): content quality 84 → 87; titles 96 → 97.

## 2026-12-26 00:00 UTC: keyword gap, closing-cost calculator (local build, 870 pages, 0 errors)
- "Miami closing cost calculator" was held by two brokerages; we had only an article. New /closing-cost-calculator with a working tool, a table at five prices, the rates with official sources, five questions, and WebApplication, FAQ and breadcrumb data. Every unsold listing with a starting price links to it.
- Score (my judgement): keyword coverage 95 → 96.

## 2026-12-26 06:02 UTC: keyword gap, monthly cost and property tax by city (local build, 871 pages, 0 errors)
- New /monthly-cost-calculator with 2026 tax rates for 20 cities, official sources, Amendment 3 explained, WebApplication, FAQ and breadcrumb data. Linked from listings, guides, footer, sitemap and llms.txt.
- Two guides with wrong tax figures corrected from county sources.
- Score (my judgement): keyword coverage 96 → 97.

## 2026-12-28 06:21 UTC: thin listings
- Ten of the thinnest listings gained 130 to 190 words of their own, each with a named and dated source on the page. Search Console had 114 listings "crawled, not indexed"; the thinnest go first.
- "TBD" no longer appears in sentences, structured data or tables; unknown dates are left out or said plainly.
- About 35 listings still have under 140 words of description. Thin content stays at 98.

## 2026-12-28 12:23 UTC: thin listings, second batch
- Twelve more listings carry 120 to 190 words of their own with a named, dated source; 22 done. Audit 950 pages, 0 errors.
- Google's December 2026 core update finished on 18 December: judge ranking changes against that date.

## 2026-12-28 18:25 UTC: thin listings, third batch
- Ten more listings carry their own text with named, dated sources; 32 done. Audit 952 pages, 0 errors.
- Accuracy: a stalled, sold-out tower (Legacy) was shown as under construction for 2027; corrected everywhere it is listed in guides. Scores unchanged.

## 2026-12-28 21:26 UTC: accuracy of project stages
- "On hold" stage added across pages, guides and llms.txt; two disputed projects now carry sourced notes; one wrong developer credit removed; llms.txt no longer prices sold-out projects. Audit 952 pages, 0 errors.

## 2026-12-29 03:28 UTC: thin listings, fourth batch
- Eleven more listings carry their own sourced text; 44 done, about 134 left. Natiivo Fort Lauderdale corrected to "on hold" in guides, lists and llms.txt. Audit 952 pages, 0 errors.

## 2026-12-29 09:30 UTC: thin listings, fifth batch
- Twelve more listings carry their own text with named, dated sources; 56 done, about 120 left. Six facts corrected in listings, FAQ answers and llms.txt. Audit 0 errors.

## 2026-12-29 12:31 UTC: question and answer with a date on 97 listings
- "Is it going ahead?" with a direct first sentence, a named and dated source and the day we last looked: the kind of answer AI search quotes. Seven listings corrected on the way. Audit 950 pages, 0 errors.

## 2026-12-29 15:33 UTC: status facts and open data
- 119 listings answer "Is it going ahead?" with a dated source; five statuses corrected. The pipeline dataset carries the last report and its link for each. Audit 953 pages, 0 errors.

## 2026-12-31 21:57 UTC: thin listings, next batch
- Six more listings carry their own text with named, dated sources; 76 done, 100 left. Two "Is it going ahead?" answers now carry a date and a direct source. Audit 957 pages, 0 errors.

## 2027-01-01 03:59 UTC: completion-year pages
- /new-condos/completing/2027, 2029 and 2030 went from a table to a full answer: dated status with a named source per building, homes per area, and buyer points linking the calculators and the rights guide. Titles, headings and addresses unchanged.

## 2027-01-01 10:01 UTC: thin listings, next batch
- Six more listings carry their own text with named, dated sources; 82 done. Audit 957 pages, 0 errors.

## 2027-01-01 16:09 UTC: thin listings, next batch
- Six more listings carry their own text with named, dated sources; 88 done. Audit 958 pages, 0 errors.
