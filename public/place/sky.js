// Where the sun is, what blocks it, and how far a floor can see. All of it is geometry on city building shapes.
const R=Math.PI/180;
// Sun position (NOAA). day: [y,m,d], min: minutes after local midnight, off: hours from UTC. az is clockwise from north.
export function sun(day,min,off,lat,lon){
  const n=(Date.UTC(day[0],day[1]-1,day[2])+(min-off*60)*6e4)/864e5+2440587.5,t=(n-2451545)/36525;
  const L=(280.46646+t*36000.76983)%360,M=357.52911+t*35999.05029,e=.016708634;
  const C=Math.sin(M*R)*(1.914602-t*.004817)+Math.sin(2*M*R)*.019993+Math.sin(3*M*R)*.000289;
  const lam=(L+C-.00569)*R,ob=23.4393*R,dec=Math.asin(Math.sin(ob)*Math.sin(lam)),y=Math.tan(ob/2)**2;
  const eq=4/R*(y*Math.sin(2*L*R)-2*e*Math.sin(M*R)+4*e*y*Math.sin(M*R)*Math.cos(2*L*R)-.5*y*y*Math.sin(4*L*R)-1.25*e*e*Math.sin(2*M*R));
  const ha=((min+eq+4*lon-60*off)/4-180)*R,la=lat*R;
  const alt=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha));
  const az=Math.atan2(-Math.sin(ha),Math.tan(dec)*Math.cos(la)-Math.sin(la)*Math.cos(ha));
  return {alt:alt/R,az:(az/R+360)%360};
}
export function dayEnds(day,off,lat,lon){let a=0,b=0;for(let m=180;m<1320;m++){const up=sun(day,m,off,lat,lon).alt>-.83;if(up&&!a)a=m;if(up)b=m}return[a,b]}
const inside=(x,y,r)=>{let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>y)!==(r[j+1]>y)&&x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c};
const within=(x,y,p)=>inside(x,y,p[0])&&!p.slice(1).some(h=>inside(x,y,h));
// Shapes are {top, base, p:[outer,...holes]} in metres; top is measured from this building's own ground.
export function prepare(list){return list.map(s=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;const o=s.p[0];for(let i=0;i<o.length;i+=2){a=Math.min(a,o[i]);c=Math.max(c,o[i]);b=Math.min(b,o[i+1]);d=Math.max(d,o[i+1])}return{...s,bb:[a,b,c,d]}})}
const hit=(list,x,y,h)=>list.some(s=>s.top>h&&s.base<=h&&x>=s.bb[0]&&x<=s.bb[2]&&y>=s.bb[1]&&y<=s.bb[3]&&within(x,y,s.p));
// For each degree of the compass: the steepest angle blocked, and the distance to the first thing taller than h.
function horizon(x,y,h,list){
  const ang=new Float32Array(360),far=new Float32Array(360).fill(1e9);
  for(const s of list){if(s.top<=h)continue;for(const r of s.p)for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){
    const ax=r[j]-x,ay=r[j+1]-y,bx=r[i]-x,by=r[i+1]-y;let a=Math.atan2(ax,ay)/R,d=Math.atan2(bx,by)/R-a;if(d>180)d-=360;if(d<-180)d+=360;if(d<0){a+=d;d=-d}
    const ex=bx-ax,ey=by-ay,cr=ax*ey-ay*ex;
    for(let k=Math.ceil(a);k<=a+d;k++){const q=(k%360+360)%360,sx=Math.sin(q*R),sy=Math.cos(q*R),den=sx*ey-sy*ex;if(Math.abs(den)<1e-9)continue;const t=cr/den;if(t<.05)continue;
      if(t<far[q])far[q]=t;const e=Math.atan2(s.top-h,t)/R;if(e>ang[q])ang[q]=e}}}
  return{ang,far}
}
export const SIDES=['North','East','South','West'];
// How far the building's walls are turned from true north, so that "north" means what it does on the street grid.
export function turnOf(subj){let a=0,b=0;for(const s of subj){const r=s.p[0];for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const dx=r[i]-r[j],dy=r[i+1]-r[j+1],l=Math.hypot(dx,dy),t=Math.atan2(dx,dy)*4;a+=l*l*Math.sin(t);b+=l*l*Math.cos(t)}}return Math.atan2(a,b)/4/R}
// Points along the outside walls at height h, with what each one can see of the sky. Walls shared with a neighbor are left out.
export function walls(subj,ctx,h,turn){
  const out=[[],[],[],[]],shared=[0,0,0,0];
  for(const s of subj){if(s.top<=h||s.base>h)continue;for(const r of s.p){
    let ar=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)ar+=r[j]*r[i+1]-r[i]*r[j+1];const w=(ar>0?1:-1)*(r===s.p[0]?1:-1);
    for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const dx=r[i]-r[j],dy=r[i+1]-r[j+1],l=Math.hypot(dx,dy);if(l<2)continue;
      const nx=dy/l*w,ny=-dx/l*w,az=(Math.atan2(nx,ny)/R+360)%360,side=(Math.round((az-turn)/90)+4)%4,n=Math.max(1,Math.round(l/6));
      for(let k=0;k<n;k++){const u=(k+.5)/n,x=r[j]+dx*u+nx*.6,y=r[j+1]+dy*u+ny*.6;
        if(hit(subj,x,y,h))continue;if(hit(ctx,x+nx*.8,y+ny*.8,h)){shared[side]+=l/n;continue}out[side].push({x,y,az,l:l/n})}}}}
  const all=[...subj,...ctx];let pts=out.flat();if(pts.length>70){const keep=pts.length/70;out.forEach((o,i)=>out[i]=o.filter((_,k)=>Math.floor(k/keep)!==Math.floor((k-1)/keep)))}
  for(const o of out)for(const q of o)q.hz=horizon(q.x,q.y,h,all).ang;
  return{out,shared}
}
// Hours of direct sun on each side, averaged along its walls.
export function sunHours(w,day,off,lat,lon,ends){
  const track=[];for(let m=ends[0];m<=ends[1];m+=10){const s=sun(day,m,off,lat,lon);if(s.alt>.5)track.push(s)}
  return w.out.map((o,i)=>{const L=o.reduce((a,q)=>a+q.l,0);if(L<3||L<w.shared[i]*.12)return w.shared[i]>3?'shared':null;
    let t=0;for(const q of o){let c=0;for(const s of track)if(Math.cos((s.az-q.az)*R)>0&&s.alt>q.hz[Math.round(s.az)%360])c++;t+=c*q.l/L}return t/6})
}
// How far each compass degree is open at height h, measured from the building's own edge.
export function views(subj,ctx,c,h,max,turn){
  const own=horizon(c[0],c[1],h,subj),o=horizon(c[0],c[1],h,ctx),r=new Float32Array(360);let edge=new Float32Array(360);
  for(let i=0;i<360;i++){const s=own.far[i]>1e8?0:own.far[i];edge[i]=s;r[i]=Math.min(max,o.far[i])}
  const side=SIDES.map((_,k)=>{const v=[];for(let i=-30;i<=30;i++){const q=(Math.round(k*90+turn)+i+720)%360;v.push(Math.max(0,r[q]-edge[q]))}return v.sort((a,b)=>a-b)[30]});
  return{r,side,open:[...r].filter((x,i)=>x-edge[i]>150).length/360}
}
