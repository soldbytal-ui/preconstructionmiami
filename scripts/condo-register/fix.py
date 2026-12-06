import json, urllib.request, time, csv, subprocess, io, re
T=open('/home/claude/work/ingest.token').read().strip()
U='https://fnyrtptmcazhmoztmuay.supabase.co/functions/v1/building-ingest'
def upd(slug,patch):
    body=json.dumps({'action':'update','slug':slug,'patch':patch}).encode()
    for a in range(3):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(U,data=body,headers={'Content-Type':'application/json','x-ingest-token':T}),timeout=60))
        except Exception as e: time.sleep(5)
    return {'error':'failed'}
fix=json.load(open('addr-fix.json')); ok=0
for x in fix:
    r=upd(x['slug'],{'address':x['address']}); ok+=r.get('updated',0); time.sleep(0.8)
print('addresses fixed',ok,'of',len(fix),flush=True)
# second geocode try for profiles without a position, with the cleaned address
rows=json.load(open('rows.json')); recs={x['project']:x for x in json.load(open('recs.json'))}
u=[x for x in rows if not x['latitude']]
with open('regeo.csv','w',newline='') as f:
    w=csv.writer(f)
    for x in u:
        p=[s.strip() for s in x['address'].split(',')]
        w.writerow([x['slug'],p[0],p[1] if len(p)>2 else '','FL',x['zip']])
out=subprocess.run(['curl','-s','-m','900','--form-string','benchmark=Public_AR_Current','-F','addressFile=@regeo.csv','https://geocoding.geo.census.gov/geocoder/locations/addressbatch'],capture_output=True,text=True).stdout
got={}
for r in csv.reader(io.StringIO(out)):
    if len(r)>5 and r[2]=='Match': lng,lat=map(float,r[5].split(',')); got[r[0]]=(round(lat,6),round(lng,6))
print('newly placed by census',len(got),'of',len(u),flush=True)
json.dump(got,open('regeo.json','w'))
n=0
for slug,(lat,lng) in got.items():
    r=upd(slug,{'latitude':lat,'longitude':lng}); n+=r.get('updated',0); time.sleep(0.8)
print('positions saved',n,flush=True)
