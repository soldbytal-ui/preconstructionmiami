"""Share pictures (1200x630) for listings with no photo: our own tower illustration on a sky, with the name.
Run: python3 scripts/share-cards.py data.json   (list of {slug, name, line}); writes public/share/<slug>.jpg and src/lib/share-cards.json"""
import json, sys, os, glob
from PIL import Image, ImageDraw, ImageFont
F = '/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans[opsz,wght].ttf'
def font(px, w):
    f = ImageFont.truetype(F, px); f.set_variation_by_axes([14, w]); return f
def wrap(d, t, f, w):
    out = ['']
    for x in t.split():
        y = (out[-1] + ' ' + x).strip()
        if d.textlength(y, font=f) > w and out[-1]: out.append(x)
        else: out[-1] = y
    return out
os.makedirs('public/share', exist_ok=True)
for p in json.load(open(sys.argv[1])):
    W, H = 1200, 630; im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(a + (b - a) * k) for a, b in zip((176, 208, 228), (240, 243, 240))))
    m = Image.open(f"public/skyline/{p['slug']}.webp").convert('RGBA'); m = m.crop(m.getbbox())
    k = min(500 / m.width, 570 / m.height); m = m.resize((int(m.width * k), int(m.height * k)), Image.LANCZOS)
    im.paste(m, (W - 330 - m.width // 2, H - 28 - m.height), m)
    n, y = 62, 0
    while len(wrap(d, p['name'], font(n, 700), 500)) > 3: n -= 4
    f = font(n, 700); L = wrap(d, p['name'], f, 500); y = 250 - len(L) * n * 0.55
    for l in L: d.text((64, y), l, font=f, fill=(16, 42, 46)); y += n * 1.1
    y += 16; g = font(30, 500)
    for l in wrap(d, p['line'], g, 500): d.text((64, y), l, font=g, fill=(40, 74, 78)); y += 40
    d.text((64, 540), 'PreConstructionMiami.net', font=font(26, 700), fill=(0, 104, 92)); d.text((64, 576), 'Our illustration, not the developer’s rendering', font=font(20, 400), fill=(66, 92, 96))
    im.save(f"public/share/{p['slug']}.jpg", quality=84, optimize=True, progressive=True)
json.dump(sorted(os.path.basename(f)[:-4] for f in glob.glob('public/share/*.jpg')), open('src/lib/share-cards.json', 'w'))
