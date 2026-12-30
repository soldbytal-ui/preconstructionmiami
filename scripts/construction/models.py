"""Builds public/construction-models.json: one illustrative 3D profile per tower in data/construction.json.
Shapes are the plain archetypes the shared builder already uses (straight slab, flat or garden roof); only the position,
storeys and published height come from the sources. Where no height is published it is estimated from the storeys.
Each model takes the street-grid rotation of the nearest project model so it lines up with its neighbours.
Run: python3 scripts/construction/models.py"""
import json, math, os
R = os.path.dirname(os.path.abspath(__file__)) + '/../..'
data = json.load(open(f'{R}/data/construction.json'))
fits = json.load(open(f'{R}/data/construction-fit.json'))
known = json.load(open(f'{R}/public/tower-models.json'))['projects']

PALETTE = {   # glass, slab, frame, accent: one family per use, so the layer reads apart from homes for sale
  'office':      ('#5d7d93', '#c3ccd3', '#9fb0bd', '#3f5566'),
  'mixed':       ('#6a7f8c', '#cfd3d2', '#aeb6b8', '#4d5a62'),
  'rental':      ('#8a8f86', '#d9d3c7', '#bdb6a6', '#6f6a5e'),
  'condo':       ('#8a8f86', '#d9d3c7', '#bdb6a6', '#6f6a5e'),
  'residential': ('#8a8f86', '#d9d3c7', '#bdb6a6', '#6f6a5e'),
  'hotel':       ('#6b7f8a', '#e2ddd2', '#c2b8a6', '#8a745a'),
}
FLOOR_M = {'office': 4.3, 'mixed': 3.9}

def nearest_rotation(lat, lng):
    best, rot = 1e9, 0
    for k in known:
        d = math.hypot((k['longitude'] - lng) * 100200, (k['latitude'] - lat) * 110900)
        if d < best: best, rot = d, k.get('rotation', 0)
    return rot if best < 600 else 0

out = []
for p in data['projects']:
    use = p['use']; floors = p['floors'] or round(p['heightFt'] * 0.3048 / 4)   # no published count: only sets the base
    h = round(p['heightFt'] * 0.3048, 1) if p.get('heightFt') else round(floors * FLOOR_M.get(use, 3.4), 1)
    office = use in ('office', 'mixed')
    w, dpt = (54, 42) if office and h > 200 else (46, 34) if office else (44, 26) if floors > 20 else (70, 30)
    g, s, f, a = PALETTE[use]
    towers = [{'x': 0, 'y': 0, 'widthM': w, 'depthM': dpt, 'heightRatio': 1, 'rotation': 0}]
    note = (p.get('floorsNote') or '').lower()
    n = next((v for k, v in {'two': 2, 'twin': 2, 'three': 3, 'four': 4, 'seven': 7}.items() if k in note), 1)
    if 'first of' in note: n = 1   # only the first tower has published details
    if 'and' in note and n == 1: n = 2   # "towers of 25 and 20 storeys"
    if n > 1:   # several towers on one site: draw up to three side by side, the same illustrative block
        k = min(n, 3); gap = w + 14
        towers = [{'x': round((i - (k - 1) / 2) * gap), 'y': 0, 'widthM': w, 'depthM': dpt, 'heightRatio': 1, 'rotation': 0} for i in range(k)]
    if p['slug'] == 'mohawk-at-wynwood':   # two buildings, 12 and 8 storeys
        towers = [{'x': -20, 'y': 0, 'widthM': 46, 'depthM': 30, 'heightRatio': 1, 'rotation': 0},
                  {'x': 30, 'y': 6, 'widthM': 40, 'depthM': 28, 'heightRatio': 8 / 12, 'rotation': 0}]
        w, dpt = 46, 30
    out.append({
        'slug': p['slug'], 'id': 'c:' + p['slug'], 'confidence': 'illustrative',
        'shape': 'rect', 'widthM': w, 'depthM': dpt, 'form': 'straight', 'topScale': 1, 'cornerRadius': 0.04,
        'balconyDepth': 0 if office else 1.6, 'slabEvery': 1, 'mullionSpacing': 3.0 if office else 3.3,
        'verticalFins': office, 'glass': g, 'slab': s, 'frame': f, 'accent': a,
        'podiumFloors': (6 if h > 150 else 3) if office else (7 if floors > 20 else 1),
        'podiumWidthFactor': 1.35 if floors > 20 else 1.0, 'podiumDepthFactor': 1.45 if floors > 20 else 1.0,
        'roof': 'flat' if office else 'garden', 'crownRatio': 0.05,
        'towers': towers, 'latitude': p['latitude'], 'longitude': p['longitude'],
        'floors': floors, 'height': h, 'heightEstimated': not p.get('heightFt'),
        'rotation': nearest_rotation(p['latitude'], p['longitude']),
        'openCrown': False, 'canopy': False, 'masonry': False,
        'name': p['name'], 'use': use, 'status': p['status'],
    })
    m = p.get('model')   # per-project shape fitted to a published rendering (see modelNote in data/construction.json)
    if m:
        out[-1].update(m)
        if ('widthM' in m or 'depthM' in m) and 'towers' not in m:
            out[-1]['towers'] = [{'x': 0, 'y': 0, 'widthM': out[-1]['widthM'], 'depthM': out[-1]['depthM'], 'heightRatio': 1, 'rotation': 0}]
    q = fits.get(p['slug'])   # turned and, where the lot is narrow, slimmed to stand on its own lots (scripts/construction/lots.py)
    if q:
        o = out[-1]; z = q['scale']; o.update(rotation=q['rotation'], podiumWidthFactor=q['podiumWidthFactor'], podiumDepthFactor=q['podiumDepthFactor'], widthM=round(o['widthM'] * z, 1), depthM=round(o['depthM'] * z, 1), lot=q['lot'])
        if len(q['lot']) == 0: o.pop('lot')
        o['towers'] = [{**t, **{k: round(t[k] * z, 1) for k in ('x', 'y', 'widthM', 'depthM')}} for t in o['towers']]
json.dump({'version': 1, 'disclaimer': 'Illustrative shapes; position, storeys and published heights from the sources in data/construction.json.', 'projects': out},
          open(f'{R}/public/construction-models.json', 'w'), separators=(',', ':'))
print(len(out), 'models', [(m['slug'], m['height'], m['rotation']) for m in out])
