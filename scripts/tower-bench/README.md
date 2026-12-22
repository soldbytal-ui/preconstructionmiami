# Tower bench
Renders map models outside the site, for building and checking hand-made towers. Copy the folder to /home/claude/m5, add
public/tower-models.json, run `python3 -m http.server 8765` there, then:
- `models.ts`: register the models being worked on.
- `cmp.sh`: renders them side by side (`S="slug slug" AZ=28 EL=-5 X='lite=1' O=out.png bash cmp.sh`).
- `sheet.sh <offset> <count> gen|fin out.png`: stored rendering above each generated model.
- `bm.sh` then `node shotmap.js "name|slug=..&from=<bearing>&night=1"`: the real map layer without Mapbox.
- `grab.py key url`: pulls published renderings from a public page for reference, 2 s apart. Never publish them.
