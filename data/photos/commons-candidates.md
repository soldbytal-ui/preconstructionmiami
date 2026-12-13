# Wikimedia Commons photo candidates for building profiles

Freely licensed (CC BY, CC BY-SA, CC0 or public domain) and at least 800 px wide. Each one still needs a visual check before upload.
Upload goes through the `media-fetch` edge function, which copies from upload.wikimedia.org into our listing-media bucket. It needs the ingest token, which this session does not have.

| Building (slug) | Commons file | Note |
|---|---|---|
| marquis | File:Marquis Miami 20090208.jpg, File:Marquis Miami at night.JPG, File:Marquis Miami 2011 street view.jpg | 6 free matches |
| icon-brickell-south-tower | File:Icon Brickell South Tower from the west.JPG | named for this tower |

Not yet searched, because Commons answered HTTP 429 (rate limit, retry-after 25 s) to this workspace: elysee-miami, marinablue, missoni-baia, plaza-on-brickell-tower-i/ii, opera-tower, mint, gran-paraiso, paraiso-bay, one-paraiso, w-miami-icon-brickell-tower-3, aria-on-the-bay, vizcayne-north/south, jade-at-brickell-bay, rise- and reach-brickell-city-centre, the-ivy, the-bond-on-brickell, trump-royale, paraiso-bayviews, the-grand, the-palace, met-1.
