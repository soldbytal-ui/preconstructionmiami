# Every registered condominium in Miami-Dade, Broward and Palm Beach

Built 6 Dec 2026 (Tal: "set everything up for every existing condominium in south Florida to get IDX").

- **Source of names, addresses, ZIP codes, residences, recorded dates:** State of Florida DBPR condominium register,
  `Condo_MD.csv` (Dade and Monroe; Monroe left out) and `condo_PB.csv` (Broward and Palm Beach). Status "Approved" only
  ("Acknowledged" filings are not yet recorded and can be new projects).
- **Map position and the town name:** US Census Bureau batch geocoder (Public_AR_Current), one request per 2,500 addresses.
  About 78% matched; the rest have no position (no map label) but keep address and ZIP for listing matching.
- **One profile per street address and ZIP.** Phases or sections registered at one address are merged, residences summed.
- **Skipped:** registrations whose address has no street number (mostly large communities such as Century Village,
  744 addresses), office or unit addresses, addresses that already have a profile, and listed new projects.
- **Search engines:** these profiles carry the Census source marker and are kept out of search results and the sitemap
  (`isRegisterOnly` in `src/lib/buildings.ts`) until they have live listings or a confirmed fact.

Run order (in a work folder): `parse.py`, `geo.py`, then `build.py`, which writes `rows.json`
(copied here as `data/condo-register-profiles-2026-12-06.json`).
