import json, csv, subprocess, os, time, io
recs=json.load(open('recs.json'))
out=json.load(open('geo.json')) if os.path.exists('geo.json') else {}
todo=[r for r in recs if r['project'] not in out]
print('to geocode',len(todo),flush=True)
for i in range(0,len(todo),2500):
    chunk=todo[i:i+2500]
    with open('chunk.csv','w',newline='') as f:
        w=csv.writer(f)
        for r in chunk: w.writerow([r['project'],r['street'],r['city'],'FL',r['zip']])
    for a in range(3):
        p=subprocess.run(['curl','-s','-m','900','--form-string','benchmark=Public_AR_Current','-F','addressFile=@chunk.csv','https://geocoding.geo.census.gov/geocoder/locations/addressbatch'],capture_output=True,text=True)
        if p.returncode==0 and p.stdout.count('\n')>len(chunk)*0.9: break
        print('retry',p.returncode,len(p.stdout),flush=True); time.sleep(30)
    for row in csv.reader(io.StringIO(p.stdout)):
        if len(row)<3: continue
        k=row[0]; 
        if row[2]=='Match':
            lng,lat=map(float,row[5].split(','))
            out[k]={'match':row[3],'std':row[4],'lat':lat,'lng':lng}
        else: out[k]={'match':row[2]}
    json.dump(out,open('geo.json','w')); print(i+len(chunk),'done',sum(1 for v in out.values() if 'lat' in v),'matched',flush=True)
    time.sleep(5)
