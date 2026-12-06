import csv, re, json
from collections import defaultdict
rows=[]
for f,counties in [('Condo_MD.csv',{'Dade'}),('condo_PB.csv',{'Broward','Palm Beach'})]:
    for r in csv.DictReader(open(f,encoding='latin-1')):
        if r['County'] not in counties or r['Primary Status']!='Approved': continue
        rows.append(r)
print('approved rows',len(rows))
bad=0; recs=[]
for r in rows:
    full=re.sub(r'\s+',' ',r['Street City State Zip']).strip()
    m=re.match(r'^(.*?),\s*([^,]+?),\s*FL\s*,?\s*(\d{5})',full,re.I)
    if not m: bad+=1; continue
    street,city,z=m.groups()
    if re.search(r'\bP\.?\s?O\.?\s+BOX\b',street,re.I): bad+=1; continue
    recs.append({'project':r['Project Number'],'file':r['File Number'],'name':r['Condo Name'].strip(),'county':r['County'],
                 'street':street.strip(),'city':city.strip().title(),'zip':z,'units':int(r['Units'] or 0) if (r['Units'] or '').strip().isdigit() else None,
                 'recorded':r['Recorded Date'],'secondary':r['Secondary Status'],'assoc':r['Managing Entity Name']})
print('parsed',len(recs),'unparsed/po box',bad)
json.dump(recs,open('recs.json','w'))
from collections import Counter
print(Counter(x['county'] for x in recs))
print(Counter(x['secondary'] for x in recs).most_common(6))
import statistics
print('units median',statistics.median([x['units'] or 0 for x in recs]))
