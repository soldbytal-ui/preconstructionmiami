'use client';

/** Controls and cards around the Realistic view (realCity.ts). Nothing is requested from Google until the view is opened. */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { loadBuildings, shortPrice, type MapProject } from '@/components/map/mapShared';
import { STATUS_LABELS, completionInfo, thumbUrl } from '@/lib/utils';
import type { RealCity as Engine } from './realCity';
import RealSignup from './RealSignup';

const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
const NO_DATE = 9999;
const AREAS = ['Brickell & Downtown', 'Edgewater & Wynwood', 'South Beach', 'Mid & North Beach'];   // same order as REAL_AREAS
/** The date on a tower's tag. An estimate that has already passed is never shown as if it still stood. */
const tagFor = (p: MapProject) => { const y = Number((p.estCompletion || '').match(/20\d\d/)?.[0]) || NO_DATE, late = y < new Date().getFullYear(); return { year: late ? NO_DATE : y, tag: y === NO_DATE || late ? (p.status === 'UNDER_CONSTRUCTION' ? 'Being built now' : 'Coming soon') : `Coming ${y}` }; };

const TAG_CSS = `
.pcm-tag{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;justify-content:center;height:40px;max-width:190px;padding:0 12px;border-radius:12px;background:rgba(8,27,48,.9);color:#fff;border:1px solid rgba(100,244,208,.7);box-shadow:0 0 16px rgba(100,244,208,.45);cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s,background .2s;white-space:nowrap;line-height:1.2}
.pcm-tag b{font-size:12.5px;font-weight:600;max-width:166px;overflow:hidden;text-overflow:ellipsis}.pcm-tag span{font-size:11px;font-weight:500;color:#64F4D0}
.pcm-tag.on{opacity:1;visibility:visible;pointer-events:auto}.pcm-tag:hover,.pcm-tag.sel{background:#64F4D0;color:#081B30}.pcm-tag:hover span,.pcm-tag.sel span{color:#00453e}`;

export default function RealCity() {
  const box = useRef<HTMLDivElement>(null), engine = useRef<Engine | null>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [list, setList] = useState<MapProject[]>([]);
  const [picked, setPicked] = useState<MapProject | null>(null);
  const [credits, setCredits] = useState('');
  const [area, setArea] = useState(0);
  const [year, setYear] = useState(NO_DATE);
  const [years, setYears] = useState<number[]>([]);
  const [areaOfSlug, setAreaOfSlug] = useState<Record<string, number>>({});

  // The button on the 3D map links here with #open; anyone arriving another way is asked first
  useEffect(() => { if (window.location.hash.startsWith('#open')) setOpen(true); }, []);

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
      const profiles = place.placeProfiles(models.projects, data, {}, filed || {}).filter((p: any) => mod.areaOf(p) >= 0);
      const bySlug = new Map(Object.values(data.projects).map((p) => [p.slug, p]));
      const sites = profiles.map((profile) => {
        const p = bySlug.get(profile.slug)!;
        return { profile, name: p.name, ...tagFor(p), replace: p.status !== 'COMPLETED', rings: data.features.filter((f: any) => f.properties?.id === p.id).flatMap((f: any) => place.outerRings(f.geometry)) };
      });
      const shown = sites.filter((s) => s.replace).map((s) => bySlug.get(s.profile.slug)!).sort((a, b) => a.name.localeCompare(b.name));
      setList(shown); setYears([...new Set(shown.map((p) => tagFor(p).year))].filter((y) => y !== NO_DATE).sort());
      setAreaOfSlug(Object.fromEntries(shown.map((p) => [p.slug, mod.areaOf(p)])));
      const query = new URLSearchParams(window.location.search), want = shown.find((x) => x.slug === query.get('project'));
      const start = want ? mod.areaOf(want) : 0; setArea(start);
      engine.current = mod.createRealCity(el, {
        apiKey: KEY!, sites, mobile, start,
        onPick: (slug) => { const p = slug ? bySlug.get(slug) || null : null; setPicked(p); if (p) setArea(mod.areaOf(p)); },
        onCredits: setCredits, onFail: () => setState('failed'),
        onReady: () => { setState('ready'); engine.current?.year(NO_DATE); if (want) setTimeout(() => { setPicked(want); engine.current?.select(want.slug); }, 900); },
      });
    }).catch((e) => { console.warn('realistic view', e); if (!gone) setState('failed'); });
    return () => { gone = true; engine.current?.dispose(); engine.current = null; };
  }, [open]);

  const visit = (i: number) => { setArea(i); setPicked(null); engine.current?.area(i); };
  const until = (y: number) => { setYear(y); engine.current?.year(y); if (picked && tagFor(picked).year > y) close(); };
  const close = () => { setPicked(null); engine.current?.select(null); };
  const go = (p: MapProject | null) => { if (!p) return close(); if (tagFor(p).year > year) until(NO_DATE); setPicked(p); setArea(areaOfSlug[p.slug] ?? area); engine.current?.select(p.slug); };
  const done = picked && completionInfo(picked.estCompletion, picked.status);
  return (
    <>
      <style>{TAG_CSS}</style>
      <div ref={box} className="absolute inset-0" />
      {!open && (
        <div className="absolute inset-0 flex items-center justify-center p-5">
          <div className="max-w-[420px] rounded-2xl bg-white p-6 text-center shadow-lg">
            <h1 className="text-xl font-semibold text-[#081B30]">Tomorrow’s Miami, in the real city</h1>
            <p className="mt-2 text-sm leading-relaxed text-[#506176]">See every planned tower rise where it will stand, from Brickell to the Beach. It uses more data than the standard map, so Wi-Fi is best on a phone.</p>
            <button type="button" onClick={() => setOpen(true)} className="mt-4 w-full rounded-xl bg-[#00665C] py-3 text-sm font-semibold text-white">Open the view</button>
          </div>
        </div>
      )}
      {open && (
        <div className="absolute left-3 right-3 top-3 z-10 space-y-2 sm:right-auto sm:w-[440px]">
          <div className="flex gap-2 rounded-2xl bg-white/95 p-2 shadow-lg">
            <Link href={picked ? `/miami-3d?project=${picked.slug}` : '/miami-3d'} className="shrink-0 rounded-lg bg-[#e6ecee] px-3 py-2 text-sm font-medium text-[#081B30]">Map</Link>
            <select aria-label="District" value={area} onChange={(e) => visit(Number(e.target.value))} className="min-w-0 flex-1 rounded-lg border border-black/10 bg-white px-1.5 py-2 text-[13px] text-[#081B30] sm:text-sm">
              {AREAS.map((a, i) => <option key={a} value={i}>{a}</option>)}
            </select>
            <select aria-label="Go to a tower" value={picked ? picked.slug : ''} onChange={(e) => go(list.find((p) => p.slug === e.target.value) || null)} className="min-w-0 flex-1 rounded-lg border border-black/10 bg-white px-1.5 py-2 text-[13px] text-[#081B30] sm:text-sm">
              <option value="">Find a tower</option>
              {AREAS.map((a, i) => <optgroup key={a} label={a}>{list.filter((p) => areaOfSlug[p.slug] === i).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</optgroup>)}
            </select>
          </div>
          {state === 'ready' && years.length > 1 && (
            <div role="group" aria-label="Show towers expected by" className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-[#081B30]/90 p-1 text-[13px] font-medium shadow-lg">
              {[NO_DATE, ...years].map((y) => <button key={y} type="button" aria-pressed={year === y} onClick={() => until(y)} className={`shrink-0 rounded-full px-3 py-1.5 ${year === y ? 'bg-[#64F4D0] text-[#081B30]' : 'text-white hover:bg-white/15'}`}>{y === NO_DATE ? 'All towers' : `By ${y}`}</button>)}
            </div>
          )}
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
        <div className="absolute bottom-[84px] left-3 right-3 z-20 max-h-[calc(100%-190px)] overflow-y-auto rounded-2xl bg-white p-4 shadow-xl sm:left-auto sm:max-h-[calc(100%-110px)] sm:w-[330px]">
          <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 h-9 w-9 rounded-full bg-white/90 text-lg text-[#081B30] hover:bg-[#e6ecee]">×</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {picked.mainImageUrl && <img src={thumbUrl(picked.mainImageUrl)!} alt={`${picked.name} rendering`} loading="lazy" className="mb-3 hidden h-36 w-full rounded-xl object-cover sm:block" />}
          <p className="pr-9 text-lg font-semibold leading-tight text-[#081B30]">{picked.name}</p>
          <p className="mt-1 text-sm text-[#506176]">{[STATUS_LABELS[picked.status], picked.floors && `${picked.floors} floors`, done?.short].filter(Boolean).join(', ')}</p>
          {picked.priceMin ? <p className="mt-0.5 text-sm font-medium text-[#081B30]">From {shortPrice(picked.priceMin)}</p> : null}
          <RealSignup key={picked.id} projectId={picked.id} name={picked.name} />
          <Link href={`/properties/${picked.slug}`} className="mt-3 block text-center text-sm font-medium text-[#00665C] underline underline-offset-2">See full details</Link>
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
