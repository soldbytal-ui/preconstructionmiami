# grab.py key url ... : list images on public pages, fetch the biggest named copies for reference, 2 s apart
import sys,re,subprocess,time,os
key=sys.argv[1]; os.makedirs('web',exist_ok=True); n=0; seen=set()
def get(u,o=None):
    r=subprocess.run(['curl','-sL','-m','30','-A','Mozilla/5.0',u]+(['-o',o] if o else []),capture_output=True); time.sleep(2); return r.stdout.decode('utf8','ignore')
for u in sys.argv[2:]:
    h=get(u); h=h.replace('"//','"https://'); us=re.findall(r'https?://[^"\'\s\\)]+?\.(?:jpe?g|png|webp)',h)
    for i in us:
        b=re.sub(r'-\d+x\d+(?=\.\w+$)','',i); 
        if b in seen or re.search(r'logo|icon|avatar|gravatar|banner|thumb|favicon|headshot',b,re.I): continue
        seen.add(b)
        if n>=int(os.environ.get('N','8')): break
        o=f'web/{key}{n}.img'; get(b,o)
        try:
            from PIL import Image; im=Image.open(o)
            if min(im.size)<350: continue
            print(f'{key}{n}',im.size,b[-110:]); n+=1
        except Exception: pass
