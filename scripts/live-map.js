// The only way autopilot opens Google's 3D city on the live site. Each opening is one billed Google request, so this
// counts them in data/google-map-openings.csv and refuses after 3 a day or 60 a month (Google gives 1,000 a month free).
//   NODE_PATH=$(npm root -g) node scripts/live-map.js "<reason>" "/miami-3d?project=<slug>" <output folder> [phone]
// Never opens listing pages in bulk. Leads are blocked. `--status` prints the count without opening anything.
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '../data/google-map-openings.csv'), DAY = 3, MONTH = 60;
const rows = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8').trim().split('\n').slice(1) : [];
const now = new Date().toISOString(), n = (len) => rows.filter((r) => r.slice(0, len) === now.slice(0, len)).length;
const today = n(10), month = n(7);
console.log(`Google map openings by autopilot: ${today}/${DAY} today, ${month}/${MONTH} this month (UTC)`);
const [why, url, out, phone] = process.argv.slice(2);
const STEPS = process.env.STEPS;   // optional: a script (page, out) => … run in this same opening, after the city has loaded
if (why === '--status') process.exit(0);
if (!why || !url?.startsWith('/') || !out) { console.error('usage: live-map.js "<reason>" "/path" <output folder> [phone]'); process.exit(2); }
if (today >= DAY || month >= MONTH) { console.error('LIMIT REACHED: use the fictional test city instead.'); process.exit(3); }
// Counted before opening, so a crash can never hide a paid request
if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, 'time_utc,path,reason\n');
fs.appendFileSync(FILE, `${now},${url.replace(/,/g, ';')},${why.replace(/[,\n]/g, ';')}\n`);
const { chromium, devices } = require('playwright');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(phone ? devices['iPhone 13'] : { viewport: { width: +process.env.W || 1000, height: +process.env.H || 720 } });
  let refused = 0; p.on('response', (r) => { if (r.headers()['x-vercel-mitigated']) refused++; });
  let roots = 0, tiles = 0, bytes = 0;
  p.on('pageerror', (e) => console.log('ERR', e.message));
  p.on('response', (r) => { if (r.url().includes('tile.googleapis.com')) { r.url().includes('/root.json') ? roots++ : tiles++; bytes += +(r.headers()['content-length'] || 0); } });
  await p.route('**/api/leads*', (r) => r.abort());
  const t0 = Date.now();
  await p.goto('https://preconstructionmiami.net' + url);
  await p.waitForTimeout(4000);
  if (refused) { console.log('Vercel bot check refused this browser. Do not work around it; try again in a later round. No Google request was made:', roots === 0); await b.close(); return; }
  for (const at of [15, 40, 85, 140]) {
    await p.waitForTimeout(Math.max(0, at * 1000 - (Date.now() - t0)));
    await p.screenshot({ path: path.join(out, `t${at}.png`) });
    console.log(`${at}s: ${roots} billed, ${tiles} tiles, ${(bytes / 1e6).toFixed(1)} MB`);
  }
  if (STEPS) await require(path.resolve(STEPS))(p, out);
  await b.close();
  if (roots > 1) console.log('WARNING: more than one billed request in one opening. Find out why before anything else.');
})();
