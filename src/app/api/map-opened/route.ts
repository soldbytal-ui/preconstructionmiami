import { NextResponse } from 'next/server';
import { hasServiceRole, supabaseAdmin } from '@/lib/supabase';
import { rateLimit, clientIp } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';
const PAGES = ['home', 'miami-3d', 'preconstruction-3d', 'listing', 'area', 'building', 'embed', 'other'];

/** Adds one to today's count of 3D city openings for a kind of page. Nothing about the visitor is stored. */
export async function POST(req: Request) {
  const page = (await req.text()).slice(0, 20), site = req.headers.get('sec-fetch-site');
  if (hasServiceRole && PAGES.includes(page) && (!site || site === 'same-origin') && rateLimit(`map:${clientIp(req)}`, 20, 3600_000)) {
    const { error } = await supabaseAdmin.rpc('count_map_opening', { p: page });
    if (error) console.error('map count:', error.message);
  }
  return new NextResponse(null, { status: 204 });
}
