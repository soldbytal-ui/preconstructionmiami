import json,re,math,subprocess,time
from pull import PV,PB
Q='https://services.arcgis.com/JMAJrTsHNLrSsWf5/arcgis/rest/services/QAlertBCPA_Parcel_TaxRoll/FeatureServer/3'
def geo(u,where):
    r=subprocess.run(['curl','-s','-m','60','-G',u+'/query','--data-urlencode','where='+where,'-d','f=json','-d','returnGeometry=true','-d','outSR=4326','-d','outFields=OBJECTID','-d','resultRecordCount=1'],capture_output=True,text=True).stdout
    try:g=json.loads(r)['features'][0]['geometry']
    except Exception as e:return None
    if 'x' in g:return g['y'],g['x']
    p=[p for ring in g['rings'] for p in ring];xs=[q[0] for q in p];ys=[q[1] for q in p]
    return (min(ys)+max(ys))/2,(min(xs)+max(xs))/2
SKIP={'Las Olas Beach Club','Majestic Gardens H','Leisure Sands'} and {'Las Olas Beach Club','Majestic Gardens H'}
def title(s):
    w=s.split();o=[]
    for i,x in enumerate(w):
        if x in('N','S','E','W','NE','NW','SE','SW'):o.append(x)
        elif x.isdigit() and i>0:
            n=int(x);o.append(x+('th' if 10<=n%100<=20 else {1:'st',2:'nd',3:'rd'}.get(n%10,'th')))
        else:o.append({'MCNAB':'McNab'}.get(x,x.title()))
    return ' '.join(o)
out=[]
for t in json.load(open('typo.json')):
    kind,c,name,ad,z,u,n,new,zs,slug,lat,lng,g=t
    if name in SKIP:continue
    st,town=ad.split(',',1)
    na=(new.split()[0]+' '+st.split(' ',1)[1]) if kind=='num' else title(new)
    if name=='1800 Club' or name=='Presidential Corners':pass
    if c=='md':p=geo(PV,f"PARENT_FOLIO='{g}'")
    elif c=='bc':
        w=new.split();a=w[1] if w[1] in('N','S','E','W','NE','NW','SE','SW') else None;nm=' '.join(w[2 if a else 1:-1])
        p=geo(Q,f"SITUS_STREET_NUMBER='{w[0]}' AND SITUS_STREET_NAME='{nm}'"+(f" AND SITUS_STREET_DIRECTION='{a}'" if a else '')+f" AND SITUS_STREET_TYPE='{w[-1]}' AND SITUS_ZIP_CODE={zs[0]}")
    else:p=None
    time.sleep(1)
    d=math.hypot((p[0]-lat)*110540,(p[1]-lng)*111320*.9) if p and lat else None
    out.append(dict(slug=slug,name=name,was=ad,address=na+','+town,zipwas=z,zip=zs[0] or z,lat=p and round(p[0],6),lng=p and round(p[1],6),latwas=lat,lngwas=lng,moved=d and round(d)))
json.dump(out,open('fixes.json','w'),indent=0)
print(len(out),'no pos',[o['name'] for o in out if not o['lat']])
for o in out:print(o['name'],'|',o['was'],o['zipwas'],'->',o['address'],o['zip'],o['moved'])
