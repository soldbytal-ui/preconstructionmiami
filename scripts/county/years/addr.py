from match import *
import math
out=[]
# all county addresses and years per condo name
G=collections.defaultdict(lambda: collections.defaultdict(int)); Z=collections.defaultdict(set); PF={}
for (c,k),rows in R.items():
    for r in rows:
        for nm in {strict(r[2]),strict(re.split(r'\bCOND(?:O|OMINIUM)?\b',r[2] or '')[0])}:
            if len(nm)<4: continue
            g=(c,nm,r[4]);G[g][k]+=r[1];Z[g].add(r[3])
            if c=='md':PF[g]=r[4]
by=collections.defaultdict(list)
for g in G:by[g[0],g[1]].append(g)
st=collections.Counter()
for b in B:
    c=county(b);s=strict(b['name']);k=key((b['address'] or '').split(',')[0])
    if not c or not k or len(s)<4:continue
    gs=by.get((c,s),[])
    if c=='pb':gs=[g for g in gs if g[2]==town(b)]
    if len(gs)!=1:st['name not unique' if gs else 'no name']+=1;continue
    g=gs[0];ks=G[g];n=sum(ks.values())//(2 if c=='md' else 1) if len(ks)>1 and c=='md' else sum(ks.values())
    if (c,k) in R and any(strict(r[2])==s or strict(re.split(r'\bCOND',r[2] or '')[0])==s for r in R[c,k]):st['same']+=1;continue
    st['differs']+=1;out.append((c,b['name'],b['address'],b['zip'],b['totalUnits'],n,sorted(ks,key=lambda x:-ks[x])[:6],sorted(Z[g]),g[2],b['slug'],b['latitude'],b['longitude'],b['sources'][0] if b['sources'] else ''))
print(st);json.dump(out,open('addr.json','w'))
def lev(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a):
        p,d[0]=d[0],i+1
        for j,y in enumerate(b):p,d[j+1]=d[j+1],min(d[j+1]+1,d[j]+1,p+(x!=y))
    return d[-1]
cls=collections.Counter()
for o in out:
    k=key(o[2].split(',')[0]);ks=o[6]
    a,b_=k.split(' ',1) if ' ' in k else (k,'')
    ss=[x for x in ks if x.split(' ',1)[-1]==b_]
    t='same street' if ss else 'other'
    cls[t]+=1
    if t=='same street':
        near=min(abs(int(x.split()[0])-int(re.sub(r'\D','',a)or 0)) for x in ss if x.split()[0].isdigit()) if any(x.split()[0].isdigit() for x in ss) else None
        cls['num diff <=60' if near is not None and near<=60 else 'num diff big']+=1
print(cls)
import random;random.seed(1)
for o in random.sample([o for o in out],45):print(o[0],o[1],'|',o[2],o[3],o[4],'| county',o[5],o[6][:4],o[7][:2])
