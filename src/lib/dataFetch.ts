/**
 * How the site reads its database. Next.js keeps each answer for 6 hours, filed under the request and its data version.
 * A new version therefore starts with nothing saved, so when the database does not answer in time (it is a small instance
 * that has frozen for hours), the same question is asked under the previous version: that answer is still saved, and is
 * returned without needing the database. Older facts are better than a page that hangs.
 */
export type DataFetchOptions = { version: string; previous: string; timeoutMs?: number; fallbackMs?: number; base?: typeof fetch };

export async function dataFetch(input: RequestInfo | URL, init: RequestInit | undefined, o: DataFetchOptions): Promise<Response> {
  const ask = (version: string, ms: number) => {
    const headers = new Headers(init?.headers);
    headers.set('x-data-version', version);
    return (o.base || fetch)(input, { ...init, headers, signal: AbortSignal.timeout(ms), next: { revalidate: 21600 } } as RequestInit);
  };
  const method = (init?.method || 'GET').toUpperCase();
  let answer: Response | undefined, failure: unknown;
  try { answer = await ask(o.version, o.timeoutMs ?? 12000); } catch (e) { failure = e; }
  if (answer && answer.status < 500) return answer;
  if ((method === 'GET' || method === 'HEAD') && o.previous && o.previous !== o.version) {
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
