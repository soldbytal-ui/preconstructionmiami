// CONSTRUCTION=1 draws the All construction towers instead (public/construction, construction-renders.json).
// NODE_PATH=$(npm root -g):node_modules node scripts/skyline-renders/render.js [slug ...]
// BIG=1200 draws listed towers that many pixels tall into public/next/tower instead: the opening picture of listings without a rendering.
// Redraws public/skyline/*.webp and src/lib/skyline-renders.json from the map's own models. Needs Python with Pillow.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), { chromium } = require('playwright');
(async () => {
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'sky-'));
  execFileSync('node_modules/.bin/esbuild', ['scripts/skyline-renders/lineup.ts', '--bundle', `--outfile=${tmp}/l.js`, '--tsconfig=tsconfig.json', '--log-level=error']);
  const C = !!process.env.CONSTRUCTION, DIR = C ? 'public/construction/' : 'public/skyline/', MAN = `src/lib/${C ? 'construction' : 'skyline'}-renders.json`;
  const P = JSON.parse(fs.readFileSync(C ? 'public/construction-models.json' : 'public/tower-models.json')).projects, only = process.argv.slice(2), man = JSON.parse(fs.readFileSync(MAN));
  const todo = P.filter((p) => !only.length || only.includes(p.slug)), OUT = process.env.BIG ? 'public/next/tower/' : DIR;
  // a fresh browser every twelve towers keeps memory in hand; each batch is saved before the next, so a stop loses little
  for (let i = 0; i < todo.length; i += 12) {
    const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
    const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message)); await pg.setContent('<body></body>'); await pg.addScriptTag({ path: `${tmp}/l.js` });
    for (const p of todo.slice(i, i + 12)) { const d = await pg.evaluate((q) => window.draw(q[0], q[1]), [p, +process.env.BIG || 0]); fs.writeFileSync(`${tmp}/${p.slug}.png`, Buffer.from(d.png.split(',')[1], 'base64')); if (!process.env.BIG) man[p.slug] = d.m; }
    await b.close();
    execFileSync('python3', ['-c', `import glob,os\nfrom PIL import Image\nfor f in glob.glob('${tmp}/*.png'): Image.open(f).save('${OUT}'+os.path.basename(f)[:-4]+'.webp',quality=80,method=6); os.remove(f)`]);
    if (!process.env.BIG) fs.writeFileSync(MAN, JSON.stringify(man)); console.log(Math.min(i + 12, todo.length), 'of', todo.length);
  }
})();
