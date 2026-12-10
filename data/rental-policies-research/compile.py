import json,re,urllib.request,collections
SRC={
 'cbb':{'name':'Condo Black Book','url':'https://www.condoblackbook.com/blog/miami-condos-that-allow-airbnb','date':'July 2026'},
 'rehub':{'name':'RE Hub Miami','url':'https://www.rehubmiami.com/blog/miami-condos-that-allow-short-term-rentals','date':'October 2026'},
 'mrs':{'name':'Miami Realty Solution','url':'https://miamirealtysolution.com/blog/miami-short-term-rental-condos-info','date':'undated'},
 'mls':{'name':'Bensimon Luxury (read from MLS lease fields)','url':'https://bensimonluxury.com/the-edit/miami-condo-buildings-short-term-rentals-2026/','date':'September 2026'},
 'thine':{'name':'Thine Agency building profile','url':'https://www.thineagency.com/','date':'read December 2026'},
}
def cat(rule):
    r=rule.lower()
    if re.search(r'6[- ]month',r): return 'six-month'
    if re.search(r'(90|120) days|[34]\+?[- ]months?',r): return 'three-month'
    if re.search(r'\b(30|31)[- ]days?|1 month',r): return 'monthly'
    if re.search(r'daily|nightly|3 days|3-night|\b1 (?:day|week) minimum',r): return 'short-term'
    raise SystemExit('uncategorised: '+rule)
def per_year(rule):
    m=re.search(r'(\d+) (?:times?|leases)',rule) or re.search(r'(\d+) times? a year',rule)
    return int(m.group(1)) if m else None
B=collections.OrderedDict()
def add(src,name,area,rule,kind=None,url=None,address=None):
    b=B.setdefault(name,{'name':name,'area':area,'claims':[]})
    if kind: b['kind']='new' if kind=='N' else 'existing'
    if address: b['address']=address
    b['claims'].append({'source':src,'rule':rule,'category':cat(rule),'perYear':per_year(rule),**({'url':url} if url else {})})
for src in ('cbb','rehub','mrs','mls'):
    for line in open(src+'.txt'):
        p=[x.strip() for x in line.strip().split('|')]
        if len(p)<3: continue
        add(src,p[0],p[1],p[2],p[3] if len(p)>3 else None)
for line in open('thine.txt'):
    p=[x.strip() for x in line.strip().split('|')]
    if len(p)<5 or re.match(r'(12|24) months',p[2]): continue  # yearly-lease buildings stay out, as for the other lists
    add('thine',p[0],p[1],p[2],None,p[3],p[4])
# our own pages
key=open('/home/claude/work/anon.key').read().strip()
def q(path):
    return json.load(urllib.request.urlopen(urllib.request.Request("https://fnyrtptmcazhmoztmuay.supabase.co/rest/v1/"+path,headers={'apikey':key,'Authorization':'Bearer '+key}),timeout=40))
projects=q("projects?select=slug,name,status&limit=1000")
# Every building profile, read 1,000 at a time; the rental lists cover Miami-Dade, so Broward and Palm Beach profiles are left out
buildings=[]
for off in range(0,20000,1000):
    page=q(f"buildings?select=slug,name,sources,note&order=id&offset={off}&limit=1000"); buildings+=page
    if len(page)<1000: break
buildings=[b for b in buildings if not any('condo_PB.csv' in str(x) for x in (b.get('sources') or [])) and not (b.get('note') or '').startswith('Duplicate of')]
REG={b['slug'] for b in buildings if 'https://geocoding.geo.census.gov/geocoder/' in (b.get('sources') or [])}
bare=lambda s: re.sub(r'^the\s+','',re.sub(r'\(.*?\)','',s).strip().lower())
STOP=set('the residences residence miami hotel and at by on of condo condominium tower towers club brickell beach private collection'.split())
def norm(s,keep=()):
    w=[x for x in re.sub(r'[^a-z0-9 ]',' ',s.lower().replace('&',' and ')).split() if x not in STOP or x in keep]
    return ' '.join(w)
idx={}
for kind,rows in (('properties',projects),('buildings',buildings)):
    for r in rows: idx.setdefault(norm(r['name']),[]).append((kind,r['slug'],r['name'],r.get('status')))
MANUAL={'Bay Harbor Towers':'/properties/bay-harbor-towers','Cove Miami':'/properties/cove-miami','The Crosby':'/properties/the-crosby-miami-worldcenter','14 ROC':'/properties/14roc-miami','Legacy Hotel & Residences':'/properties/legacy-at-miami-worldcenter','Icon Brickell III (W Miami)':'/buildings/w-miami-icon-brickell-tower-3','Axis on Brickell':'/buildings/axis-at-brickell-village','Brickell House':'/buildings/brickell-house','Dua Miami (SLS Brickell)':'/buildings/sls-brickell','Setai':'/buildings/setai-resort-residences','Murano Grande':'/buildings/murano-grande-at-portofino','Continuum North Tower':'/buildings/continuum-on-south-beach-north-tower','Acqualina':'/buildings/acqualina-ocean-residences-resort','Carillon Miami Beach (Center Tower)':'/buildings/central-carillon-beach','Cite on the Bay':'/buildings/cite','5600 Collins':'/buildings/5600','Commodore Club South':'/buildings/commodore-club-south-at-key-biscayne','Vizcayne':'/buildings/vizcayne-north'}
NOLINK={'One Miami','Faena Hotel Residences','Icon South Beach'}
NEWKIND={p['slug'] for p in projects if p.get('status') not in ('COMPLETED',)}
out=[];matched=[]
for b in B.values():
    cats=sorted({c['category'] for c in b['claims']})
    b['category']=cats[0] if len(cats)==1 else 'disputed'
    b['sources']=len({c['source'] for c in b['claims']})
    b.setdefault('kind','existing')
    n=norm(re.sub(r'\(.*?\)','',b['name']))
    hit=idx.get(n)
    if b['name'] in MANUAL: b['href']=MANUAL[b['name']]
    elif hit and n and len(hit)==1 and b['name'] not in NOLINK and not (hit[0][1] in REG and bare(hit[0][2])!=bare(b['name'])):
        # profiles taken from the state register link only on the full name, since their names are often generic
        b['href']=f"/{hit[0][0]}/{hit[0][1]}"; matched.append((b['name'],hit[0][2],b['href']))
        if hit[0][0]=='properties' and hit[0][3] not in ('COMPLETED',): b['kind']='new'
    out.append(b)
for b in out:
    if b.get('href','').startswith('/properties/'): b['kind']='new' if b['href'].split('/')[-1] in NEWKIND else b['kind']
out.sort(key=lambda b:(b['area'],b['name'].lower().replace('the ','')))
json.dump({'sources':SRC,'checked':'2026-12-03','buildings':out},open('rental-policies.json','w'),indent=1)
print(collections.Counter(b['category'] for b in out)); print('2+ sources:',sum(b['sources']>1 for b in out),'of',len(out))
print('disputed:',[b['name'] for b in out if b['category']=='disputed'])
print('matched to our pages',len(matched)); [print('  ',m) for m in matched]
print('projects',len(projects),'buildings',len(buildings))
