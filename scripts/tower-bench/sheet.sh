# sheet.sh <offset> <count> <v> <out> : rendering above model, 8 per row
cd /home/claude/m5; export NODE_PATH=$(npm root -g)
python3 - "$@" > args.txt <<'P'
import json,sys
o,n,v=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
for s in json.load(open('order.json'))[o:o+n]: print(f"{v}_{s}|slug={s}&v={v}&w=300&h=520&az=30&el=8")
P
mapfile -t A < args.txt; node shot.js "${A[@]}" | grep -v tris
python3 - "$@" <<'P'
import json,sys,os
from PIL import Image,ImageDraw
o,n,v,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]; S=json.load(open('order.json'))[o:o+n]; C=8; R=-(-len(S)//C)
I=Image.new('RGB',(C*300,R*900),'#dfe6ea'); d=ImageDraw.Draw(I)
for i,s in enumerate(S):
    x,y=(i%C)*300,(i//C)*900
    if os.path.exists(f'ref/{s}.webp'):
        r=Image.open(f'ref/{s}.webp').convert('RGB'); r.thumbnail((296,360)); I.paste(r,(x,y+18))
    m=Image.open(f'out/{v}_{s}.png').convert('RGBA'); I.paste(m,(x,y+380),m); d.text((x+3,y+3),f'{o+i} {s}'[:46],fill='black')
I.save(out)
P
