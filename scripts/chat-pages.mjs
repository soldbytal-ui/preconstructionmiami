// Saves the words of the fixed pages for the chat assistant. Run against a local build after changing any of them:
//   node scripts/chat-pages.mjs http://localhost:3111
import { writeFileSync } from 'node:fs';
const base = process.argv[2] || 'http://localhost:3111';
const paths = ['/about', '/contact-us', '/florida-condo-buyer-rights', '/florida-condo-safety-law', '/closing-cost-calculator', '/monthly-cost-calculator', '/privacy', '/terms'];
const code = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', rsquo: '’' };
const out = {};
for (const p of paths) {
  const res = await fetch(base + p);
  if (!res.ok) throw new Error(`${p}: ${res.status}`);
  const html = await res.text(), main = html.match(/<main[\s\S]*<\/main>/)?.[0] || html;
  const text = main.replace(/<(script|style|svg|form|select|noscript)[\s\S]*?<\/\1>/g, ' ').replace(/<\/(p|li|h\d|tr|div|dd|dt)>/g, '\n').replace(/<[^>]+>/g, ' ')
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(\w+);/g, (m, n) => code[n] ?? m)
    .replace(/[ \t]+/g, ' ').replace(/ ?\n[\s]*/g, '\n').trim();
  out[p] = { title: (html.match(/<title>([^<]*)/)?.[1] || p).replace(/&amp;/g, '&').replace(/&#x27;/g, '’'), text: text.slice(0, 15000) };
  console.log(p, text.length);
}
writeFileSync('src/lib/chat-pages.json', JSON.stringify(out, null, 1) + '\n');
