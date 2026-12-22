"""Compare every listing's map point and lot outline with its street address.

Input: p.json, rows of {slug, address, area, lat, lng, fp: first point of the lot outline}, exported from `projects`.
One batch request to the US Census geocoder (free, no key). Prints listings more than 150 m off, and those it cannot match:
check these against the county parcels (Miami-Dade MD_LandInformation layers 24 and 26, Broward BCPA_Parcels layer 53).
"""
import json,re,csv,math,subprocess,sys
P=json.load(open(sys.argv[1] if len(sys.argv)>1 else "p.json"))
with open('in.csv','w') as f:
    w=csv.writer(f)
    for p in P:
        a=[x.strip() for x in (p['address'] or '').split(',')]
        street=a[0]; city=a[1] if len(a)>1 else ''; z=re.search(r'\b3\d{4}\b',p['address'] or '')
        w.writerow([p['slug'],street,city,'FL',z.group(0) if z else ''])
subprocess.run(['curl','-s','-m','280','--form','addressFile=@in.csv','--form','benchmark=Public_AR_Current','https://geocoding.geo.census.gov/geocoder/locations/addressbatch','-o','out.csv'])
d=lambda a,b,c,e:math.hypot((a-c)*111000,(b-e)*100000)
R={r[0]:r for r in csv.reader(open('out.csv'))}
n=0;rows=[]
for p in P:
    r=R.get(p['slug']); 
    if not p['lat']: print('NOPOINT',p['slug']);continue
    fd=d(p['lat'],p['lng'],p['fp'][1],p['fp'][0]) if p['fp'] else -1
    ad=-1;m=''
    if r and len(r)>5 and r[2]=='Match':
        x,y=map(float,r[5].split(',')); ad=d(p['lat'],p['lng'],y,x); m=r[3]+' '+r[4]; n+=1
    rows.append((ad,fd,p,m))
print(len(P),'matched',n)
for ad,fd,p,m in sorted(rows,key=lambda r:-max(r[0],r[1])):
    if ad>150 or fd>150: print(round(ad),round(fd),p['slug'],'|',p['address'],'|',p['area'],'|',p['lat'],p['lng'],'|',m)
print('NO MATCH');
for ad,fd,p,m in rows:
    if ad<0: print(p['slug'],'|',p['address'],'|',p['area'],p['lat'],p['lng'],round(fd))
