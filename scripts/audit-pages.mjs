#!/usr/bin/env node
// Page audit: crawls every URL in the sitemap of a running build and checks the basics on each page.
// Usage: npm run build && npx next start -p 3111, then: node scripts/audit-pages.mjs [baseUrl]
// Default base is http://localhost:3111. Run it against a local build, not the live site:
// a fast crawl of the live site trips Vercel's bot checkpoint.
// Checks: title present and <= 60 chars, description 70-160 chars, exactly one <h1>, canonical equals the
// sitemap URL, no noindex on a sitemap URL, every JSON-LD block parses, duplicate titles and descriptions.
// Exits 1 when any error is found; warnings alone exit 0.

const BASE = (process.argv[2] || 'http://localhost:3111').replace(/\/$/, '');
const SITE = 'https://preconstructionmiami.net';
const WORKERS = BASE.includes('localhost') ? 6 : 1;
const PAUSE_MS = BASE.includes('localhost') ? 0 : 2000;

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (!urls.length) throw new Error('No URLs in sitemap');
  const results = [];
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const url = urls[next++];
      const path = url.replace(SITE, '') || '/';
      const issues = [];
      let page = null;
      try {
        const res = await fetch(BASE + path, { headers: { 'User-Agent': 'pcm-page-audit' } });
        if (res.status !== 200) issues.push(['error', `HTTP ${res.status}`]);
        const html = await res.text();
        const title = decode((html.match(/<title>(.*?)<\/title>/s) || [])[1] || '');
        const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
        const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
        const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
        const h1 = (html.match(/<h1[\s>]/g) || []).length;
        if (!title) issues.push(['error', 'missing title']);
        else if (title.length > 60) issues.push(['warn', `title ${title.length} chars`]);
        if (!desc) issues.push(['error', 'missing description']);
        else if (desc.length > 160) issues.push(['warn', `description ${desc.length} chars`]);
        else if (desc.length < 70) issues.push(['warn', `description ${desc.length} chars`]);
        if (h1 !== 1) issues.push(['error', `${h1} h1 tags`]);
        if (canon && canon.replace(/\/$/, '') !== url.replace(/\/$/, '')) issues.push(['error', `canonical ${canon}`]);
        if (!canon) issues.push(['warn', 'no canonical']);
        if (/noindex/.test(robots)) issues.push(['error', 'noindex page in sitemap']);
        for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
          try { JSON.parse(m[1]); } catch { issues.push(['error', 'JSON-LD does not parse']); }
        }
        page = { title, desc };
      } catch (e) {
        issues.push(['error', `fetch failed: ${e.message}`]);
      }
      results.push({ path, page, issues });
      if (PAUSE_MS) await sleep(PAUSE_MS);
    }
  }
  await Promise.all(Array.from({ length: WORKERS }, worker));

  for (const key of ['title', 'desc']) {
    const seen = new Map();
    for (const r of results) if (r.page?.[key]) seen.set(r.page[key], [...(seen.get(r.page[key]) || []), r]);
    for (const [, rs] of seen) if (rs.length > 1) for (const r of rs) r.issues.push(['warn', `duplicate ${key === 'desc' ? 'description' : 'title'} (${rs.length} pages)`]);
  }

  let errors = 0, warns = 0;
  for (const r of results.sort((a, b) => a.path.localeCompare(b.path))) {
    for (const [level, msg] of r.issues) {
      level === 'error' ? errors++ : warns++;
      console.log(`${level === 'error' ? 'ERROR' : 'warn '}  ${r.path}  ${msg}`);
    }
  }
  console.log(`\n${results.length} pages, ${errors} errors, ${warns} warnings`);
  process.exit(errors ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
