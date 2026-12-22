'use client';

import { useEffect, useRef, useState } from 'react';

// A finished building's picture from Google: the street in front of it (Street View Static), and, when asked for, photos people
// have posted of it (Places). Everything is loaded live with Google's credit and nothing is kept, as Google requires.
// Costs: a Street View picture and each posted photo count toward monthly free amounts (docs/BUILDING-PHOTOS.md), so the
// pictures load only when seen, never for crawlers, and posted photos only on a click.
const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
const CRAWLER = /bot|crawl|spider|slurp|lighthouse|pagespeed|externalhit|gpt|claude|perplexity/i;
const HOW_MANY = 4;

type Photo = { name: string; widthPx: number; heightPx: number; googleMapsUri?: string; authorAttributions?: { displayName?: string; uri?: string }[] };
type Props = { name: string; address?: string | null; lat: number; lng: number; floors?: number | null; street?: boolean; page?: boolean };

async function findPhotos({ name, address, lat, lng }: Props): Promise<Photo[]> {
  const base = 'https://places.googleapis.com/v1/places', head = (mask: string) => ({ 'Content-Type': 'application/json', 'X-Goog-Api-Key': KEY!, 'X-Goog-FieldMask': mask });
  const box = (d: number) => ({ rectangle: { low: { latitude: lat - d, longitude: lng - d }, high: { latitude: lat + d, longitude: lng + d } } });
  // Only a place on this building's own lot will do: the search is held to about 130 metres around it
  const a = await fetch(base + ':searchText', { method: 'POST', headers: head('places.id'), body: JSON.stringify({ textQuery: [name, address].filter(Boolean).join(', '), pageSize: 1, locationRestriction: box(0.0012) }) });
  if (!a.ok) throw new Error(String(a.status));
  const id = (await a.json()).places?.[0]?.id; if (!id) return [];
  const b = await fetch(`${base}/${id}`, { headers: head('photos') }); if (!b.ok) throw new Error(String(b.status));
  return ((await b.json()).photos || []).slice(0, HOW_MANY);
}

export default function BuildingPhotos(props: Props) {
  const { name, lat, lng, floors, street = true, page = false } = props;
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false), [works, setWorks] = useState<boolean | null>(null);
  const [photos, setPhotos] = useState<Photo[] | 'busy' | 'none' | null>(null);

  useEffect(() => {
    if (!KEY || CRAWLER.test(navigator.userAgent) || !box.current) return;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '120px' });
    io.observe(box.current); return () => io.disconnect();
  }, []);

  const size = page ? '640x400' : '600x320', tall = (floors || 0) > 12;
  // Without a heading, Google turns the camera from the nearest street picture toward the building
  const src = `https://maps.googleapis.com/maps/api/streetview?size=${size}&location=${lat},${lng}&source=outdoor&radius=90&fov=${tall ? 100 : 85}&pitch=${tall ? 28 : 10}&return_error_code=true&key=${KEY}`;
  const more = () => { setPhotos('busy'); findPhotos(props).then((p) => setPhotos(p.length ? p : 'none'), () => setPhotos('none')); };

  return (
    <div ref={box} className={works ? (page ? 'mb-8' : 'mt-2') : ''} style={{ minHeight: 1 }}>
      {near && street && works !== false && (
        <figure className={works ? 'm-0' : 'h-0 overflow-hidden'} style={{ margin: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`The street in front of ${name}`} width={page ? 640 : 600} height={page ? 400 : 320} onLoad={() => setWorks(true)} onError={() => setWorks(false)} className="block h-auto w-full rounded-xl" />
          <figcaption className="mt-1 text-[11px] text-[#506176]">Google Street View. The view may be from an earlier year.</figcaption>
        </figure>
      )}
      {works && photos === null && <button type="button" onClick={more} className="mt-2 w-full rounded-xl bg-[#e6ecee] py-2.5 text-sm font-semibold text-[#081B30]">See photos of the building</button>}
      {photos === 'busy' && <p role="status" className="mt-2 text-sm text-[#506176]">Finding photos…</p>}
      {photos === 'none' && <p role="status" className="mt-2 text-sm text-[#506176]">No photos posted for this building yet.</p>}
      {Array.isArray(photos) && (
        <div className="mt-2">
          <ul className="grid grid-cols-2 gap-2" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {photos.map((p, i) => {
              const by = p.authorAttributions?.[0], w = page ? 640 : 400;
              return (
                <li key={p.name} style={{ margin: 0 }}>
                  <a href={p.googleMapsUri || by?.uri || 'https://maps.google.com'} target="_blank" rel="noopener noreferrer nofollow" className="block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://places.googleapis.com/v1/${p.name}/media?maxWidthPx=${w}&key=${KEY}`} alt={`${name}, photo ${i + 1} posted on Google Maps`} className="aspect-[4/3] w-full rounded-lg object-cover" />
                  </a>
                  {by?.displayName && <span className="mt-0.5 block truncate text-[11px] text-[#506176]">{by.uri ? <a href={by.uri} target="_blank" rel="noopener noreferrer nofollow">{by.displayName}</a> : by.displayName}</span>}
                </li>
              );
            })}
          </ul>
          <p className="mt-1.5 text-[11px] leading-snug text-[#506176]">Photos posted by visitors on <span translate="no" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>Google Maps</span>. We have not checked them.</p>
        </div>
      )}
    </div>
  );
}
