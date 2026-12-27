import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { withYear } from '@/lib/building-years';
import { allRows } from '@/lib/buildings';

// Finished condo buildings with a profile, as points for the 3D maps. Several thousand rows, so read in pages and
// sent without empty fields.
export const revalidate = 21600;

export async function GET() {
  const rows = await allRows<any>((from, to) =>
    supabase.from('buildings').select('name, slug, address, floors, yearBuilt, heightM, totalUnits, latitude, longitude, mainImageUrl, images, developer:developers(name)')
      .not('latitude', 'is', null).order('id').range(from, to));
  return NextResponse.json({
    type: 'FeatureCollection',
    features: rows.map(withYear).map((b: any) => {
      const p: Record<string, unknown> = { name: b.name, slug: b.slug };
      if (b.address) p.address = b.address;
      if (b.floors) p.floors = b.floors;
      if (b.yearBuilt) p.yearBuilt = b.yearBuilt;
      if (b.heightM) p.heightM = b.heightM;
      if (b.totalUnits) p.units = b.totalUnits;
      if (b.developer?.name) p.developer = b.developer.name;
      // Photo only when it is freely licensed and credited (Wikimedia Commons and similar); the card shows the credit
      const c = b.images?.credit;
      if (b.mainImageUrl && c?.license) { p.img = b.mainImageUrl; p.credit = [c.author, c.license].filter(Boolean).join(', '); if (c.source) p.creditUrl = c.source; }
      return { type: 'Feature', geometry: { type: 'Point', coordinates: [b.longitude, b.latitude] }, properties: p };
    }),
  });
}
