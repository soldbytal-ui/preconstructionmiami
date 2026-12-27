import json,re,collections
B=[b for b in json.load(open('b.json')) if not (b['note'] or '').startswith('Duplicate of')]
T={'STREET':'ST','AVENUE':'AVE','AV':'AVE','DRIVE':'DR','PLACE':'PL','PLAZA':'PLZ','BOULEVARD':'BLVD','TERRACE':'TER','TERR':'TER','TE':'TER','COURT':'CT','ROAD':'RD','LANE':'LN','CIRCLE':'CIR','PARKWAY':'PKWY','PKY':'PKWY','HIGHWAY':'HWY','CAUSEWAY':'CSWY','CAUSWAY':'CSWY','TRAIL':'TRL','TR':'TRL','WY':'WAY','NORTH':'N','SOUTH':'S','EAST':'E','WEST':'W','ISLE':'ISLE','CI':'CIR','LA':'LN','BL':'BLVD','CONCOURSE':'CONCOURSE'}
DIR={'N','S','E','W','NE','NW','SE','SW'}
def norm(a):
    w=re.sub(r'[^A-Z0-9 ]',' ',(a or '').upper()).split()
    if not w or not w[0].isdigit():return None
    w=[w[0]]+[T.get(x,x) for x in w[1:]]
    if 'SUNNY' in w and 'BEACH' in w:w.remove('BEACH')
    w=[re.sub(r'^(\d+)(ST|ND|RD|TH)$',r'\1',x) for x in w]
    return w
TYPES=set(T.values())-{'N','S','E','W'}|{'SQ','PATH','RUN','WALK','PT','LOOP','CV','XING','PASS'}
def key(a):
    w=norm(a)
    if not w:return None
    out=[w[0]]
    for i,x in enumerate(w[1:]):
        out.append(x)
        if x in TYPES and i>0:break
    if len(w)>len(out) and w[len(out)] in DIR and out[-1] in TYPES and len(out)>=3 and w[1] not in DIR: out.append(w[len(out)])
    return ' '.join(out)
def words(n): return {re.sub(r'S$','',x) for x in re.findall(r'[A-Z0-9]+',(n or '').upper())}-{'CONDO','CONDOMINIUM','COND','THE','AT','OF','A','NO','APT','APARTMENT','UNIT','UNDIV','INT','IN','COMMON','ELEMENT','BLDG','PHASE','AND','ON','DEC','I','CDO','CONDOMINIUMS'}
R=collections.defaultdict(list)
for r in json.load(open('md.json')):
    ks={key(r['a']),key(r['b'])}
    nm=re.split(r'\bUNIT\b|\bUNDIV\b|\bAPT\b',r['l'] or '')[0]
    for k in ks-{None}:R['md',k].append((int(r['YEAR_BUILT'] or 0),r['n'],nm,(r['z'] or '')[:5],r['PARENT_FOLIO']))
for r in json.load(open('pb.json')):
    k=key(' '.join(str(r[c]) for c in ['STREET_NUMBER','PRE_DIR','STREET_NAME','STREET_SUFFIX_ABBR'] if r[c]))
    if k:R['pb',k].append((int(r['YRBLT'] or 0),r['n'],r['SUBDIV_NAME'],'',r['MUNICIPALITY']))
eff=collections.Counter()
for r in json.load(open('bc.json')):
    k=key(' '.join(str(r[c]).strip() for c in ['SITUS_STREET_NUMBER','SITUS_STREET_DIRECTION','SITUS_STREET_NAME','SITUS_STREET_TYPE'] if r[c]))
    a=int(r['ACTUAL_YEAR_BUILT'] or 0);b=int(r['BLDG_YEAR_BUILT'] or 0);eff[(a>0,b>0,a==b,a<b)]+=r['n']
    if k:R['bc',k].append((a,r['n'],re.split(r'\bUNIT\b',r['LEGAL_LINE_1'] or '')[0],str(r['SITUS_ZIP_CODE'] or '')[:5],''))
def county(b):
    l=b['latitude']
    if l is None:
        s=' '.join(b['sources'] or []);return 'md' if 'Condo_MD' in s else None
    return 'md' if l<25.974 else 'bc' if l<26.33 else 'pb'
def match(b):
    c=county(b);cs=[c] if c else ['bc','pb','md']
    for c in cs:
        for a in [b['address']]+(b['addressAliases'] or []):
            k=key((a or '').split(',')[0]);rows=R.get((c,k),[])
            z=b.get('zip')
            rows=[r for r in rows if not(z and r[3] and r[3]!='00000' and r[3]!=z)]
            rows=[r for r in rows if r[0]>1880]
            if rows:return c,k,rows
    return None
DROP={'CONDO','CONDOMINIUM','CONDOMINIUMS','COND','THE','NO','OF','AT','CDO','A','AND','INC','ASSN','APTS','APARTMENTS','APARTMENT','APT'}
ROM={'I':'1','II':'2','III':'3','IV':'4','V':'5','VI':'6','ONE':'1','TWO':'2','THREE':'3','FOUR':'4','FIVE':'5'}
def strict(n):
    n=re.split(r'\bDECL?\b|\bUNIT\b|\bUNDIV\b|\bFILED\b| PER ',(n or '').upper().replace("'",''))[0]
    return ' '.join(sorted(ROM.get(re.sub(r'(?<=[A-Z]{3})S$','',x),re.sub(r'(?<=[A-Z]{3})S$','',x)) for x in re.findall(r'[A-Z0-9]+',n) if x not in DROP))
N=collections.defaultdict(dict);N2=collections.defaultdict(dict)
for (c,k),rows in R.items():
    for i,r in enumerate(rows):
        s=strict(r[2])
        if s and r[0]>1880:N[c,s][(r[4],k,r[0]) if c!='md' else (r[4],r[0])]=r+(k,)
        s=strict(re.split(r'\bCOND(?:O|OMINIUM)?\b',r[2] or '')[0])
        if s and r[0]>1880:N2[c,s][(r[4],k,r[0]) if c!='md' else (r[4],r[0])]=r+(k,)
def town(b):return ((b['address'] or '').split(',')+['',''])[-2].strip().upper()
def byname(b):
    return look(b,N) or look(b,N2)
def look(b,N):
    c=county(b);s=strict(b['name'])
    if not c or len(s)<4:return None
    rows=[r for r in N.get((c,s),{}).values() if (c=='pb' and r[4]==town(b)) or (c!='pb' and r[3] and r[3]==b.get('zip'))]
    if not rows and c!='pb' and len({r[3] for r in N.get((c,s),{}).values()})==1 and b['totalUnits'] and b['totalUnits']>=20: rows=[r for r in N[c,s].values()]
    if not rows:return None
    tot=sum(r[1] for r in rows);yy=collections.Counter()
    for r in rows:yy[r[0]]+=r[1]
    y,n=yy.most_common(1)[0]
    if n/tot<(.6 if max(yy)-min(yy)<=1 else .9):return None
    if not(b['totalUnits'] and .8<=tot/b['totalUnits']<=1.25):return None
    rec=re.search(r'in (\d{4})',b['note'] or '')
    if rec and y>int(rec[1])+3:return None
    return y,c,b['name'],b['totalUnits'],rows[0][2],tot,int(rec[1]) if rec else None
if __name__=='__main__':
    print('bcpa years',eff)
    st=collections.Counter();ok={};cmp=[]
    for b in B:
        m=match(b)
        if not m:st['none',county(b)]+=1;continue
        c,k,rows=m
        nw=words(b['name']);named=[r for r in rows if nw and len(nw&words(r[2]))/len(nw)>=.5]
        use=named or rows;tot=sum(r[1] for r in use);yy=collections.Counter()
        for r in use:yy[r[0]]+=r[1]
        y,n=yy.most_common(1)[0];rec=re.search(r'in (\d{4})',b['note'] or '');rec=int(rec[1]) if rec else None
        ratio=tot/b['totalUnits'] if b['totalUnits'] else None
        if n/tot<(.6 if max(yy)-min(yy)<=1 else .9):st['mixed years',c]+=1;continue
        if not named and not(ratio and .8<=ratio<=1.25):st['unsure name',c]+=1;continue
        if rec and y>rec+3:st['later than register',c]+=1;continue
        st['ok',c]+=1;ok[b['id']]=(y,c,b['name'],b['totalUnits'],use[0][2],tot,rec)
        if b['yearBuilt']:cmp.append((b['yearBuilt'],y,b['name'],b['address'],use[0][2]))
    more=[]
    for b in B:
        if b['id'] in ok:continue
        r=byname(b)
        if r:
            st['by name',r[1]]+=1;ok[b['id']]=r;more.append(r)
            if b['yearBuilt']:cmp.append((b['yearBuilt'],r[0],b['name'],b['address'],r[4]))
    print(sorted(st.items(),key=str));print(len(ok))
    print('compare',len(cmp),collections.Counter(a-b for a,b,*_ in cmp));print([x for x in cmp if abs(x[0]-x[1])>1])
    json.dump(ok,open('years.json','w'))
    big=[b for b in B if (b['totalUnits'] or 0)>=150];print('big',len(big),sum(b['id'] in ok or bool(b['yearBuilt']) for b in big))
    import random;random.seed(5);print('NAME',*random.sample(more,14),sep='\n');print(*random.sample(list(ok.values()),14),sep='\n')
    print('none ex',[ (b['name'],b['address'],key((b['address'] or '').split(',')[0])) for b in B if not match(b)][:0]);print([(b['name'],b['address'],b['totalUnits'],county(b)) for b in sorted(big,key=lambda b:-b['totalUnits']) if b['id'] not in ok and not b['yearBuilt']][:300:9])
