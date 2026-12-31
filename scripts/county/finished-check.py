"""Asks the county property layers for the year built on the lot of every unfinished project. The day a new year appears there, the building is finished or close to it.
Run once a month:  python3 scripts/county/finished-check.py > data/county-finished-check.csv
Miami-Dade answers from its live parcel layer; Broward and Palm Beach from the state's yearly one. Reads no owner names. One request every 2.5 seconds."""
import collections, csv, gzip, json, subprocess, sys, time
MD = 'https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services/PaParcelView_gdb/FeatureServer/0'
FL = 'https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0'
def ask(base, lat, lng, fields):
    k = dict(f='json', returnGeometry='false', geometry=f'{lng},{lat}', geometryType='esriGeometryPoint', inSR='4326', spatialRel='esriSpatialRelIntersects', outFields=fields, resultRecordCount='1000')
    r = subprocess.run(['curl', '-s', '-m', '60', '-G', base + '/query'] + sum([['--data-urlencode', f'{a}={b}'] for a, b in k.items()], []), capture_output=True, text=True).stdout
    try: return [f['attributes'] for f in json.loads(r)['features']]
    except Exception: return None
top = lambda xs: (collections.Counter(x for x in xs if x) .most_common(1) or [('', 0)])[0][0]
w = csv.writer(sys.stdout); w.writerow('slug,our status,our completion,county records on the lot,most common year built,records built 2023 or later,most common use,address in the register,latest sale'.split(','))
for p in sorted(json.load(gzip.open('data/saved-copy.json.gz'))['tables']['projects'], key=lambda p: p['slug']):
    if p['status'] == 'COMPLETED' or not p['latitude']: continue
    dade = p['latitude'] < 25.974
    for n in range(3):
        r = ask(MD if dade else FL, p['latitude'], p['longitude'], 'TRUE_SITE_ADDR_NO_UNIT,YEAR_BUILT,DOR_DESC,DOS_1,PRICE_1' if dade else 'PHY_ADDR1,ACT_YR_BLT,DOR_UC,SALE_YR1,SALE_PRC1')
        time.sleep(2.5 * (n + 1))
        if r is not None: break
    if r is None: w.writerow([p['slug'], p['status'], p['estCompletion'], 'no answer']); continue
    Y, D, A, S, C = ('YEAR_BUILT', 'DOR_DESC', 'TRUE_SITE_ADDR_NO_UNIT', 'DOS_1', 'PRICE_1') if dade else ('ACT_YR_BLT', 'DOR_UC', 'PHY_ADDR1', 'SALE_YR1', 'SALE_PRC1')
    yr = [int(x[Y] or 0) for x in r]
    w.writerow([p['slug'], p['status'], p['estCompletion'], len(r), top(yr), sum(y >= 2023 for y in yr), top(x[D] for x in r), top(x[A] for x in r), max([str(x[S]) for x in r if x[S] and (x[C] or 0) > 1000] or [''])]); sys.stdout.flush()
