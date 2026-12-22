# Photos of finished buildings

Order of preference: a freely licensed photo we hold (credited); otherwise Google Street View, loaded live; posted photos from Google
Places on request. Component: `src/components/world/BuildingPhotos.tsx`, used on the 3D city map's card and on /buildings/<name>.

Google services (same key as the 3D map): Street View Static API and Places API (New). Until they are switched on, nothing shows.

| What | Free each month | After that | Daily limit that keeps it free |
|---|---|---|---|
| Street View picture | 10,000 | $7 per 1,000 | 322 |
| Posted photo (we show 4 per click) | 1,000 | $7 per 1,000 | 32 |
| Finding the place and its photo list | unlimited (IDs-only fields) | free | not needed |

Rules: never store Google's pictures or photo names; keep Google's name and each author's credit; keep the field masks at `places.id`
and `photos`, since any other field is billed at a higher rate. Prices read on Google's pages, December 2026.
