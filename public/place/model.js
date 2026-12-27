// The paper model: starts flat, stands up, then follows the scroll through sun and views. From the MRGNYC building pages.
import * as T from './three.js';
// `onframe` runs after each drawing, for labels that follow the building.
export function make(cv,{still,phone,onframe}){
  const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(20,1,20,6000),amb=new T.HemisphereLight(0xffffff,0xffffff,2),sun=new T.DirectionalLight(0xffffff,2);
  sun.castShadow=true;const big=phone.matches?2048:4096;sun.shadow.mapSize.set(big,big);Object.assign(sun.shadow.camera,{left:-520,right:520,top:520,bottom:-520,near:10,far:3200});sun.shadow.bias=-.0004;sun.shadow.normalBias=.35;sc.add(amb,sun,sun.target);
  let ended=false,g=null,lights={},G,H=30,R0=30,spin=0,grow=0,t0=0,flat=false,flatK=0,dirty=true,seen=true,pos=[0,0,0],want=null,col,band,fan,rings=[],subj,ground=[],shade,lastGrow=-1;
  const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t),lum=c=>{c=new T.Color(c).convertLinearToSRGB();return c.r*.3+c.g*.59+c.b*.11};
  const shape=(p,b)=>{const path=q=>{const v=[];for(let i=0;i<q.length;i+=2)v.push(new T.Vector2(q[i],q[i+1]));return v};const s=new T.Shape(path(p[0]));s.holes=p.slice(1).map(h=>new T.Path(path(h)));return s};
  const join=list=>{let n=0;for(const a of list)n+=a.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const a of list){P.set(a.attributes.position.array,o);N.set(a.attributes.normal.array,o);o+=a.attributes.position.array.length;a.dispose()}const m=new T.BufferGeometry();m.setAttribute('position',new T.BufferAttribute(P,3));m.setAttribute('normal',new T.BufferAttribute(N,3));if(list[0].aB){const Q=new Float32Array(n*4);let i=0;for(const a of list){Q.set(a.aB,i);i+=a.aB.length}m.setAttribute('aB',new T.BufferAttribute(Q,4))}return m};
  const tint=(c,l,s=1)=>{const h={};new T.Color(c).getHSL(h,T.SRGBColorSpace);return new T.Color().setHSL(h.h,Math.min(1,h.s*s),Math.min(.94,h.l+l),T.SRGBColorSpace)},cut={c:{value:new T.Vector2()},u:{value:new T.Vector2(0,1)},k:{value:new T.Vector3()}};
  // Extrusion runs along z; turning it puts north at -z and up at y.
  const solid=(p,top,base=0)=>{const e=new T.ExtrudeGeometry(shape(p),{depth:top-base,bevelEnabled:false});e.translate(0,0,base);e.rotateX(-Math.PI/2);const n=e.index?e.toNonIndexed():e;return n};
  const slab=(polys,c,y,op=1)=>{const l=polys.map(p=>{const s=new T.ShapeGeometry(shape(p));s.rotateX(-Math.PI/2);return s.toNonIndexed()});if(!l.length)return;const m=new T.Mesh(join(l),new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,depthWrite:false}));m.position.y=y;m.userData.op=op;m.renderOrder=y*10;ground.push(m);g.add(m)};
  const tris=(l,c,y)=>{if(!l.length)return;const P=new Float32Array(l.length*3);l.forEach(([a,b],i)=>{P[i*3]=a;P[i*3+2]=-b});const e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(P,3));const m=new T.Mesh(e,new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));m.position.y=y;m.userData.op=1;m.renderOrder=y*10;ground.push(m);g.add(m)};
  function clear(){if(!g)return;sc.remove(g);g.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});g=null;ground=[];rings=[];band=fan=null;lights={}}
  function load(d,pal){
    clear();G=d;col=pal;g=new T.Group();sc.add(g);const [bg,on,ac]=pal,dark=lum(bg)<.5;H=d.size?30:Math.max(...d.subj.map(s=>s.top));R0=d.size?60:0;const k0=d.size?980:520;Object.assign(sun.shadow.camera,{left:-k0,right:k0,top:k0,bottom:-k0});sun.shadow.camera.updateProjectionMatrix();if(!d.size)for(const s of d.subj)for(let i=0;i<s.p[0].length;i+=2)R0=Math.max(R0,Math.hypot(s.p[0][i],s.p[0][i+1]));
    slab(d.raw.parks,mix(bg,dark?'#000000':'#ffffff',dark?.16:.3),.05);tris(d.raw.roads,mix(bg,dark?'#ffffff':'#000000',dark?.1:.07),.1);slab(d.raw.water,mix(bg,dark?'#000000':'#ffffff',dark?.34:.5),.2);
    shade=new T.Mesh(new T.PlaneGeometry(4000,4000).rotateX(-Math.PI/2),new T.ShadowMaterial({color:mix(bg,'#000000',.72),opacity:0,depthWrite:false}));shade.position.y=.3;shade.receiveShadow=true;shade.renderOrder=5;g.add(shade);
    const cm=new T.MeshLambertMaterial({color:tint(bg,dark?.17:.13,dark?.8:1)});
    // Buildings that stand between you and this one are cut down to your line of sight. Their shadows stay whole.
    cm.onBeforeCompile=s=>{Object.assign(s.uniforms,{uC:cut.c,uU:cut.u,uK:cut.k});s.vertexShader='attribute vec4 aB;uniform vec2 uC,uU;uniform vec3 uK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec2 q=aB.xy-uC;float al=dot(q,uU),si=abs(q.x*uU.y-q.y*uU.x);float k=(1.-smoothstep(uK.x+aB.z,uK.x+aB.z+30.,si))*smoothstep(-8.,8.,al);float cap=max(1.5,(al-aB.z-uK.x*.5)*uK.y+uK.z);transformed.y=min(transformed.y,mix(aB.w,min(aB.w,cap),k));}')};
    for(const [a,b] of [[0,140],[140,320],[320,2000]]){const l=d.near.filter(s=>{const k=Math.hypot(s.p[0][0],s.p[0][1]);return k>=a&&k<b}).map(s=>{const e=solid(s.p,s.top,s.base),n=e.attributes.position.count,q=new Float32Array(n*4),[a1,b1,c1,d1]=s.bb,rad=Math.hypot(c1-a1,d1-b1)*.4;for(let i=0;i<n;i++)q.set([(a1+c1)/2,-(b1+d1)/2,rad,s.top],i*4);e.aB=q;return e});if(!l.length)continue;const m=new T.Mesh(join(l),cm);m.castShadow=m.receiveShadow=true;rings.push(m);g.add(m)}
    subj=new T.Mesh(join(d.subj.map(s=>solid(s.p,s.top,s.base))),new T.MeshLambertMaterial({color:dark?on:'#fff8ea'}));subj.castShadow=subj.receiveShadow=true;g.add(subj);
    // From straight above, the outline from the building record sits on top as one clean shape.
    const cl=mix(bg,bg,0);sc.fog=new T.Fog(cl,1e5,2e5);grow=still?1:0;t0=performance.now()+350;spin=0;flat=false;flatK=still?0:1;pos=want=null;lastGrow=-1;dirty=true;
  }
  function floor(h,far,fh){if(!g)return;for(const m of[band,fan])if(m){g.remove(m);m.geometry.dispose();m.material.dispose()}
    const y=h-1.5,l=G.subj.filter(s=>s.top>h&&s.base<=h);band=l.length?new T.Mesh(join(l.map(s=>solid(s.p,y+Math.max(2.6,fh),y))),new T.MeshBasicMaterial({color:col[2],polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8})):null;if(band)g.add(band);
    const P=[],[cx,cz]=G.c;for(let i=0;i<360;i++){const a=i*Math.PI/180,b=(i+1)*Math.PI/180,q=far[i];P.push(cx,h,-cz,cx+Math.sin(a)*q,h,-cz-Math.cos(a)*q,cx+Math.sin(b)*q,h,-cz-Math.cos(b)*q)}
    const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(P,3));fan=new T.Mesh(f,new T.MeshBasicMaterial({color:col[2],transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}));fan.renderOrder=20;g.add(fan);dirty=true}
  // Lights up whole floors, for the home value page. A second call with the same name replaces the first.
  function light(name,heights,fh,color,over=1){if(!g)return;const old=lights[name];if(old){g.remove(old);old.geometry.dispose();old.material.dispose();delete lights[name]}
    const l=heights.flatMap(h=>G.subj.filter(s=>s.top>h&&s.base<=h).map(s=>solid(s.p,Math.min(s.top+.05,h+fh),h)));
    if(l.length){const m=lights[name]=new T.Mesh(join(l),new T.MeshBasicMaterial({color,polygonOffset:true,polygonOffsetFactor:-2*over,polygonOffsetUnits:-8*over}));g.add(m)}dirty=true}
  // The left and right edge of the building at a height, in pixels on the canvas. Null while it lies flat.
  function edges(h){if(!g||flatK>.35)return null;const R=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),out=[null,null];
    for(const s of G.subj){if(s.top<=h||s.base>h)continue;const q=s.p[0];for(let i=0;i<q.length;i+=2){const k=q[i]*R.x-q[i+1]*R.z;if(!out[0]||k<out[0][0])out[0]=[k,q[i],q[i+1]];if(!out[1]||k>out[1][0])out[1]=[k,q[i],q[i+1]]}}
    return out[0]&&out.map(([,x,y])=>{const v=new T.Vector3(x,h,-y).project(cam);return[(v.x+1)/2*cv.clientWidth,(1-v.y)/2*cv.clientHeight]})}
  function setSun(s){const a=s.alt*Math.PI/180,z=s.az*Math.PI/180,k=1600;sun.position.set(Math.sin(z)*Math.cos(a)*k,Math.max(.01,Math.sin(a))*k,-Math.cos(z)*Math.cos(a)*k);const w=Math.max(0,Math.min(1,s.alt/28));sun.color.set('#ffb066').lerp(new T.Color('#fffaf0'),w);sun.intensity=1.35+w*.75;amb.intensity=1.4+w*.25;r.shadowMap.needsUpdate=true;dirty=true}
  // Which part of the page is in view: 0 cover, 1 sun, 2 views.
  const chap=['sun','views'].map(i=>document.getElementById(i)).filter(Boolean);
  const where=()=>{const y=innerHeight*(phone.matches?.9:.75);let k=0;chap.forEach((c,i)=>{const t=c.getBoundingClientRect().top;k+=Math.max(0,Math.min(1,(y-t)/(innerHeight*(phone.matches?.35:.6))))});return k};
  const ease=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2,L=(a,b,t)=>a+(b-a)*t,seg=(v,k)=>k<1?L(v[0],v[1],k):L(v[1],v[2],k-1);
  let cur=0;
  function frame(now){
    if(ended)return;requestAnimationFrame(frame);if(!g||!seen)return;const k=where();if(Math.abs(k-cur)>.001){cur=still?k:cur+(k-cur)*.12;dirty=true}
    if(grow<1&&now>t0){grow=Math.min(1,(now-t0)/2600);dirty=true}const f1=flat?1:grow<1?1-ease(grow):0;if(flat||flatK!==f1){flatK=grow<1?f1:still?f1:flatK+(f1-flatK)*.1;if(Math.abs(flatK-f1)<.002)flatK=f1;dirty=true}
    if(!dirty)return;dirty=false;
    if(lastGrow!==grow){lastGrow=grow;subj.scale.y=Math.max(.002,ease(Math.min(1,grow*1.25)));rings.forEach((m,i)=>{const t=ease(Math.max(0,Math.min(1,grow*1.7-.35-i*.17)));m.visible=t>.002;m.scale.y=Math.max(.002,t)});ground.forEach(m=>m.material.opacity=m.userData.op*Math.min(1,grow*2));shade.material.opacity=.62*Math.min(1,grow*1.6);r.shadowMap.needsUpdate=true}
    const m=phone.matches,ph=seg([.98,.92,.72],cur)*(1-flatK),az=G.az+seg([0,.25,.5],cur)+spin,size=G.size?G.size*(m?.8:1):L(seg([Math.max(R0*2.1,H*.8,62),Math.max(R0*2,H*.72,120),Math.max(230,H*.75)],cur)*(m?1.08:1),R0*1.9,flatK);
    const D=size/Math.tan(10*Math.PI/180)/Math.min(1,cam.aspect*1.05),c=L(H*(m?.45:seg([.38,.45,.45],cur)),0,flatK),a=az*(1-flatK),[tx,tz]=[G.c[0]*(1-flatK),-G.c[1]*(1-flatK)];
    cut.c.value.set(G.c[0],-G.c[1]);cut.u.value.set(Math.sin(a),Math.cos(a));cut.k.value.set(R0*.8,1/Math.tan(Math.max(.05,ph)),H*.12);cam.position.set(tx+Math.sin(ph)*Math.sin(a)*D,c+Math.cos(ph)*D,tz+Math.sin(ph)*Math.cos(a)*D);cam.up.set(-Math.sin(a)*Math.cos(ph),Math.sin(ph),-Math.cos(a)*Math.cos(ph)).normalize();cam.lookAt(tx,c,tz);
    cam.near=Math.max(10,D-1500);cam.far=D+2600;sc.fog.color.set(col[0]);sc.fog.near=D+size*1.1;sc.fog.far=D+size*3.4+200;cam.updateProjectionMatrix();
    const v=Math.max(0,Math.min(1,cur-1));if(fan){fan.visible=v>.02;fan.material.opacity=.38*v}if(band){band.visible=cur>.5&&flatK<.5}
    for(const n in lights)lights[n].visible=grow>=1&&flatK<.35;
    r.render(sc,cam);onframe?.();
  }
  const fit=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,phone.matches?0:-w*.03,0,w,h);cam.updateProjectionMatrix();dirty=true};
  new ResizeObserver(fit).observe(cv);new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=true}).observe(cv);
  let px=null;cv.onpointerdown=e=>{px=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(px===null)return;spin-=(e.clientX-px)*.006;px=e.clientX;dirty=true};cv.onpointerup=cv.onpointercancel=()=>px=null;
  fit();requestAnimationFrame(frame);
  // A model in a pop-up gives its memory back when the pop-up closes.
  const end=()=>{ended=true;clear();r.dispose();r.forceContextLoss()};
  return{load,clear,end,floor,light,edges,sun:setSun,above(){flat=!flat;dirty=true;return flat}};
}
