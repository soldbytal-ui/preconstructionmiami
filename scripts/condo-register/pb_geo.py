# Map positions for Palm Beach profiles the Census lookup missed, from Palm Beach County's public situs addresses
import json, re, time, urllib.request, urllib.parse
T=open('/home/claude/work/ingest.token').read().strip()
F='https://building-ingest'
B='https://pbcmaps.pbcgov.org/arcgis/rest/services/OpenData/open_data_v2/FeatureServer/0/query'
U='https://fnyrtptmcazhmoztmuay.supabase.co/functions/v1/building-ingest'
D={y['new'] for y in json.load(open('dups.json'))}; r=json.load(open('rows.json')); g=json.load(open('regeo.json')); g.update(json.load(open('county-geo.json'))); g.update(json.load(open('broward-geo.json'))); g.update(json.load(open('pb-geo.json')))
todo=[x for x in r if not x['latitude'] and x['slug'] not in g and x['_county']=='Palm Beach' and x['slug'] not in D]
DIRS={'N','S','E','W','NE','NW','SE','SW'}
TYPES={'ST','AVE','AV','DR','BLVD','RD','CT','PL','TER','WAY','LN','CIR','PKWY','HWY','TRL','PATH','STREET','AVENUE','DRIVE','ROAD','COURT','PLACE','TERRACE','LANE','BOULEVARD'}
def parts(addr):
    s=addr.split(',')[0].upper().replace('.','')
    m=re.match(r'^(\d+)[A-Z]?\s*(?:-\s*\d+)?\s+(.*)$',s)
    if not m: return None
    num,rest=m.groups(); w=rest.split()
    if w and w[0] in DIRS: w=w[1:]
    while w and (w[-1] in TYPES or w[-1] in DIRS): w=w[:-1]
    if not w: return None
    name=' '.join(w); name=re.sub(r'(\d+)(ST|ND|RD|TH)\b',r'\1',name)
    return num,name
got={}; tried=0
for x in todo:
    p=parts(x['address'])
    if not p: continue
    num,name=p; tried+=1
    where=f"STREET_NO='{num}' AND UPPER(STREET_NAME) LIKE '{name.replace(chr(39),chr(39)*2)}%' AND ZIP_CODE='{x['zip']}'"
    url=B+'?'+urllib.parse.urlencode({'where':where,'outFields':'OBJECTID','returnGeometry':'true','outSR':4326,'resultRecordCount':1,'f':'json'})
    try:
        d=json.load(urllib.request.urlopen(url,timeout=40))
        f=d.get('features') or []
        if f: q=f[0]['geometry']; got[x['slug']]=(round(q['y'],6),round(q['x'],6))
    except Exception as e: print('err',x['slug'],e,flush=True)
    time.sleep(3)
print('tried',tried,'found',len(got),'of',len(todo),flush=True)
prev=json.load(open('pb-geo.json')); prev.update(got); json.dump(prev,open('pb-geo.json','w'))
n=0
for slug,(lat,lng) in got.items():
    body=json.dumps({'action':'update','slug':slug,'patch':{'latitude':lat,'longitude':lng}}).encode()
    try: n+=json.load(urllib.request.urlopen(urllib.request.Request(U,data=body,headers={'Content-Type':'application/json','x-ingest-token':T}),timeout=60)).get('updated',0)
    except Exception as e: print('upd err',slug,e)
    time.sleep(0.8)
print('positions saved',n,flush=True)
