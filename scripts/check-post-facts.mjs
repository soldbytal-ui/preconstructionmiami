import fs from 'fs';
// Compares what the older guides say about a project (floors, homes, year) with its listing. Read only.
const src=fs.readFileSync('src/lib/supabase.ts','utf8'),U=src.match(/https:\/\/[a-z]+\.supabase\.co/)[0],K=src.match(/SUPABASE_ANON_KEY \|\|\s*'([^']+)'/)[1];
const get=async q=>(await fetch(`${U}/rest/v1/${q}`,{headers:{apikey:K,authorization:'Bearer '+K}})).json();
const P=await get('projects?select=slug,name,floors,units:totalUnits,status,estCompletion,priceMin,address&limit=300'),B=await get('blog_posts?select=slug,title,content&limit=100');
if(!Array.isArray(P)||!Array.isArray(B)){console.log(JSON.stringify(P).slice(0,200),JSON.stringify(B).slice(0,200));process.exit()}
fs.writeFileSync('/tmp/P.json',JSON.stringify(P));fs.writeFileSync('/tmp/B.json',JSON.stringify(B));
const S=new Set(P.map(p=>p.slug));
for(const b of B){if(/2027|under-|most-expensive|completing/.test(b.slug))continue;const out=[];
 for(const line of b.content.split('\n')){const ls=[...line.matchAll(/\/properties\/([a-z0-9-]+)/g)].map(m=>m[1]);for(const l of ls)if(!S.has(l))out.push('DEAD '+l);
  const ps=P.filter(p=>line.includes(p.name)||ls.includes(p.slug)||(p.name.replace(/ (Residences|Miami|Brickell)\b/g,'').length>6&&line.includes(p.name.replace(/ (Residences|Miami)\b/g,''))));if(ps.length!==1)continue;const p=ps[0];
  for(const m of line.matchAll(/(\d{2,3})[- ](?:story|stories|storey|storeys|floors?)\b/g))if(p.floors&&+m[1]!==p.floors)out.push(`${p.slug} floors ${m[1]} / listing ${p.floors}`);
  for(const m of line.matchAll(/([\d,]{2,5}) (?:units|residences|condos|homes|condominiums)\b/g)){const n=+m[1].replace(',','');if(p.units&&n!==p.units&&n<3000)out.push(`${p.slug} units ${n} / listing ${p.units}`)}
  for(const m of line.matchAll(/\b(202[4-9]|203\d)\b/g))if(p.estCompletion&&!String(p.estCompletion).includes(m[1]))out.push(`${p.slug} year ${m[1]} / listing ${p.estCompletion} ${p.status} :: ${line.slice(Math.max(0,m.index-70),m.index+20)}`);
 }
 if(out.length)console.log('\n##',b.slug,'\n'+[...new Set(out)].join('\n'));}
