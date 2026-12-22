"""Small (720px wide) copies of the listings' gallery photos, for phones and cards.

The originals live in our photo storage; these copies ship with the site (public/gallery/<listing>/<photo>.webp) and
src/lib/gallery-small.json lists the ones that exist, so a photo without a copy keeps using its original.
Usage: python3 scripts/gallery-small.py "slug:g-1,g-2 slug2:g-1"   (only missing copies are made)
The list comes from projects.images->gallery, projects.mainImageUrl and blog_posts.featuredImage.
"""
import io, json, os, sys, time, urllib.request
from PIL import Image
S = 'https://fnyrtptmcazhmoztmuay.supabase.co/storage/v1/object/public/listing-media/projects/'
M = 'src/lib/gallery-small.json'
have = {k: v.split(',') for k, v in json.load(open(M)).items()} if os.path.exists(M) else {}
for d in os.listdir('public/gallery') if os.path.isdir('public/gallery') else []:       # copies from a run that was cut short
    have[d] = sorted(set(have.get(d, [])) | {f[:-5] for f in os.listdir('public/gallery/' + d)})
made = big = small = 0
for item in sys.argv[1].split():
    slug, names = item.split(':')
    for n in names.split(','):
        if n.endswith('-720') or n in have.get(slug, []): continue
        try: raw = urllib.request.urlopen(S + f'{slug}/{n}.webp', timeout=60).read()
        except Exception as e: print('skip', slug, n, e); continue
        im = Image.open(io.BytesIO(raw)).convert('RGB')
        if im.width > 720: im = im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS)
        o = io.BytesIO(); im.save(o, 'WEBP', quality=70, method=6)
        if o.tell() > len(raw) * 0.8: continue                 # the original is already small
        os.makedirs(f'public/gallery/{slug}', exist_ok=True); open(f'public/gallery/{slug}/{n}.webp', 'wb').write(o.getvalue())
        have.setdefault(slug, []).append(n); made += 1; big += len(raw); small += o.tell(); time.sleep(0.15)
json.dump({k: ','.join(sorted(have[k])) for k in sorted(have)}, open(M, 'w'), indent=0)
print(made, 'copies', round(big / 1e6, 1), 'MB ->', round(small / 1e6, 1), 'MB')
