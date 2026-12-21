# Development news — publishing runbook

## Daily news check (Claude, from Dec 21, 2026)
Tal (Dec 21): Claude runs the daily check instead of GPT, and publishes straight to main once each story is checked. Every morning (about 8:00 Toronto):
1. Scope: South Florida (Miami-Dade, Broward, Palm Beach). Look for: construction and project financing (loans, refinancings, recapitalizations, especially $20M+), other big real estate financings; land and building acquisitions ($10M+); new project announcements, filings and approvals; sales launches and construction milestones (groundbreaking, topping off, completion); companies, tech firms, funds and headquarters moving to or expanding in Miami/South Florida.
2. Start with Bisnow's South Florida index (https://www.bisnow.com/news/south-florida), which lists dated stories and reads with WebFetch. Then search with WebSearch (free) over the last 1 to 2 days: trade press (The Real Deal, Bisnow, Commercial Observer, Connect CRE, South Florida Business Journal, Florida YIMBY, The Next Miami, Miami Today), city and county records, company press releases, Axios Miami, local TV and WLRN. Read the articles with WebFetch. Use Firecrawl only when a page cannot be read any other way: at most 5 credits a day (Tal pays for them).
3. Pick 1 to 3 stories that matter to developers, investors and buyers. Skip if nothing material happened. Never repeat a story already in the archive; update it instead (new updatedAt).
4. Write each story in our own words. Every fact must appear in a source that was actually read; list only those sources. Paywalled article not readable: use it only if another readable source carries the same facts. Distinguish proposed from approved, reported from recorded. No speculation, no investment advice, no private outreach strategy, no personal contact details.
5. Photo: REQUIRED (Tal, Dec 21: "Cant have missing photos"; the build fails without one). In order: (a) our own listing image when the story is about one of our listings (credit the developer, sourceUrl = the official site); (b) a freely licensed Wikimedia Commons photo of the building, street or site; (c) a Commons photo of the neighbourhood or city. Never photos from news sites or agents. Save to public/news/ at 1600x900 WebP with credit, licence and source. Also save an 800x450 copy beside it as `<name>-800.webp` (phones load it; `npm test` fails if it is missing): `python3 -c "from PIL import Image; f='public/news/NAME'; Image.open(f+'.webp').convert('RGB').resize((800,450),Image.LANCZOS).save(f+'-800.webp',quality=76,method=6)"`. Commons search works through Firecrawl on the Commons API (1 credit); downloads from upload.wikimedia.org need about 2 minutes between files. Wikimedia: one request every few seconds; it rate-limits this workspace.
6. Run npm test and the build, check /news and the new story at 1440 and 390, push to main, confirm the live URL.
7. Tell Tal in 2 to 4 lines what went up (or that nothing qualified). Log it in docs/autopilot-log.md.
Add `related` links (listing, area page) to every story: those pages then show the story in an "in the news" block. If a project in the story is one of our listings, link it in the text's facts (area/address) and check our listing data against the story; changes to listing data still need a clear source.


## Install status (Dec 21, 2026)
Installed on main by Claude on Tal's request, from GPT's package. Changes from the package:
- Pages restyled in the site's Biscayne classes (`.g page`, `.intro`, `.readgrid`, `.blogcard`, `.seg`, `.facts`) instead of a CSS module; small news rules sit at the end of `src/app/biscayne.css`.
- Data file, validator and test are GPT's, unchanged: publish by editing `src/content/development-news.json` only.
- Category filters show only categories that have stories.
- Starter stories: 2 of 4 published after their sources were read (Doral land sale; Seaquarium lease, re-sourced to WLRN/Bisnow/NBC 6 because the "Resilient Aquarium LLC" tenant name could not be confirmed). The Aragon Avenue and ATMA stories are held in `data/news-held.json`: their key figures could not be checked against a readable source (ATMA's residence and hotel counts conflict between reports; the Dec 16 design-board outcome was not confirmed). Re-submit them with sources that state those facts.
- Photos (optional `image` field): only from an official source with permission, or a freely licensed source such as Wikimedia Commons (CC BY, CC BY-SA, public domain). Never take photos from news articles or agent sites. Save the file in `public/news/<name>.webp` (1600×900, cropped), never link to another site's image. Fill `src` (e.g. `/news/name.webp`), `width`, `height`, `alt` (what the photo shows and when), `credit` (author and year), `license`, `licenseUrl`, `sourceUrl` (the file's page) and `modified` ("cropped"). The page prints the credit and licence under the photo, as CC licences require. Every story needs a photo; see the daily check's step 5 for the order to look in.
- Keep titles to 60 characters or fewer (the page title tag uses the headline as is).
- Every fact in a story must appear in one of its listed sources. List only sources that were actually read.

## Daily publication (after initial feature is merged)
Update only `src/content/development-news.json` on a fresh branch; read/validate the current archive and preserve all existing articles and slugs. A new date is NOT sufficient reason to repeat an old story. Read at minimum the current archive and last 7 days of relevant reporting; check material facts against primary records or credible trade sources. If a story has materially changed, update the existing article and updatedAt rather than adding a duplicate. Never change previously published dates without a documented correction.

Format: the archive is an array of articles. Use one verified event per article, typically 1–3 articles/day:
- slug: unique lowercase kebab-case stable identifier.
- title, summary: original, factual, clear, concise. Do not copy article text or copyrighted graphics.
- category: exactly one of Acquisitions, Financing, Development, Zoning & policy, Land assembly, Construction, Business & tech, Market.
- area, optional address: verified names. No personal owner contact data or private brokerage strategies.
- eventDate: YYYY-MM-DD; eventDateLabel: describe what occurred on that date (e.g. Reported, Filed, Decision, Closing). If only report date is known, label it Reported.
- publishedAt, updatedAt: YYYY-MM-DD, Miami local calendar date. On correction preserve publishedAt and increment updatedAt.
- status: explicit verified status, not a misleading inference (e.g. "Application under review" or "Reported completed acquisition; deed not inspected").
- facts: array of {label,value}; include actual price, land size, buyer/seller, proposed density when verified; leave unavailable facts out or explicitly label unknown.
- sections: array of {heading,paragraphs:[string,...]}; use concise reporting, "Why it matters" analysis, and "What to watch." No markdown/HTML needed.
- sources: array of {name,url}; direct HTTPS URLs, not search results. At least one credible source per article; corroborate material claims where possible. Do not present as firsthand reporting if based on public coverage.

Keep the archive valid JSON. The validation module rejects malformed records, unsafe source URLs, duplicate slugs and invalid dates. Validate locally against `validateNews` and run the repo's checks. Use current blob SHA on GitHub file updates. On conflict, re-read and reconcile; never force-push or discard other contributions. If the archive approaches 750 KB, notify the owner and plan a backward-compatible partitioning scheme before adding further content. No new database queries are needed; static news pages regenerate with the ordinary GitHub/Vercel deployment.

Default editorial mode: create a content-only daily PR for owner review, unless the owner explicitly authorizes auto-publishing and the repository protections permit it. If write access is unavailable or the feature has not been merged, provide original drafts rather than claim they are uploaded. If no meaningful new verified event exists, skip publication rather than manufacture filler. Confirm the actual commit/PR and, after deployment, the public article URL before reporting it live.

## Public/private split
Keep the Monday personal briefing distinct from public news. Never publish private owner outreach advice, speculative acquisition targets, confidential diligence or investment recommendations. Public news is factual, dates sources, distinguishes proposed and approved figures, and labels analytical commentary as such.
