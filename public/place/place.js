// Brings a building, development or neighborhood page to life: the real outline stands up among its real neighbors,
// and two sliders move the sun and the floor. The page is complete without it. Started by src/components/place/PlaceStage.tsx.
import * as sky from './sky.js';
import {around,find,inside,mid,ready} from './city.js';
const num=n=>Number(n).toLocaleString('en-US'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:900px)');
const DAYS=[[[2026,12,21],-5],[[2026,3,20],-4],[[2026,6,21],-4]],FT=3.28084,FAR=880,CAP=2500,OPEN=300,SUNNY=2,STORY=3.15;
const h12=m=>{m=Math.round(m);const h=Math.floor(m/60);return`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const area=r=>{let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[j]*r[i+1]-r[i]*r[j+1];return Math.abs(a/2)};
const el=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n};

// Which shapes are the subject, how tall it is, and whether that height is known.
function subject(at,map){
  if(at.ring){const list=map.all.filter(s=>!s.hull),own=list.filter(s=>at.ring.some(r=>inside(s.x,s.y,r)));return{subj:own,rest:list.filter(s=>!own.includes(s)),known:true}}
  const list=map.all.filter(s=>!s.hull);
  if(at.build){ // Not standing yet, or too new for the map: a plain block of the right height.
    const old=find(map,at.n).filter(s=>Math.hypot(s.x,s.y)<90),H=at.m||at.floors*STORY,done=old.length&&Math.max(...old.map(s=>s.top))>H*.75&&at.done;
    if(done)return{subj:old,rest:list.filter(s=>!old.includes(s)),known:true,real:true};
    const near=list.filter(s=>Math.hypot(s.x,s.y)<220),t=sky.turnOf(near.length?near:[{p:[[0,0,0,10,10,10,10,0]]}])*Math.PI/180,[w,d]=at.floors>18?[20,14]:at.floors>7?[27,13]:[30,17];
    const box=(a,b,top,base)=>({top,base,p:[[-a,-b,a,-b,a,b,-a,b].flatMap((v,i,q)=>i%2?[]:[q[i]*Math.cos(t)+q[i+1]*Math.sin(t),-q[i]*Math.sin(t)+q[i+1]*Math.cos(t)])]});
    const pod=Math.min(H*.3,16),subj=at.floors>12?[box(w+9,d+8,pod,0),box(w,d,H-7,pod),box(w*.72,d*.7,H,H-7)]:[box(w,d,H,0)],R=Math.hypot(w+9,d+8);
    return{subj,rest:list.filter(s=>!old.includes(s)&&Math.hypot(s.x,s.y)>R&&!inside(0,0,s.p[0])),known:true}
  }
  const own=find(map,at.n);if(!own.length)throw Error('No shape');
  const top=Math.max(...own.map(s=>s.top)),guess=(at.floors||at.high||0)*STORY,known=top>6&&(!at.floors||top>guess*.6)&&top>(at.high||0)*2.3;
  if(!known&&guess>top){const big=own.slice().sort((a,b)=>area(b.p[0])-area(a.p[0]))[0];big.top=guess;big.base=0}
  return{subj:own,rest:list.filter(s=>!own.includes(s)),known}
}
function stand(at,map){
  const {subj:own,rest,known,real}=subject(at,map),subj=ready(own),near=ready(rest.filter(s=>s.top>1)),raw=map;
  if(at.ring)return{subj,near,raw,H:60,c:[0,0],size:at.size||620,az:Math.PI-(at.from??150)*Math.PI/180,turn:0,known};
  const H=Math.max(...subj.map(s=>s.top)),tall=subj.filter(s=>s.top>H*.7).sort((a,b)=>area(b.p[0])-area(a.p[0]))[0],turn=sky.turnOf(subj),G={subj,near,raw,H,c:mid(tall.p[0]),turn,known,real};
  G.floors=Math.max(at.floors||Math.round(H/STORY),at.high&&at.high<=H/STORY*1.25?at.high:1,1);
  // Look at the building from its most open corner, on the sunny side if there is a choice.
  const v0=sky.views(subj,near,G.c,H*.5,300,turn).r;let best=0,score=-1e9;
  for(const o of[-60,-45,-30])for(let k=0;k<4;k++){const a=(turn+o+k*90+720)%360;let s=0;for(let i=-20;i<=20;i++)s+=v0[(Math.round(a)+i+360)%360]/41;s+=110*Math.cos((a-180)*Math.PI/180);if(s>score){score=s;best=a}}
  G.az=Math.PI-best*Math.PI/180;return G
}

export async function start(stage){
  const $=s=>stage.querySelector(s),css=n=>getComputedStyle(stage).getPropertyValue(n).trim(),at=JSON.parse(stage.dataset.shape);
  if(at.ring)at.ring=at.ring.map(r=>r.map((v,i)=>i%2?(v-at.lat)*110574:(v-at.lon)*111320*Math.cos(at.lat*Math.PI/180)));
  const G=stand(at,await around(at.lat,at.lon,at.ring?1500:950)),{subj,near,turn,floors}=G,cv=$('canvas'),chapters=!at.ring&&!at.card&&G.known;
  function height(){const tall=$('[data-tall]');if(tall){tall.querySelector('dd').textContent=num(Math.round(G.H*FT/5)*5);tall.hidden=false}}
  let model=null;const build=async()=>{cv.hidden=false;model=(await import('./model.js')).make(cv,{still,phone});model.load(G,['--bg','--on','--ac'].map(css))};
  const fail=e=>{model=null;cv.hidden=true;stage.classList.add('bp-off');console.info('No 3D in this browser',e)};
  if(!chapters)stage.classList.add('bp-simple');
  stage.addEventListener('click',e=>{const b=e.target.closest('.bp-above');if(b&&model)b.textContent=model.above()?'Stand it back up':'See it from above'});
  if(!stage.isConnected)return;
  if(at.card&&G.known)height();
  if(!chapters){try{await build();const [d,off]=DAYS[1];model.sun(sky.sun(d,at.ring?1010:930,off,at.lat,at.lon));stage.classList.add('bp-ready')}catch(e){fail(e)}return model}
  if(!at.build||G.real)height();
  let day=1,min=930,floor=1,ends,playing=0,walls={},later;
  const fl=stage.querySelectorAll('.bp-floor'),time=$('#bp-time'),slide=$('#bp-floor'),play=$('#bp-play'),heightOf=f=>(f-1)/floors*G.H+1.5;
  const rows=(id,list)=>{const box=$(id);box.hidden=!list.length;box.lastElementChild.replaceChildren(...list.map(([side,share,text,unit])=>{const r=el('div'),bar=el('i'),b=el('b');bar.style.setProperty('--w',share*100+'%');b.append(el('span',text),' ',el('span',unit));r.append(el('span',side),bar,b);return r}))};
  const light=()=>{const [d,off]=DAYS[day];$('#bp-clock').textContent=h12(min);time.value=min;time.setAttribute('aria-valuetext',h12(min));model?.sun(sky.sun(d,min,off,at.lat,at.lon))};
  const hours=()=>{const [d,off]=DAYS[day],v=sky.sunHours(walls[floor]||=sky.walls(subj,near,heightOf(floor),turn),d,off,at.lat,at.lon,ends),L=(ends[1]-ends[0])/60;
    rows('#bp-hours',v.map((x,i)=>[x,i]).filter(([x])=>typeof x==='number'&&x>=SUNNY).map(([x,i])=>[sky.SIDES[i],Math.min(1,x/L),String(Math.round(x*2)/2),'hours']))};
  const setDay=i=>{day=i;const [d,off]=DAYS[i];ends=sky.dayEnds(d,off,at.lat,at.lon);time.min=Math.ceil(ends[0]/5)*5+15;time.max=Math.floor(ends[1]/5)*5-15;min=Math.max(+time.min,Math.min(+time.max,min));
    stage.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.day===i));$('#bp-ends').textContent=h12(ends[0])+' – '+h12(ends[1]);light();hours()};
  const setFloor=f=>{floor=Math.max(1,Math.min(floors,f));slide.value=floor;slide.setAttribute('aria-valuetext','Floor '+floor);fl.forEach(n=>n.textContent=floor);
    $('[data-step="-1"]').disabled=floor===1;$('[data-step="1"]').disabled=floor===floors;
    const h=heightOf(floor),v=sky.views(subj,near,G.c,h,FAR,turn);$('#bp-up').textContent=num(Math.round((h-1.5)*FT/5)*5);
    rows('#bp-far',v.side.map((m,i)=>[m*FT,i]).filter(([m])=>m>=OPEN).map(([m,i])=>[sky.SIDES[i],Math.min(1,m/CAP),m>=CAP?num(CAP)+'+':num(Math.round(m/50)*50),'ft']));
    model?.floor(h,v.r,G.H/floors);clearTimeout(later);later=setTimeout(hours,90)};
  const stop=()=>{cancelAnimationFrame(playing);playing=0;play.textContent='Play the day'};
  stage.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.day){stop();setDay(+b.dataset.day)}else if(b.dataset.step)setFloor(floor+ +b.dataset.step)
    else if(b===play){if(playing)return stop();play.textContent='Pause';if(min>+time.max-10)min=+time.min;let last=performance.now();
      const go=t=>{min=Math.min(+time.max,min+(t-last)*.075);last=t;light();if(min>=+time.max)stop();else playing=requestAnimationFrame(go)};playing=requestAnimationFrame(go)}});
  time.oninput=()=>{stop();min=+time.value;light()};slide.oninput=()=>setFloor(+slide.value);
  slide.max=floors;slide.disabled=floors<2;setDay(1);setFloor(Math.max(Math.min(2,floors),Math.round(floors*.7)));
  // The numbers above don't need the model, so an old browser without 3D keeps them.
  try{await build();light();setFloor(floor);stage.classList.add('bp-ready')}catch(e){fail(e)}return model
}
