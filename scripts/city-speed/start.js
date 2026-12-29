// Measures how soon the 3D city can be used, on a throttled line, with a fictional city. Never contacts Google.
// Needs a local build (NEXT_PUBLIC_GOOGLE_MAPS_KEY=test) on port 3111 and TILES=<folder with tileset.json and c.glb>.
//   TILES=/home/claude/m5/tiles node scripts/city-speed/start.js [runs=3] [mbit=10]
// Prints: script bytes (compressed) fetched before the city is asked for and in total; seconds until the city is asked for,
// until the first and the tenth planned tower rise, and, on a listing, until its turnable model is drawn.
const { chromium } = require('playwright'), fs = require('fs'), T = process.env.TILES + '/';
const runs = +process.argv[2] || 3, mbit = +process.argv[3] || 10, mid = (a) => a.sort((x, y) => x - y)[a.length >> 1];
const PAGES = [['map', '/miami-3d'], ['map, one tower', '/miami-3d?project=una-residences'], ['listing model', '/properties/hub-miami']];
(async () => {
  const packed = require('zlib').gzipSync(Buffer.from(await (await fetch('http://localhost:3111/api/buildings-geojson')).arrayBuffer()));
  for (const [name, url] of PAGES) {
    const all = [];
    for (let i = 0; i < runs; i++) {
      const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
      const p = await b.newPage({ viewport: { width: 700, height: 500 } }), errs = []; p.on('pageerror', (e) => { errs.push(e.message); if (process.env.SHOW) console.log(e.stack.slice(0, 400)); });
      const c = await p.context().newCDPSession(p); await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: mbit * 125000, uploadThroughput: 1e6 });
      // the live site sends this file packed (149 KB, not 3.2 MB); the local server does not
      const plan = require('zlib').gunzipSync(packed); await p.route('**/api/buildings-geojson', async (r) => { await p.waitForTimeout(60 + packed.length * 8 / mbit / 1000); await r.fulfill({ status: 200, contentType: 'application/json', body: plan }); });
      let js = 0, t0 = 0; const kinds = {}, out = {}, s = () => (Date.now() - t0) / 1000;
      c.on('Network.responseReceived', (e) => { kinds[e.requestId] = /\/_next\/static\/.*\.js/.test(e.response.url); }); c.on('Network.loadingFinished', (e) => { if (kinds[e.requestId]) js += e.encodedDataLength; });
      await p.route('https://tile.googleapis.com/**', (r) => {
        const H = { 'access-control-allow-origin': '*' }; if (!r.request().url().includes('root.json')) return r.fulfill({ status: 200, headers: H, contentType: 'model/gltf-binary', body: fs.readFileSync(T + 'c.glb') });
        out.asked ??= s(); out.jsAsked ??= js / 1000; const j = JSON.parse(fs.readFileSync(T + 'tileset.json')); j.root.content.uri = '/v1/3dtiles/files/c.glb?session=abc'; return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: JSON.stringify(j) });
      });
      await p.addInitScript(() => { const t = setInterval(() => { const C = document.querySelector('.pcm-city')?.city; if (C) { C.renderer.render = () => {}; clearInterval(t); } }, 5); });   // this workspace draws in software; leave that out
      t0 = Date.now(); await p.goto('http://localhost:3111' + url, { waitUntil: 'commit' });
      if (name === 'listing model') {
        const model = '[aria-label^="3D model of"]'; await p.waitForLoadState('load'); const base = js; await p.waitForTimeout(500);
        t0 = Date.now(); await p.locator('.turn.live').first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
        await p.waitForSelector(model, { timeout: 60000 }); out.model = s(); await p.waitForTimeout(500); out.jsModel = (js - base) / 1000;
      } else { for (const n of [1, 10]) { await p.waitForFunction((n) => { const C = document.querySelector('.pcm-city')?.city; return C && C.tiles.group.parent.children.filter((o) => o.isGroup && o !== C.tiles.group && o.visible && o.children[0]?.children.length).length >= n; }, n, { timeout: 60000, polling: 50 }); out['towers' + n] = s(); } await p.waitForTimeout(6000); }
      out.js = js / 1000; out.err = errs.length; all.push(out); await b.close();
    }
    const keys = [...new Set(all.flatMap(Object.keys))]; console.log(name.padEnd(16), keys.map((k) => `${k} ${mid(all.map((a) => a[k])).toFixed(k.startsWith('js') ? 0 : 1)}`).join('  '));
  }
})();
