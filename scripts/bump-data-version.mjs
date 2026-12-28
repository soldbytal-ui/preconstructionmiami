// Run in the same commit as a correction made directly in the database: node scripts/bump-data-version.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const f = 'src/lib/supabase.ts', now = new Date().toISOString().slice(0, 16), re = /DATA_VERSION = '([^']+)'/;
const live = execSync(`git show origin/main:${f}`, { encoding: 'utf8' }).match(re)[1];
writeFileSync(f, readFileSync(f, 'utf8').replace(re, `DATA_VERSION = '${now}'`).replace(/PREVIOUS_VERSION = '[^']*'/, `PREVIOUS_VERSION = '${live}'`));
console.log(`data version ${now}, falls back to ${live}`);

// The site is built from the saved copy, so it must hold the correction too
execSync('node scripts/saved-copy.mjs', { stdio: 'inherit' });
