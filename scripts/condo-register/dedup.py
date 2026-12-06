import json, urllib.request, time, re
T=open('/home/claude/work/ingest.token').read().strip(); K=open('/home/claude/work/anon.key').read().strip()
U='https://fnyrtptmcazhmoztmuay.supabase.co/functions/v1/building-ingest'
def upd(slug,patch):
    body=json.dumps({'action':'update','slug':slug,'patch':patch}).encode()
    return json.load(urllib.request.urlopen(urllib.request.Request(U,data=body,headers={'Content-Type':'application/json','x-ingest-token':T}),timeout=60))
def q(p): return json.load(urllib.request.urlopen(urllib.request.Request("https://fnyrtptmcazhmoztmuay.supabase.co/rest/v1/"+p,headers={'apikey':K}),timeout=60))
NOT={'the-lincoln','marina','delvista','tropic-bay-bldg-9'}
dups=[d for d in json.load(open('dups.json')) if d['new'] not in NOT]
clean=lambda a: re.sub(r'\s+(mngt office|condo ofc|aka .*|belle isle)\b.*?(?=,)','',a or '',flags=re.I)
done=[]
for d in dups:
    o=q(f"buildings?select=slug,address,zip,addressAliases&slug=eq.{d['old']}")[0]; n=q(f"buildings?select=slug,address,zip&slug=eq.{d['new']}")[0]
    patch={}
    if not o['address'] and n['address']: patch['address']=clean(n['address'])
    if not o['zip'] and n['zip']: patch['zip']=n['zip']
    if o['address'] and n['address'] and n['address'].split(',')[0].lower()!=o['address'].split(',')[0].lower():
        al=set(o['addressAliases'] or []); al.add(clean(n['address']).split(',')[0].strip()); patch['addressAliases']=sorted(al)
    r1=upd(o['slug'],patch) if patch else {'updated':0}
    r2=upd(n['slug'],{'latitude':None,'longitude':None,'note':f"Duplicate of /buildings/{o['slug']} (same building, registered address). Awaiting removal."})
    done.append((n['slug'],o['slug'],patch,r1,r2)); print(n['slug'],'->',o['slug'],patch,r1,r2,flush=True); time.sleep(0.8)
json.dump(done,open('dedup-done.json','w'),indent=1)
