#!/usr/bin/env node
// Fails when a "use client" file reaches lib/supabase through its imports (directly or via other files),
// which would ship the database client to every visitor's browser. `import type` lines are ignored:
// they disappear at build time. Run: node scripts/check-client-imports.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const SRC = join(ROOT, 'src');
const BANNED = [join(SRC, 'lib/supabase')];

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(SRC).filter((f) => /\.(tsx?|jsx?|mjs)$/.test(f));

function resolveImport(from, spec) {
  let base;
  if (spec.startsWith('@/')) base = join(SRC, spec.slice(2));
  else if (spec.startsWith('.')) base = resolve(dirname(from), spec);
  else return null; // packages
  for (const ext of ['', '.ts', '.tsx', '.js', '.mjs', '/index.ts', '/index.tsx']) if (existsSync(base + ext) && statSync(base + ext).isFile()) return base + ext;
  return null;
}
function importsOf(file) {
  const s = readFileSync(file, 'utf8');
  const out = [];
  for (const m of s.matchAll(/^\s*(import|export)\s+(?!type\b)[^'"]*?from\s+['"]([^'"]+)['"]/gm)) out.push(m[2]);
  for (const m of s.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm)) out.push(m[1]);
  return out;
}
const stripExt = (p) => p.replace(/(\/index)?\.(tsx?|jsx?|mjs)$/, '');

const bad = [];
for (const f of files) {
  if (!/^\s*['"]use client['"]/.test(readFileSync(f, 'utf8'))) continue;
  const seen = new Set();
  const stack = [[f, [f]]];
  while (stack.length) {
    const [cur, path] = stack.pop();
    for (const spec of importsOf(cur)) {
      const r = resolveImport(cur, spec);
      if (!r || seen.has(r)) continue;
      seen.add(r);
      if (BANNED.includes(stripExt(r))) { bad.push([...path, r].map((p) => p.replace(ROOT + '/', '')).join(' -> ')); continue; }
      // A server action file runs on the server even when a client file imports it
      if (/^\s*['"]use server['"]/.test(readFileSync(r, 'utf8'))) continue;
      stack.push([r, [...path, r]]);
    }
  }
}
if (bad.length) {
  console.error(`Client bundles that pull in the database client (${bad.length}):\n` + bad.map((b) => '  ' + b).join('\n'));
  process.exit(1);
}
console.log('check-client-imports: no client file reaches lib/supabase');
