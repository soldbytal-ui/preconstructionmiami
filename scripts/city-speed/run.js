// Measures how fast the 3D city sharpens, on a fictional city. Never contacts Google: every tile request is sent to
// server.js, and anything that slips past is refused. Needs a local build (NEXT_PUBLIC_GOOGLE_MAPS_KEY=test) on port 3111.
//   mkdir -p /tmp/pem && openssl req -x509 -newkey rsa:2048 -nodes -keyout /tmp/pem/k.pem -out /tmp/pem/c.pem -days 30 -subj /CN=localhost
//   PEM=/tmp/pem LAT=80 MBIT=15 node scripts/city-speed/server.js &
//   NODE_PATH=$(npm root -g) node scripts/city-speed/run.js [runs=3] [hop=700,300] [draw]
// Prints seconds until: first picture; sharp within 250 m and 600 m of the spot looked at; sharp everywhere. Then the same
// after moving `hop` metres. Drawing is switched off (this workspace draws in software) unless `draw` is given.
const { chromium } = require('playwright');
const runs = +process.argv[2] || 3, hop = (process.argv[3] || '700,300').split(',').map(Number), draw = process.argv.includes('draw');
const watch = async (p, secs) => p.evaluate(async (secs) => {
  const t0 = performance.now(), out = {}; let stable = 0;
  while (performance.now() - t0 < secs * 1000) {
    await new Promise((r) => setTimeout(r, 60)); const C = document.querySelector('.pcm-city')?.city; if (!C || !C.tiles.visibleTiles.size) continue;
    const T = C.tiles, F = C.controls.target.clone().applyMatrix4(C.toTiles), cam = T.cameraInfo[0], now = (performance.now() - t0) / 1000; out.first ??= now;
    const blurry = (R) => { let bad = 0, here = 0; for (const t of T.visibleTiles) { if (!t.children.length) continue; const v = t.engineData.boundingVolume, d = v.distanceToPoint(F); if (d > R) continue; if (d < 130) here++; if (!v.intersectsFrustum(cam.frustum)) continue; const dc = v.distanceToPoint(cam.position), q = dc * T.errorFalloffDensity; if (t.geometricError / (dc * cam.sseDenominator) - 14 * (1 - Math.exp(-q * q)) > C.sharp * 1.03) bad++; } return here ? bad : 99; };
    for (const [k, R] of [['250m', 250], ['600m', 600], ['all', 1e9]]) { if (blurry(R) === 0) out[k] ??= now; else delete out[k]; }
    if (out.all != null && !C.busy) { if (++stable > 5) break; } else stable = 0;
  } return out;
}, secs);
(async () => {
  const sum = {};
  for (let i = 0; i < runs; i++) {
    const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--ignore-certificate-errors', '--no-proxy-server'] });
    const p = await b.newPage({ viewport: { width: 1000, height: 700 } }); p.on('pageerror', (e) => { if (draw) console.log('ERR', e.message); });
    await p.route(/googleapis\.com/, (r) => r.abort());
    await p.route('https://tile.googleapis.com/**', (r) => r.continue({ url: r.request().url().replace('https://tile.googleapis.com', 'https://localhost:8443') }));
    if (!draw) await p.addInitScript(() => { const t = setInterval(() => { const C = document.querySelector('.pcm-city')?.city; if (C) { C.renderer.render = () => {}; clearInterval(t); } }, 5); });
    await p.goto('http://localhost:3111/miami-3d?project=una-residences', { waitUntil: 'commit' });
    const one = await watch(p, 40); await p.evaluate((h) => document.querySelector('.pcm-city').city.hop(...h), hop); await p.waitForTimeout(1700); const two = await watch(p, 40);
    for (const [n, r] of [['open', one], ['move', two]]) for (const k in r) (sum[`${n} ${k}`] ||= []).push(r[k].toFixed(1)); await b.close();
  }
  for (const k in sum) console.log(k.padEnd(12), sum[k].join('  '));
})();
