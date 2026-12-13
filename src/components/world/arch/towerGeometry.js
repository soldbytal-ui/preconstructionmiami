/* Architectural massing in local metres: X east, Y north, Z up.
 * The same deterministic mesh is used in the map, model inspector and CPU previews.
 * Profiles are reference-derived approximations, never BIM/survey data. */
import earcut from './earcut.js';

const PI=Math.PI,TAU=PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const hex=s=>{s=(s||'#b9c4c8').replace('#','');if(s.length===3)s=[...s].map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255)};
const tint=(c,v)=>c.map(x=>clamp(x*v,0,1));
const hash=s=>{let n=2166136261;for(const c of String(s))n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0};
const rand=(n)=>{n=Math.imul(n^n>>>16,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return ((n^n>>>16)>>>0)/4294967295};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((v,i)=>v-b[i]);

function outline(shape,w,d,r=.13,detail=1){
  let pts=[];const n=detail>1?48:24;
  if(shape==='ellipse'||shape==='lens'){
    for(let i=0;i<n;i++){const a=TAU*i/n;pts.push([Math.cos(a)*w/2,Math.sin(a)*d/2*(shape==='lens'?.72+.28*Math.abs(Math.sin(a)):1)])}
  }else if(shape==='triangle'){
    const corners=[[0,d*.58],[-w/2,-d*.42],[w/2,-d*.42]];
    for(let i=0;i<3;i++){const a=corners[(i+2)%3],b=corners[i],c=corners[(i+1)%3];for(let j=0;j<=5;j++){const t=j/5,rr=clamp(r,.06,.24),p=[mix(b[0],a[0],rr),mix(b[1],a[1],rr)],q=[mix(b[0],c[0],rr),mix(b[1],c[1],rr)];pts.push([mix(mix(p[0],b[0],t),mix(b[0],q[0],t),t),mix(mix(p[1],b[1],t),mix(b[1],q[1],t),t)])}}
  }else if(shape==='lshape')pts=[[-w/2,-d/2],[w/2,-d/2],[w/2,-d*.14],[-w*.12,-d*.14],[-w*.12,d/2],[-w/2,d/2]];
  else if(shape==='ushape')pts=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[w*.22,d/2],[w*.22,-d*.12],[-w*.22,-d*.12],[-w*.22,d/2],[-w/2,d/2]];
  else if(shape==='rect')pts=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
  else{
    const radius=shape==='capsule'?Math.min(w,d)/2:Math.min(w,d)*clamp(r,0,.48),steps=detail>1?8:4;
    const centers=[[w/2-radius,d/2-radius],[-w/2+radius,d/2-radius],[-w/2+radius,-d/2+radius],[w/2-radius,-d/2+radius]];
    for(let k=0;k<4;k++)for(let i=0;i<=steps;i++){const a=(k+i/steps)*PI/2;pts.push([centers[k][0]+radius*Math.cos(a),centers[k][1]+radius*Math.sin(a)])}
  }
  return pts;
}
function resample(points,max=5){const result=[];for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],dist=Math.hypot(b[0]-a[0],b[1]-a[1]),steps=Math.max(1,Math.ceil(dist/max));for(let j=0;j<steps;j++)result.push([mix(a[0],b[0],j/steps),mix(a[1],b[1],j/steps)])}return result}
function ring(p,z,w,d,{x=0,y=0,rotation=0,detail=1}={}){const c=Math.cos(rotation),s=Math.sin(rotation);const bw=p.widthM||w,bd=p.depthM||d;return resample(outline(p.shape,bw,bd,p.cornerRadius,detail),detail>1?4:9).map(([aa,bb])=>{let a=aa*w/bw,b=bb*d/bd;if(p.planNotch)b*=1-p.planNotch*Math.exp(-Math.pow(a/(w*.19),2));if(p.chevron)b+=Math.abs(a/w)*d*.32;if(p.planWave)b+=Math.sin(a/w*PI*3)*d*p.planWave;return [a*c-b*s+x,a*s+b*c+y,z]})}

class Builder{
  constructor(profile){this.groups={};this.profile=profile;this.proxy=[]}
  tri(bucket,a,b,c,color){const n=cross(sub(b,a),sub(c,a)),len=Math.hypot(...n);if(len<1e-7)return;const g=this.groups[bucket]||(this.groups[bucket]={positions:[],normals:[],colors:[]});for(const v of [a,b,c]){g.positions.push(...v);g.normals.push(...n.map(x=>x/len));g.colors.push(...color)}}
  quad(bucket,a,b,c,d,color){this.tri(bucket,a,b,c,color);this.tri(bucket,a,c,d,color)}
  cap(bucket,pts,color,reverse=false){const flat=pts.flatMap(p=>p.slice(0,2)),idx=earcut(flat);for(let i=0;i<idx.length;i+=3){const vs=[pts[idx[i]],pts[idx[i+1]],pts[idx[i+2]]];if(reverse)vs.reverse();this.tri(bucket,...vs,color)}}
  loft(bucket,a,b,color,caps=true,variation=0){if(a.length!==b.length)throw Error('Ring vertex count mismatch');for(let i=0;i<a.length;i++){const j=(i+1)%a.length;this.quad(bucket,a[i],a[j],b[j],b[i],variation?tint(color,1+(rand(i*1237+variation)-.5)*.16):color)}if(caps){this.cap(bucket,a,color,true);this.cap(bucket,b,color)}}
  prism(bucket,pts,z0,z1,color){this.loft(bucket,pts.map(v=>[...v.slice(0,2),z0]),pts.map(v=>[...v.slice(0,2),z1]),color)}
  box(bucket,x,y,z,w,d,h,color,rot=0){const p=outline('rect',w,d).map(([a,b])=>[a*Math.cos(rot)-b*Math.sin(rot)+x,a*Math.sin(rot)+b*Math.cos(rot)+y]);this.prism(bucket,p,z,z+h,color)}
  beam(bucket,a,b,width,color){const v=sub(b,a),length=Math.hypot(...v);if(length<.001)return;let n=cross(v,Math.abs(v[2])/length<.95?[0,0,1]:[0,1,0]);n=n.map(x=>x/Math.hypot(...n)*width/2);let t=cross(v,n);t=t.map(x=>x/Math.hypot(...t)*width/2);const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,q])=>n.map((x,i)=>x*s+t[i]*q));const ra=corners.map(c=>a.map((x,i)=>x+c[i])),rb=corners.map(c=>b.map((x,i)=>x+c[i]));for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(bucket,ra[i],ra[j],rb[j],rb[i],color)}this.cap(bucket,ra,color,true);this.cap(bucket,rb,color)}
  proxyPart(pts,base,height,color){this.proxy.push({ring:pts.map(p=>p.slice(0,2)),base,height,color})}
}

function floorTransform(p,t,w,d){
  let sx=1,sy=1,x=0,y=0,rotation=0;const f=p.form,start=p.taperStart??.1,progress=clamp((t-start)/(1-start),0,1),top=p.topScale??.8;
  if(f==='taper'){sx=sy=mix(1,top,progress)}
  if(f==='flare'){sx=mix(1,p.topScale>1?p.topScale:1.2,Math.sin(progress*PI/2));sy=mix(1,1.05,progress)}
  if(f==='wave'){sx=1;sy=1}
  if(f==='twist')rotation=(p.twistDegrees||18)*PI/180*(p.slug==='619-brickell-by-nobu'?Math.min(4,Math.floor(t*5))/4:t);
  if(f==='setbacks'){const q=t>.9?3:t>.72?2:t>.43?1:0;sx=1-q*(1-top)/3;sy=1-q*(1-top)*.7/3;y=q*d*.018}
  if(f==='terraced'){const q=Math.floor(t*Math.min(7,p.floors||7)),k=q/Math.min(7,p.floors||7);sy=1-k*.48;sx=1-k*.17;y=-d*k*.24}
  if(f==='sail'){sx=.82+.33*Math.sin(t*PI*.8);sy=.88+.16*Math.sin(t*PI*.72);x=w*.1*t*t}
  if(p.slug==='una-residences'){sx=.85+.27*Math.sin(t*PI*.63);sy=.9+.1*t;x=w*.06*t*t}
  if(p.slug==='okan-tower'){sx=.94+.06*Math.sin(t*PI);sy=1;x=0}
  if(p.slug==='st-regis-residences-brickell'){sx=.89+.12*Math.sin(t*PI*.8);y=d*.08*Math.sin(t*PI)}
  if(p.slug==='jem-private-residences'){const k=clamp((t-.6)/.06,0,1);sx=1-k*.28;x=-w*k*.11;sy=1-k*.1} // official hero: the lower mass stops about three-fifths up; the upper mass is a little over two-thirds as wide
  if(p.slug==='miami-beach-club'){const k=Math.floor(clamp((t-.78)/.22,0,1)*7);sx=1-k*.065;sy=1-k*.065}
  if(p.slug==='e11even-hotel-and-residences'&&t<.22){const k=1-t/.22;sx=1-k*.26;x=w*k*.13}
  if(p.slug==='the-st-regis-residences-sunny-isles'){const k=clamp((t-.78)/.22,0,1);sx=.87+.13*Math.sin(t*PI*.8)-k*.35;sy=1-k*.3;x=0}
  if(p.slug==='four-seasons-fort-lauderdale'){sx=sy=1;x=y=0}
  if(p.form==='wedge'){const u=clamp(t,0,1);sx=1-(1-(p.topScale||.35))*u;sy=1;x=(1-sx)*w/2*(p.wedgeSide||1)} // Calle 8 rendering: one face stays vertical, the opposite face slopes in toward the top
  if(p.form==='vase'){const u=clamp(t,0,1),k=clamp((u-.92)/.08,0,1);sx=sy=.64+.36*Math.pow(u,2)-.1*k*k} // One Bayfront Plaza rendering: base about 64% of the top width, widening most in the upper half, rounding in at the crown
  if(p.slug==='ziggurat'){const k=t>.8?1:0;sx=1-k*.15;sy=1-k*.2;y=0}
  return {w:w*sx,d:d*sy,x,y,rotation};
}

function regularTower(b,p,tower,detail){
  const floors=Math.max(2,Math.round((p.floors||Math.round(p.height/3.5))* (tower.heightRatio||1))),h=p.height*(tower.heightRatio||1),w=tower.widthM||p.widthM,d=tower.depthM||p.depthM;
  const podiumH=Math.max(p.openGround||0,Math.min(h*.24,(p.podiumFloors||0)*h/(p.floors||floors))),crownH=Math.max(0,h*(p.crownRatio??.025)),bodyH=h-podiumH-crownH;
  const bodyFloors=Math.max(2,floors-(p.podiumFloors||0)),fh=bodyH/bodyFloors;
  const origin={x:tower.x||0,y:tower.y||0},rot=(tower.rotation||0)*PI/180;
  const glass=hex(p.glass),slab=hex(p.slab),frame=hex(p.frame),accent=hex(p.accent);const seed=hash(p.slug);
  // zi: the floor whose height the ring sits at, when it differs from the floor whose plan it takes (stepped forms)
  const level=(i,inset=0,zi=i)=>{
    const t=clamp(i/bodyFloors,0,1),q=floorTransform(p,t,w,d);
    if(p.slug==='ombelle-residences')q.x+=Math.sign(origin.x)*w*.15*t*t;
    const local=ring(p,podiumH+zi*fh,Math.max(2,q.w-inset*2),Math.max(2,q.d-inset*2),{detail});
    return local.map(([xx,yy,zz])=>{
      let a=xx,bv=yy;
      if(inset===0&&p.form==='wave'){const amp=(p.waveAmplitude||.035)*d,fac=p.slug==='the-residences-at-1428-brickell'?.5+t*1.3:1;bv+=amp*fac*Math.sin(xx/w*PI*3.5+t*PI*2.3)*Math.min(1,Math.abs(yy)/(d*.28));}
      if(p.slug==='four-seasons-fort-lauderdale'){const cut=Math.floor(clamp(t-.28-(xx/w+.5)*.65,0,.8)*10)/10;bv+=d*.7*cut*Math.max(0,-yy/d*2)}
      if(p.sawtooth&&inset===0)bv+=(Math.abs(a/w*8%1)-.5)*1.8*Math.sign(bv);
      const rr=rot+q.rotation;return [a*Math.cos(rr)-bv*Math.sin(rr)+origin.x+q.x*Math.cos(rot)-q.y*Math.sin(rot),a*Math.sin(rr)+bv*Math.cos(rr)+origin.y+q.x*Math.sin(rot)+q.y*Math.cos(rot),zz];
    });
  };
  const balcony=clamp(p.balconyDepth??1.2,0,5),slabEvery=Math.max(1,p.slabEvery||1);
  // All floor plates follow the specific massing. Fine façades are built only at close range.
  const stride=detail>1?1:Math.max(1,Math.ceil(bodyFloors/35));
  for(let i=0;i<bodyFloors;i+=stride){
    // Stepped forms keep each storey's walls upright: the top of a storey takes that storey's own plan, so a step
    // shows as a ledge and not as a leaning wall.
    const stepped=p.form==='setbacks'||p.form==='terraced';
    const j=Math.min(bodyFloors,i+stride),outerA=level(i),outerB=stepped?level(i,0,j):level(j),innerA=level(i,balcony),innerB=stepped?level(i,balcony,j):level(j,balcony);
    const slabT=Math.min(.28,fh*.08);innerA.forEach(v=>v[2]+=slabT);innerB.forEach(v=>v[2]-=.07);
    const skyBand=(p.skyBands||[]).some(t=>Math.abs(i/bodyFloors-t)<.6/bodyFloors);if(!skyBand)b.loft('glass',innerA,innerB,glass,i===0||j===bodyFloors,seed+i*11);else if(p.bandColor){const rA=level(i,balcony*2.2),rB=level(j,balcony*2.2);rA.forEach(v=>v[2]+=slabT);b.loft('glass',rA,rB,hex(p.bandColor),false,seed+i*11)}else{for(let k=0;k<innerA.length;k+=Math.max(1,Math.round(innerA.length/10)))b.beam('stone',innerA[k],innerB[k],.45,slab);if(detail>1)garden(b,origin.x,origin.y,podiumH+i*fh+.3,w*.45,d*.35,seed+i)}
    if(i%slabEvery===0&&!(p.bandColor&&skyBand&&(p.skyBands||[]).some(t=>Math.abs((i-1)/bodyFloors-t)<.6/bodyFloors))){b.loft('stone',outerA,outerA.map(v=>[v[0],v[1],v[2]+slabT]),slab);}
    if(detail>1){
      const c=innerA.length;
      for(let k=0;k<c;k++){
        const kk=(k+1)%c,a=innerA[k],aa=innerA[kk],bb=innerB[kk],z=innerB[k],dist=Math.hypot(aa[0]-a[0],aa[1]-a[1]),panels=Math.max(1,Math.ceil(dist/(p.mullionSpacing||3.5)));
        for(let k2=0;k2<panels;k2++){const ratio=k2/panels,bot=a.map((x,l)=>mix(x,aa[l],ratio)),top=z.map((x,l)=>mix(x,bb[l],ratio));b.beam('metal',bot,top,p.verticalFins?.21:.08,frame)}
        if(balcony>.45){const oa=outerA[k],ob=outerA[kk],ra=[oa[0],oa[1],oa[2]+.34],rb=[ob[0],ob[1],ob[2]+.34],rc=[ob[0],ob[1],ob[2]+1.3],rd=[oa[0],oa[1],oa[2]+1.3];b.quad('railing',ra,rb,rc,rd,tint(glass,1.18));b.beam('metal',rc,rd,.055,frame)}
      }
      if(p.verticalFins&&i===0){for(let k=0;k<outerA.length;k+=Math.max(1,Math.round(outerA.length/12))){const a=level(0)[k],z=level(bodyFloors)[k];b.beam('accent',[...a.slice(0,2),podiumH],[...z.slice(0,2),podiumH+bodyH],.3,accent)}}
    }
    if(i%stride===0)b.proxyPart(outerA,podiumH+i*fh,podiumH+j*fh,p.glass);
  }
  const topRing=level(bodyFloors);b.loft('stone',topRing,topRing.map(v=>[v[0],v[1],v[2]+.35]),slab);
  // Diagonal exoskeleton (Santander Tower rendering): long diamonds over the whole shaft, drawn at both detail levels so it reads at map zoom
  if(p.diagrid){const g=p.diagrid,rows=Math.max(1,Math.round(bodyFloors/(g.floors||6))),off=1.012;
    const lift=r=>{const cx=r.reduce((a,v)=>a+v[0],0)/r.length,cy=r.reduce((a,v)=>a+v[1],0)/r.length;return r.map(v=>[cx+(v[0]-cx)*off,cy+(v[1]-cy)*off,v[2]])};
    for(let j=0;j<rows;j++){const A=lift(level(Math.round(j*bodyFloors/rows))),B=lift(level(Math.round((j+1)*bodyFloors/rows))),n=A.length,st=Math.max(1,Math.round(n/(g.bays||14)));
      for(let k=0;k<n;k+=st){b.beam('accent',A[k],B[(k+st)%n],g.width||.55,hex(g.color||'#f2f2ef'));b.beam('accent',A[k],B[(k-st+n)%n],g.width||.55,hex(g.color||'#f2f2ef'))}}}
  const q=floorTransform(p,1,w,d),roofZ=podiumH+bodyH;
  const crown={...p,shape:p.shape};
  if(crownH>.3&&!p.openCrown&&!p.canopy){
    if(p.slug==='okan-tower'){
      for(let k=0;k<16;k++){const t0=k/16,t1=(k+1)/16,ww0=q.w*Math.max(.025,Math.sqrt(1-t0*t0)),ww1=q.w*Math.max(.025,Math.sqrt(1-t1*t1)),a=ring(p,roofZ+crownH*t0,ww0,q.d*.98,{...origin,rotation:rot,detail}),z=ring(p,roofZ+crownH*t1,ww1,q.d*.98,{...origin,rotation:rot,detail});b.loft('glass',a,z,glass,k===15)}
      for(const yy of [-d*.325,d*.325])for(let k=0;k<32;k++){const a=PI*k/32,c=PI*(k+1)/32;b.beam('metal',[origin.x+q.w*.354*Math.cos(a),origin.y+yy,roofZ+crownH*Math.sin(a)],[origin.x+q.w*.354*Math.cos(c),origin.y+yy,roofZ+crownH*Math.sin(c)],.7,frame)}
    }else if(p.roof==='hipped'){const a=ring({...p,shape:'rect'},roofZ,q.w*1.04,q.d*1.04,{...origin,rotation:rot,detail});const z=ring({...p,shape:'rect'},h,q.w*.63,Math.max(1,q.d*.09),{...origin,rotation:rot,detail});b.loft('accent',a,z,hex('#a56b46'));}
    else if(p.roof==='sloped'||p.roof==='sail'||p.form==='sail'){
      const base=ring(crown,roofZ,q.w*.99,q.d*.99,{x:origin.x+q.x,y:origin.y+q.y,rotation:rot+q.rotation,detail});
      const top=base.map(([x,y,z])=>[x,y,z+crownH*(.12+.88*clamp(p.crownSlopeAxis==='y'?(y-origin.y)/Math.max(1,q.d)+.5:(x-origin.x)/Math.max(1,q.w)+.5,0,1))]);b.loft('glass',base,top,glass);b.cap('metal',top,frame);if(p.slug==='hub-miami')for(let k=0;k<top.length;k++)b.beam('stone',top[k],top[(k+1)%top.length],.75,slab);
      if(detail>1){for(let k=0;k<base.length;k++)b.beam('metal',base[k],top[k],.12,frame)}
    }else if(p.roof==='disc'){
      // A broad round crown cantilevered past the shaft on a short neck (Citadel HQ rendering)
      const o={x:origin.x+q.x,y:origin.y+q.y,rotation:rot+q.rotation,detail},ds=p.discScale||1.3;
      const r0=ring(p,roofZ,q.w*.82,q.d*.82,o),r1=ring(p,roofZ+crownH*.3,q.w*.82,q.d*.82,o),r2=ring(p,roofZ+crownH*.62,q.w*ds,q.d*ds,o),r3=ring(p,h,q.w*ds*.97,q.d*ds*.97,o);
      b.loft('glass',r0,r1,glass,false);b.loft('accent',r1,r2,accent,false);b.loft('stone',r2,r3,slab,false);b.cap('stone',r3,slab);
    }else if(p.roof==='band'){
      // A solid signage band at the top with a coloured strip under it (Santander Tower rendering)
      const o={x:origin.x+q.x,y:origin.y+q.y,rotation:rot+q.rotation,detail};
      const r0=ring(p,roofZ,q.w*1.01,q.d*1.01,o),r1=ring(p,roofZ+crownH*.28,q.w*1.01,q.d*1.01,o),r2=ring(p,h,q.w*1.01,q.d*1.01,o);
      b.loft('accent',r0,r1,accent,false);b.loft('stone',r1,r2,slab,false);b.cap('stone',r2,slab);
    }else if(p.roof==='spire'){
      const r0=ring(p,roofZ,q.w*.7,q.d*.7,{...origin,rotation:rot,detail}),r1=ring(p,roofZ+crownH*.58,q.w*.45,q.d*.45,{...origin,rotation:rot,detail});b.loft('glass',r0,r1,glass);b.beam('metal',[origin.x,origin.y,roofZ+crownH*.5],[origin.x,origin.y,h],.5,frame);
    }else{
      const steps=p.roof==='stepped'?3:1;
      for(let k=0;k<steps;k++){const a=1-(k+1)*.15,low=roofZ+crownH*k/steps,high=roofZ+crownH*(k+1)/steps;const r=ring(p,low,q.w*a,q.d*a,{x:origin.x+q.x,y:origin.y+q.y,rotation:rot+q.rotation,detail});
        const plain=p.roof!=='lantern'&&(steps===1||k===steps-1)&&high-low>2.2;
        if(plain){
          // The top of the tower: a lit penthouse band under a thin projecting roof, a glass screen round the terrace
          // below it, and plant and a pool on the roof itself, instead of a blank box.
          const cxr=origin.x+q.x,cyr=origin.y+q.y,sc=(f,zz)=>r.map(v=>[cxr+(v[0]-cxr)*f,cyr+(v[1]-cyr)*f,zz]);
          b.loft('stone',sc(.97,low),sc(.97,high-.5),tint(slab,.8));
          b.loft('lit',sc(1,low+.35),sc(1,high-.5),hex('#c79a68'),false);
          b.loft('stone',sc(1.05,high-.5),sc(1.05,high),slab);
          if(detail>1){
            for(let m=0;m<r.length;m+=2){const v=sc(1.004,low)[m];b.beam('stone',v,[v[0],v[1],high-.5],.3,tint(slab,.72))}
            if(k===0&&steps===1)b.loft('railing',topRing.map(v=>[v[0],v[1],roofZ+.35]),topRing.map(v=>[v[0],v[1],roofZ+1.55]),tint(glass,1.18),false);
            const rw=q.w*a,rd=q.d*a,cs=Math.cos(rot+q.rotation),sn=Math.sin(rot+q.rotation),at=(x,y)=>[cxr+x*cs-y*sn,cyr+x*sn+y*cs],long=rw>=rd;
            const [mx,my]=at(long?-rw*.2:0,long?0:-rd*.2);if(p.slug!=='villa-miami')b.box('stone',mx,my,high,long?rw*.26:rw*.42,long?rd*.42:rd*.26,1.9,tint(slab,.8),rot+q.rotation);
            if(Math.min(rw,rd)>12&&p.slug!=='villa-miami'){const [px,py]=at(long?rw*.22:0,long?0:rd*.22);b.box('landscape',px,py,high+.02,long?rw*.3:rw*.5,long?rd*.5:rd*.3,.12,hex('#d9cdb6'),rot+q.rotation);b.box('pool',px,py,high+.14,long?rw*.16:rw*.3,long?rd*.3:rd*.16,.14,hex('#58b6d2'),rot+q.rotation)}
          }
          continue;
        }
        b.loft(p.roof==='lantern'?'glass':'stone',r,r.map(v=>[v[0],v[1],high]),p.roof==='lantern'?tint(glass,1.25):slab);if(p.roof==='lantern'&&detail>1)for(let k=0;k<r.length;k+=2)b.beam('accent',r[k],[r[k][0],r[k][1],high],.15,accent)}
    }
  }
  if((p.roof==='garden'||p.openCrown)&&detail>1)garden(b,origin.x,origin.y-(p.shape==='ushape'?q.d*.3:0),roofZ+.4,q.w*.68,q.d*(p.shape==='ushape'?.2:.65),seed);
  architecturalDetails(b,p,tower,{w,d,h,podiumH,bodyH,roofZ,crownH,rot,origin,level,bodyFloors},detail);
  // Project-specific exoskeletons and architectural features, observed in references.
  if(p.slug==='bentley-residences-sunny-isles'&&detail>1){
    const count=12,steps=8;
    for(let j=0;j<steps;j++)for(let k=0;k<count;k++){const a=TAU*k/count,aa=a+PI/count;const z0=podiumH+bodyH*j/steps,z1=podiumH+bodyH*(j+.5)/steps,z2=podiumH+bodyH*(j+1)/steps;const v=(t,z)=>{const q=floorTransform(p,(z-podiumH)/bodyH,w,d);return [origin.x+Math.cos(t)*q.w*.51,origin.y+Math.sin(t)*q.d*.51]};for(const sign of [-1,1]){const mid=a+sign*PI/count;b.beam('metal',[...v(a,z0),z0],[...v(mid,z1),z1],.36,frame);b.beam('metal',[...v(mid,z1),z1],[...v(a+sign*TAU/count,z2),z2],.36,frame)}}
  }
  if(p.slug==='hub-miami'){
    // Official exterior: a white frame around each narrow end with a zigzag brace across it
    const zt=roofZ+crownH*.5,zm=podiumH+bodyH*.45,white=hex('#eef0ea');
    for(const sx of [-1,1]){const x=origin.x+sx*w*.512,y0=origin.y-d*.5,y1=origin.y+d*.5;
      b.beam('stone',[x,y0,podiumH],[x,y0,zt],.9,white);b.beam('stone',[x,y1,podiumH],[x,y1,zt],.9,white);
      b.beam('stone',[x,y0,podiumH],[x,y1,zm],.8,white);b.beam('stone',[x,y1,zm],[x,y0,zt],.8,white)}
  }
  if(p.slug==='villa-miami'){
    for(let k=0;k<6;k++){const a=k*TAU/6;const r=level(0),top=level(bodyFloors);b.beam('accent',[origin.x+Math.cos(a)*w*.51,origin.y+Math.sin(a)*d*.51,podiumH],[origin.x+Math.cos(a)*q.w*.51,origin.y+Math.sin(a)*q.d*.51,roofZ+crownH],.5,accent)}
    const helipad=outline('ellipse',w*.72,w*.72,.1,2).map(([x,y])=>[x+origin.x,y+origin.y]);b.prism('metal',helipad,h-.4,h,hex('#a1adae'));
  }
  if(p.slug==='888-brickell-by-dolce-gabbana'){
    for(let k=0;k<4;k++){const x=origin.x+(-.45+.3*k)*w;b.beam('accent',[x,origin.y-d*.51,podiumH],[x,origin.y-d*.51,roofZ+crownH],.35,accent)}
    for(let i=0;i<5;i++)b.box('accent',origin.x,origin.y,roofZ+crownH*i/5,w*1.04,d*1.04,.25,accent,rot);
  }
}

function architecturalDetails(b,p,t,c,detail){
 const {w,d,h,podiumH,bodyH,roofZ,crownH,rot,origin,level,bodyFloors}=c,slab=hex(p.slab),frame=hex(p.frame),accent=hex(p.accent);
 const xyz=(x,y,z)=>[origin.x+x*Math.cos(rot)-y*Math.sin(rot),origin.y+x*Math.sin(rot)+y*Math.cos(rot),z];
 const beam=(x,y,z,X,Y,Z,width,color=slab,bucket='stone')=>b.beam(bucket,xyz(x,y,z),xyz(X,Y,Z),width,color);
 const box=(x,y,z,ww,dd,hh,color=slab,bucket='stone')=>{const v=xyz(x,y,z);b.box(bucket,v[0],v[1],z,ww,dd,hh,color,rot)};
 // Open rooftop portals are actual voids rather than an opaque cap.
 if(p.openCrown||p.canopy){
  const z=roofZ,top=h,ww=w*(p.crownOverhang||1.02),dd=d*(p.crownOverhang||1.02),col=p.canopy?frame:slab;
  const base=ring({...p,shape:p.crownShape||(p.shape==='ellipse'?'ellipse':'rounded')},z,ww,dd,{...origin,rotation:rot,detail});
  for(let i=0;i<base.length;i+=Math.max(1,Math.floor(base.length/8)))b.beam('stone',base[i],[base[i][0],base[i][1],top],p.canopy?.45:.9,col);
  const upper=base.map(v=>[v[0],v[1],top]);for(let i=0;i<upper.length;i++)b.beam('stone',upper[i],upper[(i+1)%upper.length],p.crownBeamM||(p.canopy?.5:1.2),col);
  if(p.canopy)b.loft('metal',upper,upper.map(v=>[v[0],v[1],v[2]+.35]),col);
  if(p.pergola)for(let x=-ww*.45;x<ww*.48;x+=3)beam(x,-dd/2,top,x,dd/2,top,.22,accent,'accent');
 }
 if(p.grid||p.masonry){
  const step=p.grid||5.5,thick=p.masonry?Math.min(1.7,step*.26):.6,z0=podiumH;
  if(['setbacks','terraced'].includes(p.form)){
   for(let f=0;f<bodyFloors;f++){const a=level(f,.1),z=level(f,.1,f+1),skip=Math.max(1,Math.round(a.length/Math.max(8,(w+d)/step*2)));
    for(let k=0;k<a.length;k+=skip)b.beam('stone',a[k],z[k],thick,slab);
    for(let k=0;k<a.length;k++)b.beam('stone',a[k],a[(k+1)%a.length],p.masonry?.75:.32,slab);
   }
  }else for(const side of [-1,1]){
   for(let x=-w/2+.5;x<w/2;x+=step)beam(x,side*d*.502,z0,x,side*d*.502,roofZ,thick);
   for(let y=-d/2+.5;y<d/2;y+=step)beam(side*w*.502,y,z0,side*w*.502,y,roofZ,thick);
   for(let f=0;f<=bodyFloors;f++){const z=z0+bodyH*f/bodyFloors;beam(-w/2,side*d*.502,z,w/2,side*d*.502,z,p.masonry?.85:.32);beam(side*w*.502,-d/2,z,side*w*.502,d/2,z,p.masonry?.85:.32)}
  }
 }
 if(p.fullRibs){for(let i=0;i<=p.fullRibs;i++){const x=-w*.48+w*.96*i/p.fullRibs;for(const side of [-1,1])beam(x,side*d*.49,podiumH,x,side*d*.49,h,.75,p.ribColor?hex(p.ribColor):slab)}}
 if(p.facadePortals){
  const n=p.facadePortals,bay=w/n,z0=p.portalBase??podiumH,top=p.portalTop??roofZ;
  for(let i=0;i<n;i++){const x=-w/2+bay*(i+.5),ww=bay*.85,r=ww*.2;for(const side of [-1,1]){
   // portalFlat: square-headed frames (posts and a straight lintel) where the design has no arches
   if(p.portalFlat){beam(x-ww/2,side*d*.51,z0,x-ww/2,side*d*.51,top,.8);beam(x+ww/2,side*d*.51,z0,x+ww/2,side*d*.51,top,.8);beam(x-ww/2,side*d*.51,top,x+ww/2,side*d*.51,top,.8);continue}
   beam(x-ww/2,side*d*.51,z0,x-ww/2,side*d*.51,top-r,.8);beam(x+ww/2,side*d*.51,z0,x+ww/2,side*d*.51,top-r,.8);
   for(let j=0;j<20;j++){const a=PI*j/20,aa=PI*(j+1)/20;beam(x+ww/2*Math.cos(a),side*d*.51,top-r+r*Math.sin(a),x+ww/2*Math.cos(aa),side*d*.51,top-r+r*Math.sin(aa),.8)}
  }}
 }
 if(p.slug==='hq-residences-miami'){
  const steps=Math.max(3,Math.round(bodyFloors/7)),count=8;
  for(let j=0;j<steps;j++)for(let k=0;k<count;k++)for(const sign of [-1,1]){
   const a=TAU*k/count,aa=a+sign*TAU/count,z0=podiumH+bodyH*j/steps,z1=podiumH+bodyH*(j+1)/steps;
   const edge=(a,z)=>xyz(Math.cos(a)*w*.54,Math.sin(a)*d*.54,z);b.beam('stone',edge(a,z0),edge(aa,z1),1.05,slab);
  }
 }
 if(p.slug==='hub-miami'){const x=w*.515;beam(x,-d*.47,podiumH,x,d*.47,h*.55,1.5);beam(x,d*.47,h*.55,x,-d*.47,h*.92,1.5)}
 // (Lofty Brickell's facade oval removed 3 Dec 2026: neither its design note nor the published descriptions mention one; its rooftop halo is the open crown)
 if(p.slug==='villa-miami'){
  for(const side of [-1,1]){beam(-w*.48,side*d*.48,podiumH,-w*.3,side*d*.3,h*.18,1,accent,'accent');beam(w*.48,side*d*.48,podiumH,w*.3,side*d*.3,h*.18,1,accent,'accent')}
  const rr=ring(p,h-.7,w*1.04,d*1.04,{...origin,rotation:rot,detail});for(let i=0;i<rr.length;i++)b.beam('accent',rr[i],rr[(i+1)%rr.length],1.8,accent);
 }
 if(p.slug==='st-regis-residences-brickell')beam(w*.25,0,h*.95,w*.25,0,h*1.045,.35,frame,'metal');
 if(p.slug==='e11even-residences-beyond'){const r=ring({shape:'ellipse'},h+.3,w*.6,w*.6,{...origin,detail});b.loft('metal',r,r.map(v=>[v[0],v[1],v[2]+.3]),frame)}
 if(p.slug==='duos-wynwood'&&detail>1){
  const bay=w/5,fh=bodyH/bodyFloors;
  for(let k=0;k<5;k++)for(let f=k%3;f<bodyFloors;f+=3){const x=-w/2+bay*k,y=-d*.53,z=podiumH+f*fh,top=Math.min(roofZ,z+fh*(2+k%2));beam(x,y,z,x,y,top,.65);beam(x+bay,y,z,x+bay,y,top,.65);beam(x,y,z,x+bay,y,z,.65);beam(x,y,top,x+bay,y,top,.65)}
 }
 if(p.slug==='619-brickell-by-nobu')for(let k=1;k<5;k++){const z=podiumH+bodyH*k/5;garden(b,origin.x,origin.y,z,w*.28,d*.25,hash(p.slug)+k)}
 // Extend roof silhouettes into the low-detail fallback geometry too.
 if(crownH>.3&&!p.openCrown&&!p.canopy)b.proxyPart(level(bodyFloors),roofZ,h,p.slab);
}
function townhomes(b,p,detail){
 const count=p.slug==='bay-villas'?10:5;
 for(const row of p.towers){const alongY=p.slug==='bay-villas',unit=(alongY?row.depthM:row.widthM)/count;
  for(let i=0;i<count;i++){
   const x=row.x+(alongY?0:-row.widthM/2+unit*(i+.5)),y=row.y+(alongY?-row.depthM/2+unit*(i+.5):0),w=alongY?row.widthM:unit-.18,d=alongY?unit-.18:row.depthM;
   const q={...p,shape:'rect',form:'straight',widthM:w,depthM:d,grid:3.5,openCrown:true,canopy:false,pergola:true,crownRatio:.17,roof:'flat',masonry:true,balconyDepth:.4,fullRibs:0};
   regularTower(b,q,{x,y,widthM:w,depthM:d,heightRatio:1},detail);
   const outside=alongY?Math.sign(row.x):Math.sign(row.y);
   if(alongY)b.box('accent',x+outside*w*.505,y-d*.25,.2,.2,d*.35,p.height*.79,hex(p.accent));
   else b.box('accent',x-w*.25,y+outside*d*.505,.2,w*.35,.2,p.height*.79,hex(p.accent));
  }
 }
}

function delano(b,p,detail){
 podium(b,p,detail);
 const base={...p,height:p.height*.82,floors:Math.round(p.floors*.82),roof:'flat',crownRatio:0,form:'sail'};
 regularTower(b,base,{x:0,y:0,widthM:p.widthM,depthM:p.depthM},detail);
 for(const [x,w,ratio]of [[-p.widthM*.3,p.widthM*.35,.18],[p.widthM*.28,p.widthM*.37,.11]]){
  const q={...p,shape:'lens',height:p.height*ratio,floors:Math.round(p.floors*ratio),podiumFloors:0,roof:'sail',form:'straight',crownRatio:.35,balconyDepth:.1};const part=new Builder(q);regularTower(part,q,{x,y:0,widthM:w,depthM:p.depthM*.78},detail);mergeBuilder(b,part,p.height*.82);
 }
 const z=p.height*.865;b.box('glass',0,0,z,p.widthM*.4,p.depthM*.65,p.height*.018,hex(p.glass));
}

function mercedes(b,p,detail){
 podium(b,{...p,podiumWidthM:105,podiumDepthM:55},detail);
 const parts=[[-28,0,0,40,36,.43],[30,0,0,28,36,.43],[0,0,.43,100,37,.22],[-24,0,.65,47,36,.31],[29,0,.65,29,32,.35]];
 for(const [x,y,z,w,d,f] of parts){const q={...p,form:'straight',roof:'flat',crownRatio:0,height:p.height*f,floors:Math.max(3,Math.round(p.floors*f)),podiumFloors:0,widthM:w,depthM:d};
  const part=new Builder(q);regularTower(part,q,{x,y,widthM:w,depthM:d},detail);mergeBuilder(b,part,p.height*z);
 }
}
function mergeBuilder(b,part,dz=0){for(const [k,g]of Object.entries(part.groups)){const target=b.groups[k]||(b.groups[k]={positions:[],normals:[],colors:[]});for(let i=0;i<g.positions.length;i++)target.positions.push(g.positions[i]+(i%3===2?dz:0));for(const n of g.normals)target.normals.push(n);for(const n of g.colors)target.colors.push(n)}for(const q of part.proxy)b.proxy.push({...q,base:q.base+dz,height:q.height+dz})}
function offsetBlocks(b,p,detail){
 const n=p.slug==='42-pine'?4:3,ww=p.widthM/n,fh=p.height/Math.max(2,p.floors);
 for(let i=0;i<n;i++){
  const t={x:-p.widthM/2+ww*(i+.5),y:(i%2?1:-1)*p.depthM*.07,widthM:ww*1.05,depthM:p.depthM*(i%2?.9:1),heightRatio:i%2?.9:1};
  regularTower(b,{...p,form:'setbacks',podiumFloors:0,masonry:false,grid:ww*.5,balconyDepth:2.2,roof:'flat'},t,detail);
 }
}
function projectExtras(b,p,detail){
 const ts=p.towers||[],slab=hex(p.slab),glass=hex(p.glass),accent=hex(p.accent);
 if(['the-delmore-surfside','la-baia-bay-harbor'].includes(p.slug)&&ts.length>1){const a=ts[0],c=ts[1],z=p.height*.94,x=(a.x+c.x)/2,y=(a.y+c.y)/2,w=Math.abs(c.x-a.x),d=6;b.box('glass',x,y,z,w,d,2,hex('#4c9eae'));b.box('stone',x,y,z-.35,w,d,.35,slab)}
 if(p.slug==='the-residences-at-1428-brickell'&&detail>1){const h=p.podiumFloors*p.height/p.floors,w=p.podiumWidthM||p.widthM*p.podiumWidthFactor,d=p.podiumDepthM||p.depthM*p.podiumDepthFactor;for(let x=-w/2;x<w/2;x+=1.2)for(const sign of [-1,1])b.beam('stone',[x,sign*d*.505,0],[x,sign*d*.505,h],.45,slab)}
 if(p.slug==='888-brickell-by-dolce-gabbana'){
  const h=Math.min(p.height*.24,p.podiumFloors*p.height/p.floors),w=p.widthM*p.podiumWidthFactor,d=p.depthM*p.podiumDepthFactor;
  for(let x=-w/2+1;x<w/2;x+=5)for(const side of [-1,1])b.box('accent',x,side*d*.505,0,1.7,.8,h*.95,accent);
  for(let x=-p.widthM*.5;x<=p.widthM*.51;x+=3)for(const side of [-1,1])b.beam('metal',[x,side*p.depthM*.5,p.height*.975],[x,side*p.depthM*.5,p.height*1.015],.38,hex('#343a39'));
 }
 if(p.slug==='natiivo-fort-lauderdale'){
  const h=p.podiumFloors*p.height/p.floors,w=p.widthM*p.podiumWidthFactor,d=p.depthM*p.podiumDepthFactor,bay=7;
  for(let x=-w/2+bay/2;x<w/2;x+=bay){for(const side of [-1,1]){const y=side*d*.506;for(const xx of [x-bay*.4,x+bay*.4])b.beam('stone',[xx,y,0],[xx,y,h*.7],.8,slab);for(let j=0;j<16;j++){const a=PI*j/16,c=PI*(j+1)/16;b.beam('stone',[x+bay*.4*Math.cos(a),y,h*.7+bay*.4*Math.sin(a)],[x+bay*.4*Math.cos(c),y,h*.7+bay*.4*Math.sin(c)],.8,slab)}}}
 }
 if(p.slug==='ponce-park'){b.box('stone',0,0,p.height,p.widthM*.1,p.depthM*.16,p.height*.12,slab);}
 if(p.slug==='anantara-miami-resort-residences'){
  const h=p.podiumFloors*p.height/p.floors,w=p.widthM*p.podiumWidthFactor,d=p.depthM*p.podiumDepthFactor;
  for(let x=-w/2;x<w/2;x+=6)for(const sign of [-1,1])b.beam('accent',[x,-d*.51,0],[clamp(x+sign*12,-w/2,w/2),-d*.51,h],.35,accent);
  const r=ring({shape:'ellipse'},p.height,p.widthM*.6,p.widthM*.6,{detail});b.loft('metal',r,r.map(v=>[v[0],v[1],v[2]+.3]),accent);
 }
 if(p.slug==='the-perigon'){
  // Lift sculpted volumes over a light colonnade without altering their roof heights.
  for(const t of ts)for(const x of [-.3,.3])for(const y of [-.3,.3])b.beam('stone',[t.x+x*t.widthM,t.y+y*t.depthM,0],[t.x+x*t.widthM,t.y+y*t.depthM,5],.55,slab);
 }
}

function garden(b,x,y,z,w,d,seed){
  b.box('landscape',x,y,z,w,d,.18,hex('#5b7562'));
  for(let k=0;k<8;k++){const xx=x+(rand(seed+k*93)-.5)*w*.85,yy=y+(rand(seed+k*97)-.5)*d*.85,rr=.7+rand(seed+k*111)*.7;b.box('stone',xx,yy,z,rr*2.2,rr*2.2,.6,hex('#b7b7a5'));const pts=outline('ellipse',rr*2,rr*2,.1,0);b.loft('landscape',pts.map(p=>[p[0]+xx,p[1]+yy,z+.6]),pts.map(p=>[p[0]*.45+xx,p[1]*.45+yy,z+2.2]),hex('#456c52'))}
}

// The base of a tower: a tall lit lobby at the street, screened parking levels above it, a lit amenity level under
// the deck where there is room, and a pool deck with planting on top. Drawn from the same plan as before.
function podium(b,p,detail){
  if(!(p.podiumFloors>0))return;const z=Math.min(p.height*.24,p.podiumFloors*p.height/Math.max(2,p.floors||Math.round(p.height/3.5))),w=p.podiumWidthM||p.widthM*(p.podiumWidthFactor||1.35),d=p.podiumDepthM||p.depthM*(p.podiumDepthFactor||1.3);
  const cx=p.podiumX||0,cy=p.podiumY||0;
  const ring0=ring({...p,shape:p.podiumShape||(p.shape==='ushape'?'ushape':'rounded')},0,w,d,{detail}).map(v=>[v[0]+cx,v[1]+cy,v[2]||0]),slab=hex(p.slab),glass=hex(p.glass);
  const grow=(f,zz)=>ring0.map(v=>[cx+(v[0]-cx)*f,cy+(v[1]-cy)*f,zz]);       // the plan, scaled about its own centre, at a height
  b.loft('stone',ring0,grow(1,z),tint(slab,.85));b.proxyPart(ring0,0,z,p.slab);
  const n=p.podiumFloors,floorH=z/n,warm=hex('#c79a68'),screen=tint(slab,.8);
  const lobby=Math.min(n,Math.max(1,Math.round(6.4/floorH))),amenity=n-lobby>=3?n-1:-1;
  // lobby: one tall band of warm glass under a projecting canopy
  b.loft('lit',grow(1.002,.4),grow(1.002,lobby*floorH-.4),warm,false);
  b.loft('stone',grow(1.03,lobby*floorH-.4),grow(1.03,lobby*floorH),slab);
  if(detail>1)for(let k=0;k<ring0.length;k+=2){const q=grow(1.006,0)[k];b.beam('stone',q,[q[0],q[1],lobby*floorH-.4],.34,tint(slab,.7))}
  for(let i=lobby;i<n;i++){
    const z0=i*floorH,z1=(i+1)*floorH;
    if(i===amenity)b.loft('lit',grow(1.002,z0+.45),grow(1.002,z1-.35),tint(warm,.9),false);
    else{                                                                   // parking: a solid screen with a shadow line, no glass
      b.loft('stone',grow(1.004,z0+.25),grow(1.004,z1-.55),screen,false);
      b.loft('stone',grow(.992,z1-.55),grow(.992,z1-.3),tint(slab,.5),false);
    }
    b.loft('stone',grow(1.012,z1-.3),grow(1.012,z1),slab);
    if(detail>1&&i!==amenity)for(let k=0;k<ring0.length;k+=2){const q=grow(1.009,z0)[k];b.beam('stone',q,[q[0],q[1],z1],.3,tint(slab,.92))}
  }
  b.loft('stone',grow(1.018,z),grow(1.018,z+.3),slab);
  // deck: paving, then a pool and planting on whichever side of the tower has most room
  b.cap('landscape',grow(.985,z+.32),hex('#d9cdb6'));
  const tw=p.widthM/2,td=p.depthM/2;
  const room=[{m:(cx+w/2)-tw,ax:'x',sg:1},{m:-tw-(cx-w/2),ax:'x',sg:-1},{m:(cy+d/2)-td,ax:'y',sg:1},{m:-td-(cy-d/2),ax:'y',sg:-1}].sort((a,c)=>c.m-a.m)[0];
  if(room.m>=9){
    const across=Math.min(room.m*.42,9),along=Math.min((room.ax==='x'?d:w)*.5,28),off=(room.ax==='x'?tw:td)+room.m*.5;
    const px=room.ax==='x'?room.sg*off:cx,py=room.ax==='y'?room.sg*off:cy,pw=room.ax==='x'?across:along,pd=room.ax==='x'?along:across;
    b.box('pool',px,py,z+.3,pw,pd,.22,hex('#43b4d6'));
    if(detail>1){const seed=hash(p.slug);for(let k=0;k<6;k++){const t=(k+.5)/6-.5,e=(k%2?1:-1)*(across*.5+1.6);const xx=room.ax==='x'?px+e:px+t*along,yy=room.ax==='x'?py+t*along:py+e,hh=3.2+rand(seed+k*31)*1.6;
      b.beam('stone',[xx,yy,z+.3],[xx,yy,z+.3+hh],.28,hex('#8a7558'));const pts=outline('ellipse',3.6,3.6,.1,0);b.loft('landscape',pts.map(q=>[q[0]+xx,q[1]+yy,z+.3+hh+.7]),pts.map(q=>[q[0]*.15+xx,q[1]*.15+yy,z+.3+hh-.2]),hex('#4c7d4f'))}}
  }
  if(p.terraceGarden&&detail>1)garden(b,cx+w*.28,cy+d*.27,z+.3,w*.23,d*.22,hash(p.slug));
}

function cubes(b,p,detail){
  const w=p.widthM,d=p.depthM,glass=hex(p.glass),frame=hex(p.frame),slab=hex(p.slab);const total=p.slug==='waldorf-astoria-residences-miami'?9:5,h=p.height/total;
  const offsets=p.slug==='waldorf-astoria-residences-miami'?[[0,0],[-.1,.03],[.05,.04],[-.12,0],[.08,-.04],[.18,.01],[.04,.08],[.16,.1],[.01,.05]]:[[0,0],[.12,.02],[-.08,-.05],[.05,.06],[-.12,0]];
  for(let i=0;i<total;i++){
    const [ox,oy]=offsets[i],x=w*ox,y=d*oy,ww=w*(i<2?1.08:1),dd=d*(i<2?1.05:1),z=i*h;
    b.box('glass',x,y,z+.35,ww,dd,h-.7,glass);b.box('metal',x,y,z,ww+.3,dd+.3,.35,frame);b.box('metal',x,y,z+h-.35,ww+.3,dd+.3,.35,frame);
    const levels=Math.max(3,Math.round((p.floors||90)/total)),fh=(h-.7)/levels;
    for(let f=1;f<levels;f++)b.box('metal',x,y,z+.35+f*fh,ww+.12,dd+.12,.12,tint(frame,.8));
    if(detail>1){for(let k=0;k<=Math.round(ww/3);k++){const xx=x-ww/2+k*ww/Math.round(ww/3);for(const yy of [y-dd/2,y+dd/2])b.beam('metal',[xx,yy,z+.35],[xx,yy,z+h-.35],.09,frame)}for(let k=0;k<=Math.round(dd/3);k++){const yy=y-dd/2+k*dd/Math.round(dd/3);for(const xx of [x-ww/2,x+ww/2])b.beam('metal',[xx,yy,z+.35],[xx,yy,z+h-.35],.09,frame)}}
    b.proxyPart(outline('rect',ww,dd).map(([a,c])=>[a+x,c+y]),z,z+h,p.glass);
  }
}

export function buildTower(profile,{detail=2}={}){
  const p={shape:'rounded',form:'straight',widthM:36,depthM:30,height:100,floors:28,cornerRadius:.14,glass:'#779ca8',slab:'#e8e7e0',frame:'#bcc6c8',accent:'#b1a28a',...profile};
  const b=new Builder(p);
  if(p.slug==='waldorf-astoria-residences-miami')cubes(b,p,detail);
  else if(['bay-villas','villa17'].includes(p.slug))townhomes(b,p,detail);
  else if(p.slug==='delano-residences-miami')delano(b,p,detail);
  else if(p.slug==='mercedes-benz-places-miami')mercedes(b,p,detail);
  else if(['42-pine','alchemy-wynwood-residences'].includes(p.slug))offsetBlocks(b,p,detail);
  else{
    podium(b,p,detail);
    // low buildings the filed drawings show standing apart from the tower (a detached garage, say)
    for(const a of p.annexes||[])podium(b,{...p,widthM:0,depthM:0,terraceGarden:false,podiumShape:'rounded',podiumFloors:Math.max(1,Math.round(a.h/(p.height/Math.max(2,p.floors||Math.round(p.height/3.5))))),podiumWidthM:a.w,podiumDepthM:a.d,podiumX:a.x,podiumY:a.y},detail);
    let towers=p.towers?.length?p.towers:[{x:0,y:0,widthM:p.widthM,depthM:p.depthM,heightRatio:1}];
    if(p.form==='pinwheel'&&towers.length===1)towers=[{x:-p.widthM*.35,y:-p.depthM*.25,widthM:p.widthM*.58,depthM:p.depthM*.6,heightRatio:.82,rotation:-25},{x:p.widthM*.28,y:-p.depthM*.1,widthM:p.widthM*.6,depthM:p.depthM*.6,heightRatio:1,rotation:25},{x:0,y:p.depthM*.36,widthM:p.widthM*.58,depthM:p.depthM*.6,heightRatio:.9,rotation:-25}];
    for(let i=0;i<towers.length;i++){const t=towers[i],override=t.profile||{};if(p.slug==='woma-wynwood'){override.slab=['#b8543e','#243b49','#bb8a36'][i];override.frame=override.slab;override.masonry=true;override.grid=4;override.form='straight';}regularTower(b,{...p,...override},t,detail);}
    if(p.slug==='faena-residences-miami'&&towers.length>1){const a=towers[0],c=towers[1],z=p.height*.86,w=Math.abs(c.x-a.x)+(a.widthM+c.widthM)*.38;for(let i=0;i<3;i++)b.box(i===1?'glass':'accent',(a.x+c.x)/2,(a.y+c.y)/2,z+i*p.height*.018,w,Math.min(a.depthM,c.depthM)*.7,p.height*.018,i===1?hex(p.glass):hex(p.accent));}
  }
  projectExtras(b,p,detail);
  const groups=Object.fromEntries(Object.entries(b.groups).map(([k,g])=>[k,{positions:new Float32Array(g.positions),normals:new Float32Array(g.normals),colors:new Float32Array(g.colors)}]));
  let triangles=0;const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(const g of Object.values(groups)){triangles+=g.positions.length/9;for(let i=0;i<g.positions.length;i++) {const a=i%3;min[a]=Math.min(min[a],g.positions[i]);max[a]=Math.max(max[a],g.positions[i])}}
  return {groups,triangles,bounds:{min,max},proxy:b.proxy};
}

export function serializeTower(model){return {...model,groups:Object.fromEntries(Object.entries(model.groups).map(([key,g])=>[key,Object.fromEntries(Object.entries(g).map(([k,a])=>[k,Array.from(a)]))]))}}
