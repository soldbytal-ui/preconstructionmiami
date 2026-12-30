import { createClient } from '@supabase/supabase-js';
import { dataFetch } from './dataFetch';
import { honest } from './sourced';
import { withoutMerged } from './merged';

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fnyrtptmcazhmoztmuay.supabase.co';

// The anon key is public by design (it ships in the browser bundle). What it is
// allowed to do is controlled by row-level security in the database.
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZueXJ0cHRtY2F6aG1venRtdWF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3NjE3MDEsImV4cCI6MjA5MDMzNzcwMX0.g-xX5_3KjesxPDcs390w2c7J35PKN0niRzaTFRcHRiI';

// Part of the cache key on the server, so a correction made directly in the database reaches every page with the next
// deployment instead of over 6 hours. Change it only with `node scripts/bump-data-version.mjs`, which also records the version
// now live: that one's saved answers are the safety net while the database is down. Use it sparingly: each change makes the
// build re-read everything once.
const DATA_VERSION = '2026-12-30T00:55';
const PREVIOUS_VERSION = '2026-12-29T21:44';

// The redesign shows a price only when lib/sourced.ts has its source, so stored ones are swapped here, once, for every page.
const walk = (v: any): any => (Array.isArray(v) ? v.map(walk) : v && typeof v === 'object' ? (() => { const o: any = {}; for (const k in v) o[k] = walk(v[k]); return 'priceMin' in o ? honest(o) : o; })() : v);
async function sourcedOnly(res: Response): Promise<Response> {
  if (!res.ok || res.status === 204) return res;
  const text = await res.text(), headers = new Headers(res.headers);
  headers.delete('content-encoding'); headers.delete('content-length');
  return new Response(text.includes('"priceMin"') ? JSON.stringify(walk(JSON.parse(text))) : text, { status: res.status, statusText: res.statusText, headers });
}

/**
 * The copy of the public tables that ships with the site. It answers first while the site is being built (a build asks about
 * 2,400 questions, which has frozen this small database four times) and for finished buildings, whose data changes only
 * together with a new build. Everything else asks the database first and uses the copy when it does not answer.
 */
const savedFirst = (url: string) => process.env.NEXT_PHASE === 'phase-production-build' || url.includes('/rest/v1/buildings?');
async function savedAnswer(url: string, init?: RequestInit): Promise<Response | null> {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const [{ answer }, { savedTables }] = await Promise.all([import('./saved-copy'), import('./saved-copy-load')]);
    return answer(url, init, savedTables());
  }
  return null;
}

/** Public, read-only client for listings, neighborhoods, developers and blog. */
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  global: {
    // Next.js keeps fetched data in a cache that survives deployments. Without an
    // explicit lifetime, pages that read listings can serve old data forever.
    // 6 hours. The database is a free-tier instance that has frozen at the same hour on 30 Nov and 1 Dec 2026, after
    // busy mornings of ~700 pages re-reading it. Edits made through the admin tower editor or the listing pipeline
    // refresh their pages at once (POST /api/revalidate); only edits made directly in the Supabase dashboard wait.
    fetch: async (asked: RequestInfo | URL, init?: RequestInit) => {
      const input = asked instanceof Request ? asked : withoutMerged(String(asked));
      if (typeof window !== 'undefined') return init?.method && init.method !== 'GET' ? fetch(input, init) : sourcedOnly(await fetch(input, init));
      const res = await dataFetch(input, init, { version: DATA_VERSION, previous: PREVIOUS_VERSION, saved: () => savedAnswer(String(input instanceof Request ? input.url : input), init), savedFirst: savedFirst(String(input instanceof Request ? input.url : input)) });
      return init?.method && init.method !== 'GET' ? res : sourcedOnly(res);
    },
  },
});

/**
 * Server-only client for leads, agents and CRM activity.
 * Uses SUPABASE_SERVICE_ROLE_KEY when it is set (required once row-level
 * security is switched on for those tables). Never import this in a client
 * component.
 */
export const hasServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

export const supabaseAdmin = createClient(
  SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY,
  {
    auth: { persistSession: false, autoRefreshToken: false },
    // Leads and CRM data are never cached.
    global: { fetch: (input: RequestInfo | URL, init?: RequestInit) => fetch(input, { ...init, cache: 'no-store' }) },
  }
);

/**
 * A missing row is a real 404. Any other failure (database paused, network) must throw instead,
 * so the last good cached page keeps being served rather than a "not found" page replacing it.
 */
export function throwIfOutage(error: { code?: string; message?: string } | null | undefined) {
  if (error && error.code !== 'PGRST116') throw new Error(`Database unavailable: ${error.message || error.code}`);
}
