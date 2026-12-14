"""Builds public/motion/roads.json: a small road graph for the simulated traffic on the 3D map.
Source: Miami-Dade County GIS, MD_LandInformation MapServer layers 71 (Highways) and 72 (Major Roads), public.
Output: nodes [[lng,lat],...] (6 decimals), edges [[a,b,kind,[lng,lat,...interior]],...]; kind 0 highway, 1 major road.
Run: python3 scripts/motion/roads.py <folder with highways.geojson and majorroads.geojson>"""
import json,sys,math
src=sys.argv[1]
nodes={};nl=[]
def node(p):
    k=(round(p[0],5),round(p[1],5))
    if k not in nodes: nodes[k]=len(nl); nl.append([round(p[0],6),round(p[1],6)])
    return nodes[k]
def simplify(pts,tol=2.5e-5):
    if len(pts)<3: return pts
    a,b=pts[0],pts[-1]; dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1e-12
    d=[abs(dy*(p[0]-a[0])-dx*(p[1]-a[1]))/L for p in pts[1:-1]]
    i=max(range(len(d)),key=d.__getitem__)
    if d[i]<tol: return [a,b]
    return simplify(pts[:i+2],tol)[:-1]+simplify(pts[i+1:],tol)
edges=[]
for kind,f in [(0,'highways'),(1,'majorroads')]:
    for ft in json.load(open(f'{src}/{f}.geojson'))['features']:
        g=ft['geometry']
        if not g: continue
        lines=[g['coordinates']] if g['type']=='LineString' else g['coordinates']
        for ln in lines:
            if len(ln)<2: continue
            ln=simplify(ln)
            a,b=node(ln[0]),node(ln[-1])
            if a==b: continue
            mid=[round(v,6) for p in ln[1:-1] for v in p]
            edges.append([a,b,kind,mid])
json.dump({'source':'Miami-Dade County GIS (Highways, Major Roads), fetched 14 Dec 2026','nodes':nl,'edges':edges},open('public/motion/roads.json','w'),separators=(',',':'))
print(len(nl),'nodes',len(edges),'edges')
