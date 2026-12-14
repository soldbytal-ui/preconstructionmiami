"""Builds public/motion/water.json: boat routes for the simulated boats on the 3D map, kept on open water.
Hand-placed waypoints are densified, then any point not at least ~40 m inside the water is moved to the nearest such point.
Water: Miami-Dade County GIS, MD_LandInformation layer 69 (Water Boundaries), public.
Run: python3 scripts/motion/water.py <folder with water.geojson>"""
import json,sys
from shapely.geometry import shape,box,Point,LineString
from shapely.ops import nearest_points
src=sys.argv[1]
w=shape(json.load(open(f'{src}/water.geojson'))['features'][0]['geometry']).intersection(box(-80.24,25.73,-80.10,25.90))
INSET={'miami-river':0.00008}   # the river is narrow: about 8 m in from the bank; elsewhere about 40 m
inners={}
ROUTES={
 'miami-river':[(-80.1865,25.7695),(-80.192,25.7718),(-80.197,25.7743),(-80.203,25.7760),(-80.209,25.7790),(-80.215,25.7830)],
 'brickell-bay':[(-80.178,25.742),(-80.182,25.752),(-80.183,25.760),(-80.180,25.767),(-80.176,25.771)],
 'main-channel':[(-80.180,25.771),(-80.168,25.768),(-80.155,25.766),(-80.140,25.764),(-80.125,25.762),(-80.110,25.760)],
 'north-bay':[(-80.176,25.781),(-80.172,25.792),(-80.166,25.803),(-80.163,25.815),(-80.166,25.829),(-80.172,25.845),(-80.168,25.862)],
 'bay-east':[(-80.1532,25.7920),(-80.1544,25.8044),(-80.1520,25.8183),(-80.1473,25.8304),(-80.1425,25.8410)],
}
out={}
for k,pts in ROUTES.items():
    ln=LineString(pts); n=max(2,int(ln.length/0.0006))
    dense=[ln.interpolate(i/(n-1),normalized=True) for i in range(n)]
    inset=INSET.get(k,0.0004)
    inner=inners.get(inset) or inners.setdefault(inset,w.buffer(-inset))
    fixed=[];jump=0
    for p in dense:
        if not inner.contains(p): p=nearest_points(inner,p)[0]
        jump=max(jump,Point(p).distance(q)*100000) if (q:=dense[len(fixed)]) else jump
        fixed.append([round(p.x,6),round(p.y,6)])
    moved=sum(1 for a,b in zip(dense,fixed) if abs(a.x-b[0])+abs(a.y-b[1])>1e-6)
    out[k]=fixed; print(k,len(fixed),'points,',moved,'moved onto water, largest move %.0f m'%jump)
json.dump({'source':'Waypoints kept inside Miami-Dade County GIS water boundaries, 14 Dec 2026','routes':out},open('public/motion/water.json','w'),separators=(',',':'))
