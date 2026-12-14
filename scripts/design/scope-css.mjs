// Scope a design stylesheet from GPT's handoff under :where(.g) so it only styles pages that opt in with className="g".
// Usage: node scripts/design/scope-css.mjs in.css > out.css
// - drops @font-face (fonts come from next/font in src/app/layout.tsx)
// - :root, html and body become :where(.g); every other selector is prefixed with :where(.g)
// - .block becomes .gblock (Tailwind has a .block utility)
// - font names map to the next/font variables
import fs from 'fs';
import postcss from 'postcss';
const css = fs.readFileSync(process.argv[2], 'utf8');
const root = postcss.parse(css);
root.walkAtRules('font-face', (r) => r.remove());
const scopeOne = (sel) => {
  let s = sel.trim().replace(/\.block\b/g, '.gblock');
  if (/^(:root|html|body)$/.test(s)) return ':where(.g)';
  s = s.replace(/^(:root|html|body)(?=[\s.:#\[>~+])/, '').trim();
  if (!s) return ':where(.g)';
  if (/^(from|to|\d+%)$/.test(s)) return s;
  return ':where(.g) ' + s;
};
root.walkRules((rule) => {
  if (rule.parent && rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
  rule.selectors = rule.selectors.map(scopeOne);
});
root.walkDecls((d) => {
  if (/font/.test(d.prop)) d.value = d.value
    .replace(/"DM Sans"|DM Sans/g, 'var(--font-sans)').replace(/"DM Mono"|DM Mono/g, 'var(--font-mono)')
    .replace(/\bManrope\b/g, 'var(--font-display)').replace(/\bPlaya\b/g, 'var(--font-accent)');
});
process.stdout.write(root.toString());
