import json,re,subprocess
s=open('/home/claude/preconstructionmiami/src/lib/supabase.ts').read()
key=re.search(r"'(eyJ[^']+)'",s).group(1);out=[]
for o in range(0,20000,1000):
    r=json.loads(subprocess.run(['curl','-s','-m','60',f'https://fnyrtptmcazhmoztmuay.supabase.co/rest/v1/buildings?select=id,name,slug,address,zip,floors,totalUnits,yearBuilt,heightM,latitude,longitude,note,sources,addressAliases&order=id&offset={o}&limit=1000','-H','apikey: '+key],capture_output=True,text=True).stdout)
    out+=r
    if len(r)<1000:break
json.dump(out,open('b.json','w'));print(len(out))
