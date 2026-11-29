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
