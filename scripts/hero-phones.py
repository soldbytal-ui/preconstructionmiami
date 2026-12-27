"""Small upright opening pictures for phones: public/hero/*.webp and src/lib/hero-phones.json (picture address -> file).
Run a local build on port 3111 first, then: python3 scripts/hero-phones.py. Only new pictures are fetched."""
import io, json, os, re, time, hashlib, html, urllib.request as u
from PIL import Image
L = 'http://localhost:3111'; M = 'src/lib/hero-phones.json'; os.makedirs('public/hero', exist_ok=True)
get = lambda x: u.urlopen(u.Request(x, None, {'User-Agent': 'PreconstructionMiamiNews/1.0 (https://preconstructionmiami.net)'}), timeout=60).read()
old = json.load(open(M)) if os.path.exists(M) else {}; new = {}
pages = [p for p in re.findall(r'preconstructionmiami\.net(/[^<]*)</loc>', get(L + '/sitemap.xml').decode()) if p.startswith('/properties/') or p.startswith('/new-condos-')]
for p in pages:
    m = re.search(r'<header class="open[^>]*>.*?<img([^>]*)>', get(L + p).decode(), re.S)
    src = m and html.unescape(re.search(r' src="([^"]+)"', ' ' + m[1])[1])
    if not src or 'drawn' in m[0][:40] or src in new: continue
    if src in old and os.path.exists(f'public/hero/{old[src]}.webp'): new[src] = old[src]; continue
    im = Image.open(io.BytesIO(get(src if src.startswith('http') else L + src))).convert('RGB'); w, h = im.size
    if w / h < 0.72: continue  # already upright
    cw = round(h * 0.68); x = (w - cw) // 2; c = im.crop((x, 0, x + cw, h)); t = min(960, h)
    c = c.resize((round(t * 0.68), t), Image.LANCZOS)
    n = re.sub(r'[^a-z0-9-]', '', p.split('/')[-1].replace('new-condos-', 'area-')) + '-' + hashlib.md5(src.encode()).hexdigest()[:5]
    for q in (62, 52, 42, 34):
        c.save(f'public/hero/{n}.webp', quality=q, method=6)
        if os.path.getsize(f'public/hero/{n}.webp') < 95_000: break
    new[src] = n; time.sleep(0.4)
json.dump(new, open(M, 'w'), indent=0, sort_keys=True)
s = [os.path.getsize(f'public/hero/{n}.webp') for n in new.values()]; print(len(pages), 'pages', len(new), 'pictures', sum(s) // 1024, 'KB, largest', max(s) // 1024)
