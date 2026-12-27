// The real buildings, water, parks and roads around one point, from OpenStreetMap by way of OpenFreeMap's map squares.
// Everything comes back in meters from the point: x is east, y is north.
import {prepare} from './sky.js';
const Z=14,N=2**Z,R=Math.PI/180;
const WIDE={motorway:24,trunk:18,primary:16,secondary:13,tertiary:11,minor:8,service:4,busway:8};

// A small reader for map squares (Mapbox vector tile format).
function read(buf,want){
  const d=new Uint8Array(buf),view=new DataView(buf),utf=new TextDecoder();let p=0;
  const int=()=>{let v=0,s=1,b;do{b=d[p++];v+=(b&127)*s;s*=128}while(b&128);return v};
  const each=(end,f)=>{while(p<end){const k=int(),n=k>>3,t=k&7;if(t===2){const e=int()+p;if(!f(n,e))p=e;p=e}else if(t===0){f(n,int(),1)}else{const at=p;p+=t===1?8:4;f(n,at,2)}}};
  const list=e=>{const o=[];while(p<e)o.push(int());return o},out={};
  each(d.length,(n,end)=>{if(n!==3)return;let name='',ext=4096;const keys=[],vals=[],feats=[];
    each(end,(k,v,plain)=>{
      if(k===1)name=utf.decode(d.subarray(p,v));else if(k===3)keys.push(utf.decode(d.subarray(p,v)));else if(k===5&&plain)ext=v;
      else if(k===4){let x;each(v,(t,q,m)=>{if(t===1)x=utf.decode(d.subarray(p,q));else if(t===2)x=view.getFloat32(q,true);else if(t===3)x=view.getFloat64(q,true);else if(t===6)x=q%2?-(q+1)/2:q/2;else if(m)x=q;return 0});vals.push(x)}
      else if(k===2){const f={type:0,tags:[],geo:[]};each(v,(t,q,m)=>{if(t===2)f.tags=list(q);else if(t===4)f.geo=list(q);else if(t===3&&m)f.type=q});feats.push(f)}});
    if(want.includes(name))out[name]={ext,feats:feats.map(f=>{const at={};for(let i=0;i<f.tags.length;i+=2)at[keys[f.tags[i]]]=vals[f.tags[i+1]];
      const lines=[];let x=0,y=0,cur;for(let i=0;i<f.geo.length;){const c=f.geo[i]&7,n=f.geo[i++]>>3;if(c===7)continue;for(let k=0;k<n;k++){const a=f.geo[i++],b=f.geo[i++];x+=a%2?-(a+1)/2:a/2;y+=b%2?-(b+1)/2:b/2;if(c===1)lines.push(cur=[x,y]);else cur.push(x,y)}}
      return{type:f.type,at,lines}})}});
  return out}
const signed=r=>{let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[j]*r[i+1]-r[i]*r[j+1];return a/2};
// Outer rings each start a shape; the ones wound the other way are its holes.
const shapes=lines=>{const out=[];for(const l of lines){if(l.length<6)continue;if(!out.length||signed(l)>0===signed(out[0][0])>0)out.push([l]);else out.at(-1).push(l)}return out};
export const inside=(x,y,r)=>{let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>y)!==(r[j+1]>y)&&x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c};
export const mid=r=>{let a=0,x=0,y=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const k=r[j]*r[i+1]-r[i]*r[j+1];a+=k;x+=(r[j]+r[i])*k;y+=(r[j+1]+r[i+1])*k}return a?[x/a/3,y/a/3]:[r[0],r[1]]};
const away=(x,y,r)=>{let m=1e9;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const dx=r[i]-r[j],dy=r[i+1]-r[j+1],t=Math.max(0,Math.min(1,((x-r[j])*dx+(y-r[j+1])*dy)/(dx*dx+dy*dy||1)));m=Math.min(m,Math.hypot(r[j]+dx*t-x,r[j+1]+dy*t-y))}return m};
let squares;
export async function around(lat,lon,reach=950){
  squares||=fetch('https://tiles.openfreemap.org/planet').then(r=>r.json()).then(j=>j.tiles[0]);
  const url=await squares,wx=l=>(l+180)/360*N,wy=l=>(1-Math.asinh(Math.tan(l*R))/Math.PI)/2*N,cx=wx(lon),cy=wy(lat),m=40075016.686*Math.cos(lat*R)/N,q=reach/m,jobs=[];
  for(let i=Math.floor(cx-q);i<=Math.floor(cx+q);i++)for(let j=Math.floor(cy-q);j<=Math.floor(cy+q);j++)jobs.push(fetch(url.replace('{z}',Z).replace('{x}',i).replace('{y}',j)).then(r=>{if(!r.ok)throw Error('Map square '+r.status);return r.arrayBuffer()}).then(b=>[i,j,read(b,['building','water','transportation','park','landuse','landcover','housenumber'])]));
  const all=[],water=[],parks=[],roads=[],doors=[];
  for(const [i,j,t] of await Promise.all(jobs)){
    const flat=(l,e)=>{const o=new Array(l.length);for(let k=0;k<l.length;k+=2){o[k]=(i+l[k]/e-cx)*m;o[k+1]=(cy-j-l[k+1]/e)*m}return o},polys=(f,e)=>shapes(f.lines).map(p=>p.map(r=>flat(r,e)));
    for(const f of t.building?.feats||[])if(f.type===3)for(const p of polys(f,t.building.ext)){const [x,y]=mid(p[0]),d=Math.hypot(x,y);if(d<reach)all.push({top:+f.at.render_height||0,base:+f.at.render_min_height||0,hull:!!f.at.hide_3d,p,x,y})}
    for(const f of t.water?.feats||[])if(f.type===3)water.push(...polys(f,t.water.ext));
    for(const k of['park','landuse','landcover'])for(const f of t[k]?.feats||[])if(f.type===3&&(k==='park'||/^(grass|wood|golf|pitch|park|garden|cemetery)$/.test(f.at.class||'')))parks.push(...polys(f,t[k].ext));
    for(const f of t.housenumber?.feats||[])for(const l of f.lines){const [x,y]=flat(l,t.housenumber.ext);doors.push([String(f.at.housenumber),x,y])}
    for(const f of t.transportation?.feats||[]){const w=WIDE[String(f.at.class).replace('_construction','')];if(f.type!==2||!w||f.at.brunnel==='tunnel')continue;for(const raw of f.lines){const l=flat(raw,t.transportation.ext);for(let k=2;k<l.length;k+=2){const [a,b,c,d]=[l[k-2],l[k-1],l[k],l[k+1]];if(Math.min(Math.hypot(a,b),Math.hypot(c,d))>reach*1.5)continue;const n=Math.hypot(c-a,d-b)||1,ux=(c-a)/n*w/2,uy=(d-b)/n*w/2;
      // Two triangles a stretch, a little long at the ends so corners close.
      roads.push([a-ux+uy,b-uy-ux],[a-ux-uy,b-uy+ux],[c+ux+uy,d+uy-ux],[a-ux-uy,b-uy+ux],[c+ux-uy,d+uy+ux],[c+ux+uy,d+uy-ux])}}}
  }
  return{all,water,parks,roads,doors}
}
// The building with this street number, or the one the point falls on, or the closest one.
export function find(map,number){
  const solid=map.all.filter(s=>!s.hull),hulls=map.all.filter(s=>s.hull);
  const door=map.doors.filter(d=>d[0]===number).map(d=>[Math.hypot(d[1],d[2]),d]).sort((a,b)=>a[0]-b[0])[0],spots=[[0,0]];if(door&&door[0]<160)spots.unshift([door[1][1],door[1][2]]);
  for(const [x,y] of spots){
    const hull=hulls.find(s=>inside(x,y,s.p[0]));if(hull){const parts=solid.filter(s=>inside(s.x,s.y,hull.p[0]));if(parts.length)return parts}
    const hit=solid.filter(s=>inside(x,y,s.p[0]));if(hit.length)return hit
  }
  for(const [x,y] of spots){const near=solid.map(s=>[away(x,y,s.p[0])-(s.top>9?12:0),s]).sort((a,b)=>a[0]-b[0])[0];if(near&&near[0]<45)return[near[1]]}
  return[]
}
export const ready=l=>prepare(l.map(({top,base,p})=>({top,base,p})));
