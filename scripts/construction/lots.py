"""Works out, for each entry in data/construction.json, which county lots its tower stands on (data/construction-lots.json,
fetched by scripts/county/construction-lots.py), and prints how well the plain model fits them.
--save writes the better position back and the rest to data/construction-fit.json, which models.py reads, so the 3D city can clear them."""
import json, math, os, re, sys
from shapely.geometry import Polygon, Point
from shapely.affinity import rotate, translate
from shapely.ops import unary_union
R = os.path.dirname(os.path.abspath(__file__)) + '/../..'
NEAR = json.load(open(f'{R}/data/construction-lots.json'))
KX, KY = 100200, 110900

def foot(m):
    """Outline of the model in metres round its own middle, east and north."""
    T = m['towers']; w = max([m['widthM'] * m.get('podiumWidthFactor', 1)] + [2 * (abs(t['x']) + (max(t['widthM'], t['depthM']) if t.get('rotation') else t['widthM']) / 2) for t in T])
    d = max([m['depthM'] * m.get('podiumDepthFactor', 1)] + [2 * (abs(t['y']) + (max(t['widthM'], t['depthM']) if t.get('rotation') else t['depthM']) / 2) for t in T])
    return rotate(Polygon([(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)]), m.get('rotation', 0), origin=(0, 0))

def parcels(m, address):
    """Lots of the project (matched by street number and street, else the one under the pin) and everything else around it."""
    lat, lng = m['latitude'], m['longitude']; own, rest = [], []
    num, street = re.match(r'\s*(\d+)?\s*(.*)', address.split(',')[0]).groups(); word = [w for w in re.findall(r'[A-Z0-9]+', re.sub(r'(\d)(ST|ND|RD|TH)\b', r'\1', street.upper())) if w not in ('NE', 'NW', 'SE', 'SW', 'N', 'S', 'E', 'W', 'ST', 'STREET', 'AVE', 'AVENUE', 'DR', 'RD', 'TERRACE', 'BLVD')]
    L = []
    for n in NEAR.get(m['slug'], {}).get('near', []):
        P = Polygon([((x - lng) * KX, (y - lat) * KY) for x, y in n['ring']]).buffer(0); a = (n['address'] or '').upper()
        if P.is_empty or (P.area / P.convex_hull.area < 0.6 and P.area > 4000 and not a[:1].isdigit()): continue     # streets
        L.append((P, a, n['year'] or 0))
    hit = [k for k in L if num and k[1].split(' ')[0].split('-')[0] == num and all(w in k[1].split(' ')[1:] for w in word)]
    own = hit or [k for k in L if k[0].contains(Point(0, 0))]
    return own, [k for k in L if not any(k is o for o in own)]

def outline(own): return unary_union([p.buffer(0.6) for p, *_ in own]).buffer(-0.6) if own else None

def fit(m, address, tidy=True):
    """Best place for the model on its lots: moved, turned to the lot and, for generic blocks, with a smaller base."""
    own, rest = parcels(m, address); site = outline(own)
    if not site: return None
    F0 = foot(m)
    # a site too small for the tower was put together from its neighbours too: add those without a newer building, nearest first
    while site.area < F0.area * 1.15:
        c = [k for k in rest if k[2] < 1990 and k[0].area < 9000 and k[0].distance(site) < 3]
        if not c: break
        k = min(c, key=lambda k: k[0].centroid.distance(site.centroid)); own.append(k); rest = [r for r in rest if r is not k]; site = outline(own)
    new = unary_union([k[0] for k in rest if k[2] >= 1990]) if rest else Polygon()
    r = site.minimum_rotated_rectangle.exterior.coords; e = max(zip(r, r[1:]), key=lambda s: math.dist(*s)); long = math.degrees(math.atan2(e[1][1] - e[0][1], e[1][0] - e[0][0]))
    was = m.get('rotation', 0); turns = [was] + [t for t in ((long + 90) % 180 - 90, (long + 180) % 180 - 90) ]
    turns = [t if abs((t - was + 90) % 180 - 90) > 0.01 else was for t in turns]
    best = None
    bases = [(m.get('podiumWidthFactor', 1), m.get('podiumDepthFactor', 1), 1)]
    bases += [(min(bases[0][0], a), min(bases[0][1], a), z) for a, z in ((1.15, 1), (1, 1), (1, .85), (1, .72))]
    for bi, (pw, pd, z) in enumerate(bases):
        q = {**m, 'podiumWidthFactor': pw, 'podiumDepthFactor': pd, 'widthM': m['widthM'] * z, 'depthM': m['depthM'] * z, 'towers': [{**t, 'x': t['x'] * z, 'y': t['y'] * z, 'widthM': t['widthM'] * z, 'depthM': t['depthM'] * z} for t in m['towers']]}
        for t in dict.fromkeys(turns):
            F = foot({**q, 'rotation': t}); c = site.centroid
            for ux, uy in [(x, y) for x in range(-90, 91, 6) for y in range(-90, 91, 6)]:
                    if not site.contains(Point(ux, uy)): continue
                    G = translate(F, ux, uy)
                    inn = G.intersection(site).area / G.area; hit = G.intersection(new).area / G.area
                    s = inn - hit * 0.7 - 0.0012 * math.hypot(ux, uy) - (0.05 if t != was else 0) - (0, .03, .06, .11 if tidy else .2, .16 if tidy else .3)[bi]
                    if not best or s > best[0]: best = (s, ux, uy, t, pw, pd, z, inn, hit)
    return own, site, best

def rings(site, m):
    out = []
    for g in (getattr(site, 'geoms', [site]) if site else []):
        g = g.simplify(0.7); out.append([[round(m['longitude'] + x / KX, 6), round(m['latitude'] + y / KY, 6)] for x, y in g.exterior.coords])
    return out

if __name__ == '__main__':
    FIT = {}; raw = json.load(open(f'{R}/data/construction.json')); D = {p['slug']: p for p in raw['projects']}; bad = 0
    for m in json.load(open(f'{R}/public/construction-models.json'))['projects']:
        p = D[m['slug']]; m = {**m, 'latitude': p['latitude'], 'longitude': p['longitude']}; out = fit(m, p['address'], tidy='fit' in p or 'model' not in p)
        if not out: print('NO LOT', m['slug'], p['address'], [n['address'] for n in NEAR.get(m['slug'], {}).get('near', [])]); continue
        own, site, (s, ux, uy, t, pw, pd, z, inn, hit) = out
        if inn < 0.5: ux = uy = 0; t, pw, pd, z = m.get('rotation', 0), m.get('podiumWidthFactor', 1), m.get('podiumDepthFactor', 1), 1      # the register's lot is not the whole site: leave it where the source puts it
        flag = inn < 0.85 or hit > 0.03 or math.hypot(ux, uy) > 25
        if flag: print(f"{inn:.2f} hit {hit:.2f} move {ux},{uy} turn {m.get('rotation', 0):.0f}>{t:.0f} base {pw}/{pd} x{z}", m['slug'], '|', p['address'][:40], '|', [k[1] for k in own][:6], round(site.area))
        if '--save' in sys.argv:
            p['longitude'] = round(p['longitude'] + ux / KX, 6); p['latitude'] = round(p['latitude'] + uy / KY, 6)
            FIT[p['slug']] = {'rotation': round(t, 2), 'podiumWidthFactor': pw, 'podiumDepthFactor': pd, 'scale': z, 
                'lot': rings(translate(site, -ux, -uy), {**m, **{k: p[k] for k in ('latitude', 'longitude')}}) if site.area < 3.5 * foot(m).area else []}      # on a much bigger property the other buildings stay
    if '--save' in sys.argv: json.dump(raw, open(f'{R}/data/construction.json', 'w'), ensure_ascii=False, indent=1); json.dump(FIT, open(f'{R}/data/construction-fit.json', 'w'), separators=(',', ':'))
