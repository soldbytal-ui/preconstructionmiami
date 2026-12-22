import glob,sys,re
from PIL import Image,ImageDraw
W=Image.new('RGB',(2200,int(sys.argv[2])),'white');d=ImageDraw.Draw(W);x=y=0
for f in sorted(glob.glob('web/*.img')):
    if not re.search(sys.argv[1],f): continue
    try: i=Image.open(f).convert('RGB')
    except Exception: continue
    i.thumbnail((700,430)); 
    if x+i.width>2200: x=0;y+=446
    W.paste(i,(x,y+14)); d.text((x,y),f,fill='red'); x+=i.width+4
W.save('refs5.png')
