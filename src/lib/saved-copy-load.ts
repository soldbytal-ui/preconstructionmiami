import { readFileSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import type { Tables } from './saved-copy';

let tables: Tables | null = null;
/** Read once per server, only when needed. The file is added to every server function in next.config.js. */
export function savedTables(): Tables {
  if (!tables) tables = JSON.parse(gunzipSync(readFileSync(join(process.cwd(), 'data', 'saved-copy.json.gz'))).toString()).tables as Tables;
  return tables;
}
