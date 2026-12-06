import json, re, math, hashlib, collections
src=open('/home/claude/preconstructionmiami/scripts/county/batch.py').read()
exec(src[src.index('def dist'):src.index('CITY={')])   # dist(), clean(), addr()
exec(open('/home/claude/preconstructionmiami/scripts/county/join.py').read().split("rows=list(csv.DictReader")[0])  # norm()
recs=json.load(open('recs.json')); G=json.load(open('geo.json'))
Bs=json.load(open('bs.json')); P=json.load(open('ps.json')); H={h['name']:h['id'] for h in json.load(open('hoods.json'))}
REG={'Dade':'https://www2.myfloridalicense.com/sto/file_download/extracts/Condo_MD.csv','Broward':'https://www2.myfloridalicense.com/sto/file_download/extracts/condo_PB.csv','Palm Beach':'https://www2.myfloridalicense.com/sto/file_download/extracts/condo_PB.csv'}
CENSUS='https://geocoding.geo.census.gov/geocoder/'
CITYHOOD={'Miami Beach':'Miami Beach','Aventura':'Aventura','Sunny Isles Beach':'Sunny Isles Beach','Sunny Isles':'Sunny Isles Beach','Bal Harbour':'Bal Harbour','Key Biscayne':'Key Biscayne','Surfside':'Surfside','North Bay Village':'North Bay Village','Coral Gables':'Coral Gables','North Miami Beach':'North Miami Beach','Bay Harbor Islands':'Bay Harbor Islands','Coconut Grove':'Coconut Grove','Hollywood':'Hollywood','Fort Lauderdale':'Fort Lauderdale','Ft Lauderdale':'Fort Lauderdale','Ft. Lauderdale':'Fort Lauderdale','Pompano Beach':'Pompano Beach','Hallandale':'Hallandale Beach','Hallandale Beach':'Hallandale Beach','Boca Raton':'Boca Raton','Palm Beach':'Palm Beach','West Palm Beach':'West Palm Beach'}
known=[(x['latitude'],x['longitude'],x['neighborhoodId']) for x in P if x.get('latitude') and x.get('neighborhoodId')]
exist_addr={(norm(b['address']),(b.get('zip') or '')) for b in Bs if b.get('address')}
exist_addr_nozip={norm(b['address']) for b in Bs if b.get('address')}
slugs={b['slug'] for b in Bs}|{p['slug'] for p in P}
# one profile per street address and ZIP: phases and sections of one building share it
by=collections.defaultdict(list)
for r in recs: by[(norm(r['street']),r['zip'])].append(r)
rows=[]; skip=collections.Counter()
for (k,z),g in by.items():
    if not k or not k[0].isdigit(): skip['no street number']+=1; continue
    if (k,z) in exist_addr or k in exist_addr_nozip: skip['already has a profile']+=1; continue
    o=max(g,key=lambda r:r['units'] or 0)
    geo=next((G[r['project']] for r in g if 'lat' in G.get(r['project'],{})),None)
    lat,lng=(geo['lat'],geo['lng']) if geo else (None,None)
    if lat and any(p.get('latitude') and dist(lat,lng,p['latitude'],p['longitude'])<45 for p in P): skip['is a listed project']+=1; continue
    if lat and any(b.get('latitude') and dist(lat,lng,b['latitude'],b['longitude'])<25 for b in Bs): skip['already has a profile (position)']+=1; continue
    if re.search(r'\b(ste|suite|unit|apt|p\.?o\.? box)\b',o['street'],re.I): skip['office or unit address']+=1; continue
    name=clean(o['name'])
    if len(name)<3: skip['no usable name']+=1; continue
    city=o['city']
    if geo and geo.get('std'):
        parts=[x.strip() for x in geo['std'].split(',')]
        if len(parts)>=4: city=' '.join(w.capitalize() if w.upper() not in ('BY','THE') else w.lower() for w in parts[-3].split())
    city=re.sub(r'^Ft\.? ','Fort ',city); city=re.sub(r'(?i)^lauderdale[- ]by[- ]the[- ]se?a?$','Lauderdale-by-the-Sea',city)
    if city.upper() in ('UNINCORPORATED','UNINCORP','UNINC'): city='Miami'
    city={'Hallandale':'Hallandale Beach','Dania':'Dania Beach','Lake Worth':'Lake Worth Beach'}.get(city,city)
    hood=None
    if o['county']=='Dade' and lat:
        near=sorted((dist(lat,lng,a,b),n) for a,b,n in known)
        if near and near[0][0]<900: hood=near[0][1]
    if not hood: hood=H.get(CITYHOOD.get(city,''))
    base=re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
    slug=base
    if slug in slugs: slug=base+'-'+re.sub(r'[^a-z0-9]+','-',city.lower()).strip('-')
    n=2
    while slug in slugs: slug=f"{base}-{re.sub(r'[^a-z0-9]+','-',city.lower()).strip('-')}-{n}"; n+=1
    slugs.add(slug)
    units=sum((r['units'] or 0) for r in {r['project']:r for r in g}.values()) or None
    yrs=sorted({r['recorded'][-4:] for r in g if r['recorded']})
    note=f"Recorded as a condominium with the State of Florida in {yrs[0]}." if yrs else None
    if len(g)>1: note=(note+' ' if note else '')+f"The address holds {len(g)} condominium registrations (sections or phases)."
    rows.append({'id':hashlib.md5(('dbpr-'+o['project']).encode()).hexdigest(),'name':name,'slug':slug,'address':re.sub(r'\bA1a\b','A1A',addr(re.sub(r'\s*#\s*[^,\s]+','',o['street']),city)),'zip':z,
      'neighborhoodId':hood,'totalUnits':units,'latitude':round(lat,6) if lat else None,'longitude':round(lng,6) if lng else None,'tenure':'condo','note':note,
      'sources':[REG[o['county']],CENSUS],'_county':o['county'],'_raw':o['name'],'_projects':[r['project'] for r in g]})
print(len(rows),'new profiles;',dict(skip))
print(collections.Counter(r['_county'] for r in rows)); print('with position',sum(1 for r in rows if r['latitude']),' with area',sum(1 for r in rows if r['neighborhoodId']))
import random; random.seed(1)
for r in random.sample(rows,25): print(f"{r['_raw'][:40]:<40} -> {r['name']:<34} | {r['address']} | {r['zip']} | {r['totalUnits']}")
json.dump(rows,open('rows.json','w'))
