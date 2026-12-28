const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const n=+process.argv[2];
const u=['https://dbpr-publicrecords.myfloridalicense.com/qpr/single/?appid=d217126f-2edc-408b-bb98-2c355b6f0429&sheet=HUGAcyE&opt=ctxmenu&select=clearall','https://dbpr-publicrecords.myfloridalicense.com/qpr/single/?appid=14f1ed21-7b21-4272-af14-9eaad7911440&sheet=mcprvJW&opt=ctxmenu&select=clearall'];
const p=await (await b.newContext({viewport:{width:1800,height:1000},acceptDownloads:true})).newPage();
await p.goto(u[n],{timeout:60000});await p.waitForSelector('text=Association Name',{timeout:110000});await p.waitForTimeout(3000);
const dl=p.waitForEvent('download',{timeout:120000}).catch(e=>null);
const bx=await p.locator('text=Association Name').first().boundingBox();await p.mouse.click(bx.x+5,bx.y+120,{button:'right'});await p.waitForTimeout(2500);
console.log((await p.evaluate(()=>[...document.querySelectorAll('[role=menuitem],li')].map(e=>e.innerText.trim()).filter(Boolean).slice(0,30))).join(' | '));await p.screenshot({path:`x${n}a.png`});
const step=async t=>{const l=p.locator(t).last();if(await l.count()){await l.click();await p.waitForTimeout(3000);return 1}console.log('no',t)};
await step('text=/^Export data/i')||await step('text=/^(Download as|Export)/i');await p.screenshot({path:`x${n}b.png`});console.log((await p.evaluate(()=>[...document.querySelectorAll('[role=menuitem],[role=dialog],button')].map(e=>e.innerText.trim()).filter(Boolean).slice(0,30))).join(' | '));
await p.locator('button:has-text("Export")').filter({hasNotText:'Cancel'}).last().click();await p.waitForTimeout(15000);await p.screenshot({path:`x${n}c.png`});const l=p.locator('a:has-text("download")').last();if(await l.count()){console.log(await l.getAttribute('href'));await l.click().catch(e=>console.log('clk'))}
const d=await Promise.race([dl,new Promise(r=>setTimeout(()=>r(null),40000))]);if(d){await d.saveAs(`sirs${n}.${d.suggestedFilename().split('.').pop()}`);console.log('saved',d.suggestedFilename())}
await b.close()})().catch(e=>{console.log(e.message.slice(0,400));process.exit(1)})
