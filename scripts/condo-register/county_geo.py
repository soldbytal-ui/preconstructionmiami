# Map positions for Miami-Dade profiles the Census lookup missed, from the county's public address points
import json, re, time, urllib.request, urllib.parse
T=open('/home/claude/work/ingest.token').read().strip()
F='https://building-ingest'
B='https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services/GeoAddressWCondo_gdb/FeatureServer/0/query'
U='https://fnyrtptmcazhmoztmuay.supabase.co/functions/v1/building-ingest'
r=json.load(open('rows.json')); g=json.load(open('regeo.json'))
todo=[x for x in r if not x['latitude'] and x['slug'] not in g and x['_county']=='Dade']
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
    where=f"HSE_NUM={num} AND ST_NAME LIKE '{name.replace(chr(39),chr(39)*2)}%' AND ZIP={x['zip']}"
    url=B+'?'+urllib.parse.urlencode({'where':where,'outFields':'HSE_NUM','returnGeometry':'true','outSR':'4326','resultRecordCount':1,'f':'json'})
    try:
        d=json.load(urllib.request.urlopen(url,timeout=40))
        f=d.get('features') or []
        if f: got[x['slug']]=(round(f[0]['geometry']['y'],6),round(f[0]['geometry']['x'],6))
    except Exception as e: print('err',x['slug'],e,flush=True)
    time.sleep(3)
print('tried',tried,'found',len(got),'of',len(todo),flush=True)
json.dump(got,open('county-geo.json','w'))
n=0
for slug,(lat,lng) in got.items():
    body=json.dumps({'action':'update','slug':slug,'patch':{'latitude':lat,'longitude':lng}}).encode()
    try: n+=json.load(urllib.request.urlopen(urllib.request.Request(U,data=body,headers={'Content-Type':'application/json','x-ingest-token':T}),timeout=60)).get('updated',0)
    except Exception as e: print('upd err',slug,e)
    time.sleep(0.8)
print('positions saved',n,flush=True)
