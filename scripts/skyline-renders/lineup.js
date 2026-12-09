const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [out, ...slugs] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1200, height: 1400 } }); const man = {}; const errs = [];
  pg.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  for (const s of slugs) {
    await pg.goto(`http://localhost:8765/lineup.html?slug=${s}&rot=32&el=6&px=3`, { waitUntil: 'load' });
    const d = await pg.waitForFunction(() => window.__done, null, { timeout: 60000 }).then(h => h.jsonValue()).catch(() => null);
    if (!d) { console.log('fail', s); continue; }
    await pg.locator('canvas').screenshot({ path: `${out}/${s}.png`, omitBackground: true });
    man[s] = d;
  }
  fs.writeFileSync(`${out}/manifest.json`, JSON.stringify(man));
  if (errs.length) console.log('errors', [...new Set(errs)].slice(0, 4));
  await b.close();
})();
