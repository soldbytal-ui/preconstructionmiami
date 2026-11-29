import csv, json, re, sys, time, urllib.parse, urllib.request, os
exec(open('join.py').read().split("rows=list(csv.DictReader")[0])   # norm()
B="https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services/GeoAddressWCondo_gdb/FeatureServer/0/query?"
def q(**p):
    p['f']='json'
    for a in range(3):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request(B+urllib.parse.urlencode(p),headers={'User-Agent':'preconstructionmiami.net building profiles'}),timeout=60))
            if 'error' in d: raise RuntimeError(d['error'])
            time.sleep(2.5); return d
        except Exception as e: print('retry',e,file=sys.stderr); time.sleep(10)
    return None
rows=list(csv.DictReader(open('dbpr.csv',encoding='latin-1')))
done={o['project'] for o in json.load(open('joined.json'))}
ZIPS={'33131','33130','33132','33137','33129','33133','33139','33140','33141','33154','33160','33180','33149','33134','33146','33138','33136','33127','33181'}
cand=[]
for r in rows:
    try: u=int(r['Units'] or 0)
    except: u=0
    full=r['Street City State Zip']; z=re.search(r'(\d{5})(-\d{4})?\s*$',full)
    m=re.match(r'\s*(\d+)\s+(.*?),',full)
    if u<80 or r['Project Number'] in done or not z or z.group(1) not in ZIPS or not m: continue
    if re.search(r'suite|ste |#|p\.?o\.? box',full.split(',')[0],re.I): continue
    cand.append((r,int(m.group(1)),z.group(1),u))
print(len(cand),'to look up',flush=True)
out=json.load(open('geo.json')) if os.path.exists('geo.json') else {}
for i,(r,num,z,u) in enumerate(cand):
    k=r['Project Number']
    if k in out: continue
    where=f"HSE_NUM={num} AND ZIP={z}"
    c=q(where=where,returnCountOnly='true')
    if c is None: break
    n=c.get('count',0); rec=None
    if n:
        d=q(where=where,outFields='PARENT_FOLIO,SNAME,MAILING_MUNIC',resultRecordCount=1,outSR=4326)
        if d and d.get('features'): f=d['features'][0]; rec={**f['attributes'],**(f.get('geometry') or {})}
    out[k]={'name':r['Condo Name'],'addr':r['Street City State Zip'],'units':u,'recorded':r['Recorded Date'],'countyUnits':n,'rec':rec}
    if i%20==0: json.dump(out,open('geo.json','w')); print(i,len(out),flush=True)
json.dump(out,open('geo.json','w')); print('done',len(out))
