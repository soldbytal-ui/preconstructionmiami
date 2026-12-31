"""Finds the lot under each entry in data/construction.json, so the 3D city can clear it and stand the illustrated tower on it.
Writes data/construction-lots.json: slug -> {address in the register, ring}. Miami-Dade's live parcel layer, else the state's. No owner names are read. One request every 2.5 seconds."""
import json, math, subprocess, sys, time
MD = 'https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services/PaParcelView_gdb/FeatureServer/0'
FL = 'https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0'
OUT = 'data/construction-lots.json'
try: done = json.load(open(OUT))
except Exception: done = {}
for p in json.load(open('data/construction.json'))['projects']:
    if p['slug'] in done: continue
    dade = p['latitude'] < 25.974; ad = 'TRUE_SITE_ADDR_NO_UNIT' if dade else 'PHY_ADDR1'; yr = 'YEAR_BUILT' if dade else 'ACT_YR_BLT'
    k = dict(f='json', returnGeometry='true', outSR='4326', geometryPrecision='6', geometry=f"{p['longitude']},{p['latitude']}", geometryType='esriGeometryPoint', inSR='4326', spatialRel='esriSpatialRelIntersects', distance='45', units='esriSRUnit_Meter', outFields=f'{ad},{yr}', resultRecordCount='400')
    r = subprocess.run(['curl', '-s', '-m', '60', '-G', (MD if dade else FL) + '/query'] + sum([['--data-urlencode', f'{a}={b}'] for a, b in k.items()], []), capture_output=True, text=True).stdout
    time.sleep(2.5)
    try: F = json.loads(r)['features']
    except Exception: print('no answer', p['slug'], r[:80]); continue
    seen = {}
    for f in F:
        if f.get('geometry'):
            R = max(f['geometry']['rings'], key=len); seen.setdefault(json.dumps(R), [f['attributes'].get(ad), f['attributes'].get(yr), 0])[2] += 1
    done[p['slug']] = {'near': [{'address': a, 'year': y, 'records': n, 'ring': json.loads(g)} for g, (a, y, n) in seen.items()]}
    json.dump(done, open(OUT, 'w'))
print(len(done))
