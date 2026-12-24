# Draws each project's lot outline (yellow), tower (red), base (orange) and point (cyan) on an aerial photo, for looking only.
# First: curl https://preconstructionmiami.net/api/buildings-geojson -o b.json, then: python3 scripts/position-check.py "p['latitude']>25.95" n
import json,math,time,io,sys,urllib.request as u,re
from PIL import Image,ImageDraw
UA={'User-Agent':'PreconstructionMiamiNews/1.0 (https://preconstructionmiami.net)'}
d=json.load(open('b.json'));T={m['slug']:m for m in json.load(open('/home/claude/preconstructionmiami/public/tower-models.json'))['projects']}
P=[p for p in d['projects'].values() if eval(sys.argv[1],{'p':p}) and p['status']!='COMPLETED' and p.get('latitude')];P.sort(key=lambda p:-p['latitude'])
R=130;N=560
def get(s,b):
  return Image.open(io.BytesIO(u.urlopen(u.Request(f'https://services.arcgisonline.com/ArcGIS/rest/services/{s}/MapServer/export?bbox={b}&bboxSR=4326&imageSR=3857&size={N},{N}&format=png32&transparent=true&f=image',None,UA),timeout=40).read())).convert('RGBA')
box={};ring={}
for f in d['features']:
  i=f['properties'].get('id')
  g=f['geometry'];rs=[g['coordinates'][0]] if g['type']=='Polygon' else [c[0] for c in g['coordinates']]
  ring.setdefault(i,[]).extend(rs)
S=None;tiles=[]
for k,p in enumerate(P):
  la,lo=p['latitude'],p['longitude'];c=math.cos(math.radians(la))*111320;dy=R/111320;dx=R/c;b=f'{lo-dx},{la-dy},{lo+dx},{la+dy}'
  try:im=get('World_Imagery',b);time.sleep(1.5);im.alpha_composite(get('Reference/World_Transportation',b));time.sleep(1.5)
  except Exception as e:print(p['slug'],e);im=Image.new('RGBA',(N,N))
  D=ImageDraw.Draw(im);X=lambda x,y:((x-lo)*c/R*N/2+N/2,N/2-(y-la)*111320/R*N/2)
  rs=ring.get(p['id'],[]);
  for r in rs:D.line([X(*q[:2]) for q in r],fill='yellow',width=3)
  m=T.get(p['slug']);sx,sy=lo,la
  if rs:
    xs=[q[0] for r in rs for q in r];ys=[q[1] for r in rs for q in r];sx,sy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2
  if m:
    a=math.radians(m.get('rotation') or 0);X0,Y0=X(sx,sy)
    for w,h,col in((m['widthM'],m['depthM'],'red'),(m.get('podiumWidthM') or 0,m.get('podiumDepthM') or 0,'orange')):
      q=[(x*math.cos(a)-y*math.sin(a),x*math.sin(a)+y*math.cos(a)) for x,y in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2),(-w/2,-h/2))]
      D.line([(X0+x*N/2/R,Y0-y*N/2/R) for x,y in q],fill=col,width=3)
  D.ellipse([N/2-5,N/2-5,N/2+5,N/2+5],outline='cyan',width=3);D.rectangle([0,0,N,20],fill='black');D.text((4,3),f"{k} {p['slug'][:44]} | {p.get('address','')[:28]}",fill='white',font_size=13);tiles.append(im)
  if len(tiles)==8 or k==len(P)-1:
    S=Image.new('RGB',(N*4,N*2));[S.paste(t.convert('RGB'),(i%4*N,i//4*N)) for i,t in enumerate(tiles)];S.save(f'{sys.argv[2]}{k//8}.png');tiles=[]
print(len(P))
