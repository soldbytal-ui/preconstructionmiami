/**
 * How the site reads its database. Next.js keeps each answer for 6 hours, filed under the request and its data version.
 * A new version therefore starts with nothing saved, so when the database does not answer in time (it is a small instance
 * that has frozen for hours), the same question is asked under the previous version: that answer is still saved, and is
 * returned without needing the database. Older facts are better than a page that hangs.
 *
 * `saved` answers from the copy of the data that ships with the site (saved-copy.ts). It comes first when `savedFirst` is
 * set, otherwise straight after a failure. For a minute after a failure the database is not asked at all, so no page waits.
 */
export type DataFetchOptions = { version: string; previous: string; timeoutMs?: number; fallbackMs?: number; base?: typeof fetch; saved?: () => Promise<Response | null>; savedFirst?: boolean };

const REST_MS = 60000;
let downUntil = 0;
/** For tests */ export const forgetOutage = () => { downUntil = 0; };

export async function dataFetch(input: RequestInfo | URL, init: RequestInit | undefined, o: DataFetchOptions): Promise<Response> {
  const ask = (version: string, ms: number) => {
    const headers = new Headers(init?.headers);
    headers.set('x-data-version', version);
    return (o.base || fetch)(input, { ...init, headers, signal: AbortSignal.timeout(ms), next: { revalidate: 21600 } } as RequestInit);
  };
  const method = (init?.method || 'GET').toUpperCase();
  const reading = method === 'GET' || method === 'HEAD';
  const fromSaved = async () => { try { return reading && o.saved ? await o.saved() : null; } catch (e) { console.error('Saved copy failed:', e); return null; } };
  if (o.savedFirst || Date.now() < downUntil) { const s = await fromSaved(); if (s) return s; }
  let answer: Response | undefined, failure: unknown;
  try { answer = await ask(o.version, o.timeoutMs ?? (o.saved ? 7000 : 12000)); } catch (e) { failure = e; }
  if (answer && answer.status < 500) return answer;
  if (reading) { downUntil = Date.now() + REST_MS; const s = await fromSaved(); if (s) return s; }
  if (reading && o.previous && o.previous !== o.version) {
    try { const saved = await ask(o.previous, o.fallbackMs ?? 5000); if (saved.ok) return saved; } catch { /* nothing saved either */ }
  }
  if (answer) return answer;
  throw failure;
}

/** True when an error means "the database could not answer", not "the answer is no" (missing row, missing table, no permission). */
export function isOutage(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return !error.code || /^(PGRST00|57|53|08|XX)/.test(error.code);
}
