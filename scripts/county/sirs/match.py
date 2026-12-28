import openpyxl,re,json,collections
from match import strict,B,town
def rows(f):
    r=list(openpyxl.load_workbook(f,read_only=True).active.iter_rows(values_only=True));h=[str(x) for x in r[0]]
    return [dict(zip(h,x)) for x in r[1:]]
def st(n):
    n=re.sub(r"\b(ASSOCIATION|ASSOC|ASSN|ASS'N|INCORPORATED|INC|SIRS|PROJECT|OWNERS|OWNER'S|CONDOMINUM|CONDOMINIM|CONDOMINIMUM|CORP|LLC)\b\.?",' ',(n or '').upper())
    return strict(n.replace(',',' '))
idx=collections.defaultdict(list)
for b in B:
    if b['zip'] and len(strict(b['name']))>3:idx[strict(b['name']),b['zip']].append(b)
hit={};n=0
for f,k in(('sirs0.xlsx',2),('sirs1.xlsx',1)):   # sirs0 = July 2025 and after, sirs1 = before
    for r in rows(f):
        z=str(r.get('Zip Code') or r.get('Zip') or '')[:5];c=str(r['County'] or '').upper()
        if not(c in('DADE','MIAMI-DADE','BROWARD','PALM BEACH') or z[:2] in('33','34')):continue
        n+=1
        for q in {st(r['Project Name']),st(r['Association Name'])}:
            m=idx.get((q,z),[])
            if len(m)==1:hit.setdefault(m[0]['slug'],[m[0]['name'],set(),r['Project Name'],r['Association Name'],m[0]['totalUnits']])[1].add(k)
print(n,len(hit),collections.Counter(tuple(sorted(v[1])) for v in hit.values()))
import random;random.seed(4)
for s in random.sample(sorted(hit),30):print(hit[s])
json.dump({s:max(v[1]) for s,v in sorted(hit.items())},open('sirs.json','w'),separators=(',',':'))
