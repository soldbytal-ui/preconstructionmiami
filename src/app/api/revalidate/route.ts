export const dynamic = 'force-dynamic';

/**
 * Refresh cached pages straight after a data change, so the long page cache (30 minutes) never delays an edit.
 *
 * Who may call it: a signed-in admin, or the listing pipeline. The pipeline sends the same `x-ingest-token` it uses for the
 * database's ingest function; this route does not know that token, so it asks the ingest function whether it is valid.
 * Nothing here can change data. The worst a caller could do is make pages rebuild, and that is rate-limited.
 */
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/auth';
import { rateLimit, clientIp } from '@/lib/rate-limit';

const INGEST = (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fnyrtptmcazhmoztmuay.supabase.co') + '/functions/v1/listing-ingest';

async function tokenIsValid(token: string): Promise<boolean> {
  try {
    // An action the function does not have: a wrong token is refused first (403), a right one reaches "unknown action" (400)
    const r = await fetch(`${INGEST}?action=verify-token`, {
      method: 'POST', headers: { 'x-ingest-token': token, 'content-type': 'application/json' }, body: '{}', cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (r.status !== 400) return false;
    const j = await r.json().catch(() => null);
    return j?.error === 'unknown action';
  } catch { return false; }
}

export async function POST(request: Request) {
  if (!rateLimit(`revalidate:${clientIp(request)}`, 12, 10 * 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }
  const session = await getSession();
  const token = request.headers.get('x-ingest-token') || '';
  if (!(session?.role === 'admin') && !(token && (await tokenIsValid(token)))) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  const body = await request.json().catch(() => ({}));
  const paths: string[] = Array.isArray(body?.paths) ? body.paths.filter((p: unknown) => typeof p === 'string' && p.startsWith('/') && p.length < 200).slice(0, 40) : [];
  if (paths.length) {
    for (const p of paths) revalidatePath(p);
    return NextResponse.json({ ok: true, refreshed: paths });
  }
  revalidatePath('/', 'layout');   // everything
  return NextResponse.json({ ok: true, refreshed: 'all' });
}
