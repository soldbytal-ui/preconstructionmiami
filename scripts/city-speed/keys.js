// Checks keyboard control of the 3D city on the fictional city (no Google cost). Same setup as run.js: server.js up, local build on 3111.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--ignore-certificate-errors', '--no-proxy-server'] });
  for (const [w, h] of [[1200, 760], [390, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const err = []; let roots = 0; p.on('pageerror', (e) => err.push(e.message));
    await p.route(/googleapis\.com/, (r) => r.abort());
    await p.route('https://tile.googleapis.com/**', (r) => { if (/root\.json/.test(r.request().url())) roots++; return r.continue({ url: r.request().url().replace('https://tile.googleapis.com', 'https://localhost:8443') }); });
    await p.goto('http://localhost:3111/miami-3d?project=cipriani-residences-miami', { waitUntil: 'commit' });
    await p.waitForFunction(() => { const c = document.querySelector('.pcm-city')?.city; return c && c.tiles.visibleTiles.size && !c.busy; }, null, { timeout: 60000 });
    const at = () => p.evaluate(() => { const { controls: c } = document.querySelector('.pcm-city').city, e = c.object.position, t = c.target, d = e.distanceTo(t); return { x: Math.round(t.x), z: Math.round(t.z), dist: Math.round(d), turn: Math.round(Math.atan2(e.x - t.x, e.z - t.z) * 57.3), tilt: Math.round(Math.asin((e.y - t.y) / d) * 57.3) }; });
    const hold = async (k, ms = 1500) => { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(700); };
    let tabs = 0; while (tabs++ < 90 && !(await p.evaluate(() => document.activeElement?.tagName === 'CANVAS'))) await p.keyboard.press('Tab');
    console.log(w, 'reached with Tab after', tabs - 1, '| hint shown', await p.locator('.city-keys').isVisible()); console.log('start', JSON.stringify(await at()));
    for (const k of ['ArrowUp', 'ArrowRight', '-', '+']) { await hold(k); console.log(k.padEnd(12), JSON.stringify(await at())); }
    await p.keyboard.down('Shift'); await hold('ArrowRight'); console.log('Shift+Right ', JSON.stringify(await at())); await hold('ArrowUp'); console.log('Shift+Up    ', JSON.stringify(await at())); await p.keyboard.up('Shift');
    await p.screenshot({ path: `/tmp/keys-${w}.jpg`, type: 'jpeg', quality: 70 });
    const card = () => p.locator('button[aria-label="Close"]').count(); const open = await card(); await p.keyboard.press('Escape'); await p.waitForTimeout(400); const shut = await card(); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    console.log('card open', open, '| after Esc', shut, '| after Enter', await card(), '|', new URL(p.url()).search, '| page scroll', await p.evaluate(() => scrollY), '| map openings', roots, '| errors', JSON.stringify(err)); await p.close();
  } await b.close();
})();
