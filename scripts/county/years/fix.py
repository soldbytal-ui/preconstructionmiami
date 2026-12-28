import json,re,collections
from match import key,words
from addr import lev
o=json.load(open('addr.json'));typo=[];other=[]
for x in o:
    c,name,ad,z,u,n,ks,zs,g,slug,lat,lng,src=x
    ks=[k for k in ks if k]
    if len(ks)!=1 or not u or u<4 or not .95<=n/u<=1.05:continue
    raw=(ad or '').split(',')[0].upper();new=ks[0];k=key(raw)
    if re.search(r'\d\s*(-|&|/|TO|,)\s*\d',(ad or '').upper().rsplit(',',2)[0]) or len(re.findall(r'\b\d{3,}\b',ad.rsplit(',',2)[0]))>1:continue
    a,sa=(k.split(' ',1)+[''])[:2];b,sb=(new.split(' ',1)+[''])[:2]
    if re.sub(r'[^A-Z0-9]','',k)==re.sub(r'[^A-Z0-9]','',new):continue
    if re.sub(r'\W','',raw.replace('SOUTHWEST','SW'))==re.sub(r'\W','',new):continue
    r=(c,name,ad,z,u,n,new,zs,slug,lat,lng,g)
    if sa==sb and a!=b:typo.append(('num',)+r)
    elif a==b and lev(sa,sb)<=5 and set(re.findall(r'\d+',sa))&set(re.findall(r'\d+',sb)) or a==b and not re.search(r'\d',sa+sb) and lev(sa,sb)<=2:typo.append(('street',)+r)
    else:other.append(r)
json.dump(typo,open('typo.json','w'))
print(len(typo),collections.Counter(t[0] for t in typo),'other',len(other))
for t in typo:print(t[0][0],t[1],t[2],'|',t[3].rsplit(',',2)[0],t[4],'->',t[7],t[8][0],t[5],t[6])
