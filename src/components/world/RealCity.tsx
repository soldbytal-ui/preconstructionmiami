'use client';

/** Controls and cards around the Realistic view (realCity.ts). Nothing is requested from Google until the view is opened. */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { loadBuildings, shortPrice, type MapProject } from '@/components/map/mapShared';
import { STATUS_LABELS, completionInfo } from '@/lib/utils';
import type { RealCity as Engine } from './realCity';

const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;

export default function RealCity() {
  const box = useRef<HTMLDivElement>(null), engine = useRef<Engine | null>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [list, setList] = useState<MapProject[]>([]);
  const [picked, setPicked] = useState<MapProject | null>(null);
  const [credits, setCredits] = useState('');

  // The button on the 3D map links here with #open; anyone arriving another way is asked first
  useEffect(() => { if (window.location.hash === '#open') setOpen(true); }, []);

  useEffect(() => {
    if (!open || !box.current) return;
    let gone = false;
    const el = box.current, mobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 700;
    Promise.all([
      import('./realCity'), import('./arch/placeProfiles'), loadBuildings(),
      fetch('/tower-models.json').then((r) => r.json()),
      fetch('/api/tower-detail').then((r) => r.json()).catch(() => ({})),
    ]).then(([mod, place, data, models, filed]) => {
      if (gone) return;
      if (!data) throw new Error('tower list did not load');
      const near = (p: { latitude: number; longitude: number }) => Math.hypot((p.longitude - mod.CENTRE.lng) * 100200, (p.latitude - mod.CENTRE.lat) * 110900) < mod.REACH_M;
      const profiles = place.placeProfiles(models.projects, data, {}, filed || {}).filter(near);
      const bySlug = new Map(Object.values(data.projects).map((p) => [p.slug, p]));
      const sites = profiles.map((profile) => {
        const p = bySlug.get(profile.slug)!;
        return { profile, name: p.name, replace: p.status !== 'COMPLETED', rings: data.features.filter((f: any) => f.properties?.id === p.id).flatMap((f: any) => place.outerRings(f.geometry)) };
      });
      const shown = sites.filter((s) => s.replace).map((s) => bySlug.get(s.profile.slug)!).sort((a, b) => a.name.localeCompare(b.name));
      setList(shown);
      const want = new URLSearchParams(window.location.search).get('project');
      engine.current = mod.createRealCity(el, {
        apiKey: KEY!, sites, mobile,
        onPick: (slug) => setPicked(slug ? bySlug.get(slug) || null : null),
        onCredits: setCredits, onFail: () => setState('failed'),
        onReady: () => { setState('ready'); const p = shown.find((x) => x.slug === want); if (p) setTimeout(() => { setPicked(p); engine.current?.select(p.slug); }, 900); },
      });
    }).catch((e) => { console.warn('realistic view', e); if (!gone) setState('failed'); });
    return () => { gone = true; engine.current?.dispose(); engine.current = null; };
  }, [open]);

  const go = (p: MapProject | null) => { setPicked(p); if (p) engine.current?.select(p.slug); else engine.current?.home(); };
  const done = picked && completionInfo(picked.estCompletion, picked.status);
  return (
    <>
      <div ref={box} className="absolute inset-0" />
      {!open && (
        <div className="absolute inset-0 flex items-center justify-center p-5">
          <div className="max-w-[420px] rounded-2xl bg-white p-6 text-center shadow-lg">
            <h1 className="text-xl font-semibold text-[#081B30]">Brickell, photographed in 3D</h1>
            <p className="mt-2 text-sm leading-relaxed text-[#506176]">See planned towers standing in the real city. It uses more data than the standard map, so Wi-Fi is best on a phone.</p>
            <button type="button" onClick={() => setOpen(true)} className="mt-4 w-full rounded-xl bg-[#00665C] py-3 text-sm font-semibold text-white">Open the view</button>
          </div>
        </div>
      )}
      {open && (
        <div className="absolute left-3 right-3 top-3 flex gap-2 rounded-2xl bg-white/95 p-2 shadow-lg sm:right-auto sm:w-[340px]">
          <Link href={picked ? `/miami-3d?project=${picked.slug}` : '/miami-3d'} className="shrink-0 rounded-lg bg-[#e6ecee] px-3 py-2 text-sm font-medium text-[#081B30]">Map</Link>
          <select aria-label="Go to a tower" value={picked && list.includes(picked) ? picked.slug : ''} onChange={(e) => go(list.find((p) => p.slug === e.target.value) || null)} className="min-w-0 flex-1 rounded-lg border border-black/10 bg-white px-2.5 py-2 text-sm text-[#081B30]">
            <option value="">All of Brickell and Downtown</option>
            {list.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
        </div>
      )}
      {open && state === 'loading' && <p role="status" className="absolute left-1/2 top-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm text-[#081B30] shadow">Loading the city…</p>}
      {open && state === 'failed' && (
        <div role="alert" className="absolute inset-0 flex items-center justify-center p-5"><div className="max-w-[380px] rounded-2xl bg-white p-6 text-center shadow-lg">
          <p className="text-sm leading-relaxed text-[#081B30]">The realistic view isn’t available right now. The standard 3D map has every tower.</p>
          <Link href="/miami-3d" className="mt-4 block rounded-xl bg-[#00665C] py-3 text-sm font-semibold text-white">Open the 3D map</Link>
        </div></div>
      )}
      {picked && state === 'ready' && (
        <div className="absolute bottom-[84px] left-3 right-3 rounded-2xl bg-white p-4 shadow-lg sm:left-auto sm:w-[320px]">
          <button type="button" onClick={() => setPicked(null)} aria-label="Close" className="absolute right-2 top-2 h-8 w-8 rounded-full text-[#506176] hover:bg-[#e6ecee]">×</button>
          <p className="pr-8 text-base font-semibold text-[#081B30]">{picked.name}</p>
          <p className="mt-0.5 text-sm text-[#506176]">{[STATUS_LABELS[picked.status], picked.floors && `${picked.floors} floors`, done?.short].filter(Boolean).join(', ')}</p>
          {picked.priceMin ? <p className="mt-1 text-sm text-[#081B30]">From {shortPrice(picked.priceMin)}</p> : null}
          <Link href={`/properties/${picked.slug}`} className="mt-3 block rounded-xl bg-[#00665C] py-2.5 text-center text-sm font-semibold text-white">See full details</Link>
        </div>
      )}
      {/* Google requires its name and the data credits on screen, readable and kept apart from anyone else's */}
      {open && state === 'ready' && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent pb-2 pl-3 pr-[92px] pt-6 text-white">
          <p className="mb-1.5 max-w-[640px] text-[11px] leading-snug">Planned towers are our own illustrations added to the photographs. They are not accurate and should not be relied on.</p>
          <div className="flex items-end justify-between gap-4"><span translate="no" className="shrink-0 text-base font-medium leading-none" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>Google Maps</span><span className="text-right text-[10px] leading-tight">{credits}</span></div>
        </div>
      )}
    </>
  );
}
