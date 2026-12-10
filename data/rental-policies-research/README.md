# Rental policies: how data/rental-policies.json is made

`compile.py` reads the five lists here (thine.txt grew from 17 to 257 Thine Agency building profiles on 10 Dec 2026 (all of its condo sitemap that gives a policy and a Miami-Dade address), read one page every 2.5 s; 12- and 24-month buildings are skipped) (one per published source, typed in from the pages on 3 Dec 2026), groups
each building by minimum stay, flags buildings whose sources disagree, links buildings to our own pages by name,
and writes `rental-policies.json` (copy it to `data/rental-policies.json`). Miami-Dade buildings only; 12-month
buildings and ones a source marks unconfirmed are left out. To add a building, add a line to the right list (or a
new list with its source in `SRC`) and re-run. It expects the Supabase anon key at /home/claude/work/anon.key.

When the MLS feed is on, units for sale and rent can be attached per building from the `href` slugs.
