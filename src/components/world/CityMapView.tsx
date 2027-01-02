'use client';

/** Search, filters and cards around the city map (realCity.ts). Started by CityMap.tsx. */
import { saySun, sunOnSide, tallAround } from '@/lib/sun';
import { useEffect, useMemo, useRef, useState } from 'react';
import { onHold } from '@/lib/on-hold';
import Link from 'next/link';
import { LEGEND, loadBuildings, loadOnce, shortPrice, type MapProject } from '@/components/map/mapShared';
import { STATUS_LABELS, completionInfo, thumbUrl } from '@/lib/utils';
import { search } from '@/lib/place-search';
import type { RealCity, RealPin, RealSite, Stage } from './realCity';
import { CITY_AREAS, nearestArea, viewNear } from './cityAreas';
import type { CityMapProps } from './CityMap';
import BuildingPhotos from './BuildingPhotos';
import RealSignup from './RealSignup';

const NO_DATE = 9999;
const STAGES: [Stage, string][] = [['all', 'All'], ['planned', 'Planned'], ['building', 'Being built'], ['done', 'Completed']];
const stageOf = (p: MapProject): Stage => (p.status === 'COMPLETED' ? 'done' : onHold(p) ? 'all' : p.status === 'UNDER_CONSTRUCTION' || p.status === 'NEAR_COMPLETION' ? 'building' : 'planned');
/** Stage colours, the same as on our other maps. */
const HUE: Record<string, string> = { PRE_CONSTRUCTION: LEGEND[0].color, UNDER_CONSTRUCTION: LEGEND[1].color, NEAR_COMPLETION: LEGEND[2].color };
/** The date on a tower's tag. An estimate that has already passed is never shown as if it still stood. */
const tagFor = (p: MapProject) => { const y = Number((p.estCompletion || '').match(/20\d\d/)?.[0]) || NO_DATE, late = y < new Date().getFullYear(); return { year: late ? NO_DATE : y, tag: onHold(p) ? 'On hold' : y === NO_DATE || late ? (stageOf(p) === 'building' ? 'Being built now' : 'Coming soon') : `Coming ${y}` }; };
const compass = (b: number) => ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round((((b % 360) + 360) % 360) / 45) % 8];

const CSS = `
.pcm-tag{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;justify-content:center;height:40px;max-width:190px;padding:0 12px;border-radius:12px;background:rgba(8,27,48,.9);color:#fff;border:1px solid rgba(100,244,208,.7);box-shadow:0 0 16px rgba(100,244,208,.45);cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s,background .2s;white-space:nowrap;line-height:1.2}
.pcm-tag b{font-size:12.5px;font-weight:600;max-width:166px;overflow:hidden;text-overflow:ellipsis}.pcm-tag span{font-size:11px;font-weight:500;color:#64F4D0}
.pcm-tag.on{opacity:1;visibility:visible;pointer-events:auto}.pcm-tag:hover,.pcm-tag.sel{background:#64F4D0;color:#081B30}.pcm-tag:hover span,.pcm-tag.sel span{color:#00453e}
.pcm-tag.pin{height:34px;padding:0 10px;border-radius:9px;background:rgba(255,255,255,.94);color:#081B30;border-color:rgba(8,27,48,.18);box-shadow:0 2px 8px rgba(8,27,48,.2)}.pcm-tag.pin b{font-size:11.5px}.pcm-tag.pin span{font-size:10.5px;color:#506176}
.pcm-tag.dot{height:16px;width:16px;min-width:0!important;min-height:0!important;padding:0;border-radius:50%;background:#fff;border:4px solid #081B30;box-shadow:0 1px 5px rgba(8,27,48,.5)}.pcm-tag.dot b,.pcm-tag.dot span{display:none}.pcm-tag.dot:hover{background:#64F4D0;height:28px;width:auto;padding:0 10px;border-width:1px;border-radius:9px;z-index:5}.pcm-tag.dot:hover b{display:block}
.pcm-tag.other{height:36px;border-color:rgba(255,255,255,.45);box-shadow:0 2px 8px rgba(8,27,48,.3)}.pcm-tag.other b{font-size:11.5px}.pcm-tag.other span{font-size:10.5px;color:#cfdde4}
.pcm-tag.other:hover span,.pcm-tag.other.sel span{color:#00453e}
.solo .pcm-tag:not(.pin){border:2px solid var(--stage,#64F4D0);box-shadow:0 0 14px var(--stage,#64F4D0)}.solo .pcm-tag:not(.pin):not(:hover):not(.sel) span{color:var(--stage,#64F4D0)}
.quiet .pcm-tag{height:32px;background:#fff;color:#081B30;border:0;box-shadow:0 3px 14px rgba(4,30,42,.28)}.quiet .pcm-tag{max-width:260px}.quiet .pcm-tag b{max-width:236px}.quiet .pcm-tag span{display:none}.quiet .pcm-tag:hover{background:#081B30;color:#fff}
.pcm-tag.rail{height:26px}.pcm-tag.rail span{display:none}.pcm-tag.rail.on{pointer-events:none}
.city-box>canvas:focus-visible{outline:4px solid #64F4D0!important;outline-offset:-4px}.city-keys{display:none}.city-box:has(>canvas:focus-visible)+.city-keys{display:block}.city-box:has(>canvas:focus-visible)~.city-how{display:none}`;

/** The home page's opening view, over Bayside marina towards the Waldorf Astoria: Tal's own view of 26 Dec 2026, a little lower so there is sky behind the headline */
const HOME_VIEW = (small: boolean) => (small ? { lat: 25.7752, lng: -80.1884, from: 74, dist: 900, up: 330 } : { lat: 25.7755, lng: -80.1884, from: 63, dist: 1000, up: 300 });

const CONS_STAGE: Record<string, [Stage, string]> = { proposed: ['planned', 'PRE_CONSTRUCTION'], approved: ['planned', 'PRE_CONSTRUCTION'], construction: ['building', 'UNDER_CONSTRUCTION'], 'topped-out': ['building', 'NEAR_COMPLETION'] };

const HOW = (touch: boolean) => (touch ? 'Double-tap a spot to go there. Slide two fingers to move.' : 'Double-click a spot to go there. Drag to turn, right-drag to slide.');

type Card = { kind: 'project'; p: MapProject } | { kind: 'building'; name: string; href: string; facts: string; img?: string; credit?: string; lat?: number; lng?: number; floors?: number; address?: string } | { kind: 'cons'; name: string; href: string; facts: string; text: string };
type Hit = { key: string; name: string; note: string; score: number; go: () => void };

export default function CityMapView({ tower, focus, embed, onFail, onGround, grounds = [['map', 'Map'], ['satellite', 'Satellite']], solo: startSolo = false, shown = true, backdrop = false, taken, playing = true, onShown, onDrift, onUse }: CityMapProps & { onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null), engine = useRef<RealCity | null>(null), wrap = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false), [busy, setBusy] = useState(true), [credits, setCredits] = useState('');
  const [projects, setProjects] = useState<MapProject[]>([]), [card, setCard] = useState<Card | null>(null);
  const [area, setArea] = useState(0), [stage, setStage] = useState<Stage>('all'), [year, setYear] = useState(NO_DATE);
  const [finished, setFinished] = useState(true), [cons, setCons] = useState(true), [rail, setRail] = useState(false);
  const [solo, setSolo] = useState(startSolo);
  const [q, setQ] = useState(''), [at, setAt] = useState(0), [options, setOptions] = useState(false);
  const [spinning, setSpinning] = useState(false), [floor, setFloor] = useState(20), [inside, setInside] = useState(false), [bearing, setBearing] = useState(90);
  const [touched, setTouched] = useState(!!taken);
  // The home page: a quiet picture first (`backdrop`), the ordinary map once the visitor takes it over
  const quiet = useRef(backdrop), revealed = useRef(false), says = useRef({ onShown, onDrift, onUse }); says.current = { onShown, onDrift, onUse };
  const all = useRef({ heights: {} as Record<string, number>, pins: [] as RealPin[], existing: {} as Record<string, any>, cons: {} as Record<string, any> });
  const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    const el = box.current; if (!el) return;
    let gone = false;
    const mobile = touch || window.innerWidth < 700, want = tower?.slug || new URLSearchParams(window.location.search).get('project');
    const start = tower ? { lat: tower.lat, lng: tower.lng, from: 105, dist: Math.max(420, tower.heightM * 2.6), up: Math.max(150, tower.heightM * 0.95) } : backdrop ? HOME_VIEW(mobile) : focus ? viewNear(focus.lat, focus.lng) : CITY_AREAS[0];
    const data = Promise.all([loadBuildings(), fetch('/tower-models.json').then((r) => r.json()), loadOnce('/api/tower-detail').then((d) => d || {}), import('./arch/placeProfiles')]);
    // The city starts downloading straight away; the towers join it as soon as their data is here
    const boot = (async () => {
      const mod = await import('./realCity');
      let first = start;
      if (want && !tower) { const d = await loadBuildings(), p = d && Object.values(d.projects).find((x) => x.slug === want); if (p?.latitude) first = { lat: p.latitude, lng: p.longitude, from: 105, dist: 600, up: 260 }; }
      if (gone) return;
      engine.current = mod.createRealCity(el, {
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!, mobile, start: first, embed, backdrop, onDrift: (on) => says.current.onDrift?.(on),
        onReady: () => { setReady(true); if (backdrop) setTimeout(() => reveal.current(), 9000); }, onBusy: (b) => { setBusy(b); if (!b) reveal.current(); }, onCredits: setCredits, onFail, onLook: setBearing, onSpin: setSpinning,
        onPick: (slug) => { if (slug?.startsWith('c:')) { const pin = all.current.pins.find((x) => x.id === slug); if (pin) openPin.current(pin); } else if (slug) { if (quiet.current) says.current.onUse?.(); open.current(slug, quiet.current); } else if (!tower) setCard(null); },     // a listing's map always has one tower chosen
        onPin: (p) => { if (!tower) openPin.current(p); },
      });
      const [d, models, filed, place] = await data; if (gone || !d) return;
      const list = Object.values(d.projects).filter((p) => p.latitude && p.longitude), bySlug = new Map(list.map((p) => [p.slug, p])), rings: Record<string, number[][][]> = {};
      for (const f of d.features as any[]) { const id = f.properties?.id; if (id) (rings[id] ||= []).push(...place.outerRings(f.geometry)); }
      const sites = [];
      for (const profile of place.placeProfiles(models.projects, d, {}, filed || {})) {
        const p = bySlug.get(profile.slug)!; all.current.heights[p.slug] = profile.height;
        if (p.status !== 'COMPLETED') sites.push({ profile, name: p.name, rings: rings[p.id] || [], stage: stageOf(p), hue: HUE[p.status], ...tagFor(p) });
      }
      engine.current.addSites(sites); setProjects(list);
      if (want && bySlug.has(want)) open.current(want, true, bySlug.get(want));
      // Finished buildings can wait until the city itself is up
      if (!tower) setTimeout(async () => {
        const [ex, c, shapes] = await Promise.all([loadOnce('/api/existing-buildings'), import('@/lib/construction'), fetch('/construction-models.json').then((r) => r.json()).catch(() => null)]); if (gone) return;
        const pins: RealPin[] = list.filter((p) => p.status === 'COMPLETED').map((p) => ({ id: 'p:' + p.slug, kind: 'done', name: p.name, note: 'Completed', lat: p.latitude, lng: p.longitude, top: all.current.heights[p.slug] || (p.floors || 10) * 3.4, big: true }));
        for (const f of ex?.features || []) { const x = f.properties, [lng, lat] = f.geometry.coordinates; all.current.existing[x.slug] = x; pins.push({ id: 'b:' + x.slug, kind: 'done', name: x.name, note: x.yearBuilt ? `Built ${x.yearBuilt}` : 'Finished building', lat, lng, top: Number(x.heightM) || (x.floors || 8) * 3.4, big: (x.floors || 0) >= 12 || (x.units || 0) >= 75 || (!x.units && !!x.yearBuilt) }); }
        for (const x of c.constructionProjects) { if (x.listedAs) continue; all.current.cons[x.slug] = { ...x, facts: `${c.STATUS_LABEL[x.status]}, ${c.USE_LABEL[x.use].toLowerCase()}, ${c.sizeLine(x)}` }; pins.push({ id: 'c:' + x.slug, kind: 'cons', name: x.name, note: c.STATUS_LABEL[x.status], lat: x.latitude, lng: x.longitude, top: 30 }); }
        all.current.pins = pins;
        // Offices, rentals and other proposals: each stands on its lot as a plain model. The finished one is in the photographs already
        const byName = new Map(c.constructionProjects.map((x) => [x.slug, x])), others: RealSite[] = [];
        for (const m of shapes?.projects || []) { const x = byName.get(m.slug); if (!x || x.listedAs || x.status === 'completed') continue; const [now, colour] = CONS_STAGE[x.status] || CONS_STAGE.proposed; others.push({ profile: { ...m, slug: 'c:' + m.slug }, name: m.name, rings: m.lot || [], stage: now, hue: HUE[colour], year: NO_DATE, tag: c.STATUS_LABEL[x.status], other: true }); }
        const drawn = new Set(others.map((s) => s.profile.slug)); engine.current?.addPins(pins.filter((x) => !drawn.has(x.id))); engine.current?.addSites(others);
        const u = new URLSearchParams(window.location.search), id = u.has('building') ? 'b:' + u.get('building') : u.has('construction') ? 'c:' + u.get('construction') : ''; if (!embed && id) { const pin = pins.find((x) => x.id === id); if (pin) { flyTo.current(pin); } }
      }, /[?&](building|construction)=/.test(window.location.search) ? 0 : 1200);
    })();
    boot.catch((e) => { console.warn('city map', e); if (!gone) onFail(); });
    return () => { gone = true; engine.current?.dispose(); engine.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Shown once the view is sharp, or after nine seconds at the latest; only then does it start to move
  const reveal = useRef(() => {}), play = useRef(playing); play.current = playing;
  reveal.current = () => { if (revealed.current || !engine.current) return; revealed.current = true; says.current.onShown?.(); if (quiet.current && play.current) engine.current.drift(true); };
  useEffect(() => { if (quiet.current && !backdrop) setTouched(true); quiet.current = backdrop; engine.current?.backdrop(backdrop); if (backdrop) { leave(); setCard(null); engine.current?.select(null); if (revealed.current) { engine.current?.go(HOME_VIEW(touch || window.innerWidth < 700)); } } /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [backdrop]);
  useEffect(() => { if (revealed.current && quiet.current) engine.current?.drift(playing); }, [playing]);
  useEffect(() => { if (embed) return; if (card) document.body.dataset.mapcard = '1'; else delete document.body.dataset.mapcard; return () => { delete document.body.dataset.mapcard; }; }, [card, embed]);
  useEffect(() => { engine.current?.filter(stage, year); }, [stage, year, projects]);
  useEffect(() => { engine.current?.showPins([...((finished && !solo) || stage === 'done' ? ['done' as const] : []), ...(cons ? ['cons' as const] : []), ...(rail ? ['rail' as const] : [])]); }, [finished, cons, rail, stage, ready, solo]);
  useEffect(() => { engine.current?.others(cons && !backdrop); }, [cons, ready, backdrop]);
  useEffect(() => { engine.current?.solo(solo); }, [solo, ready]);
  useEffect(() => { if (!embed && new URLSearchParams(window.location.search).get('transit') === '1') setRail(true); }, [embed]);
  // The address follows the chosen tower, so it can be copied and shared
  useEffect(() => { if (embed || !shown || !ready || !projects.length) return; const u = new URL(window.location.href); if (card) { u.searchParams.delete('building'); u.searchParams.delete('construction'); } if (card?.kind === 'project') u.searchParams.set('project', card.p.slug); else u.searchParams.delete('project'); window.history.replaceState(window.history.state, '', u.pathname + u.search); }, [card, embed, ready, projects, shown]);
  // Back from one of the other maps: open whatever was chosen there
  const was = useRef(shown);
  useEffect(() => { if (shown && !was.current) { const s = new URLSearchParams(window.location.search).get('project'); if (s) open.current(s, true); } was.current = shown; }, [shown]);
  const railAsked = useRef<any>(null);
  useEffect(() => {
    if (!rail) { engine.current?.rail(null); return; }
    (railAsked.current ||= fetch('/transit.json').then((r) => r.json()).then((d) => {
      const lines: { kind: string; line: number[][] }[] = [], stops: RealPin[] = [];
      for (const f of d.features) { const g = f.geometry, k = f.properties.kind; if (g.type === 'LineString') lines.push({ kind: k, line: g.coordinates }); else if (g.type === 'MultiLineString') for (const c of g.coordinates) lines.push({ kind: k, line: c }); else if (g.type === 'Point' && f.properties.name) stops.push({ id: 'r:' + f.properties.name, kind: 'rail', name: f.properties.name, note: '', lat: g.coordinates[1], lng: g.coordinates[0], top: 18 }); }
      engine.current?.addPins(stops); return lines;
    })).then((l: any) => engine.current?.rail(l)).catch(() => {});
  }, [rail]);

  const leave = () => { setInside(false); engine.current?.floorView(null); };
  const open = useRef((_slug: string, _move: boolean, _p?: MapProject) => {});
  open.current = (slug, move, known) => {
    const p = known || projects.find((x) => x.slug === slug); if (!p) return;
    leave(); if (p.status !== 'COMPLETED' && ((stage !== 'all' && stage !== stageOf(p)) || tagFor(p).year > year)) { setStage('all'); setYear(NO_DATE); }
    setArea(nearestArea(p.latitude, p.longitude));
    setCard({ kind: 'project', p }); setFloor(Math.max(1, Math.round((p.floors || 20) * 0.6)));
    if (!move) return;
    if (p.status === 'COMPLETED') engine.current?.go({ lat: p.latitude, lng: p.longitude, from: 105, dist: 520, up: 240 }); else engine.current?.select(slug);
  };
  const openPin = useRef((_: RealPin) => {});
  openPin.current = (pin) => {
    const [k, slug] = [pin.id[0], pin.id.slice(2)]; if (k === 'p') { open.current(slug, false); engine.current?.frame(pin.lat, pin.lng, pin.top); return; }
    leave(); if (k === 'c') { setCons(true); if (stage !== 'all' || year !== NO_DATE) { setStage('all'); setYear(NO_DATE); } engine.current?.select(pin.id); } else engine.current?.frame(pin.lat, pin.lng, pin.top); if (k === 'b') { const x = all.current.existing[slug]; setCard({ kind: 'building', name: x.name, href: `/buildings/${slug}`, facts: [x.yearBuilt && `Built ${x.yearBuilt}`, x.floors && `${x.floors} floors`, x.units && `${Number(x.units).toLocaleString()} residences`].filter(Boolean).join(', '), img: x.img, credit: x.credit, lat: pin.lat, lng: pin.lng, floors: x.floors, address: x.address }); }
    if (k === 'c') { const x = all.current.cons[slug]; setCard({ kind: 'cons', name: x.name, href: `/construction/${slug}`, facts: x.facts, text: x.summary }); }
  };
  const close = () => { leave(); setCard(null); engine.current?.select(null); };
  const visit = (i: number) => { setArea(i); close(); engine.current?.go(CITY_AREAS[i]); };
  const flyTo = useRef((_: RealPin) => {});
  flyTo.current = (pin) => { openPin.current(pin); };

  const years = useMemo(() => [...new Set(projects.filter((p) => p.status !== 'COMPLETED').map((p) => tagFor(p).year))].filter((y) => y !== NO_DATE).sort(), [projects]);
  const hits = useMemo<Hit[]>(() => search(q, (rank) => {
    const out: Hit[] = [], street = (a?: string | null) => (a || '').split(',').slice(0, 2).join(',');
    CITY_AREAS.forEach((a, i) => { const s = rank(a.name); if (s) out.push({ key: 'a' + i, name: a.name, note: 'Area', score: s.score + 0.3, go: () => visit(i) }); });
    for (const p of projects) { const s = rank(p.name, p.address); if (s) out.push({ key: p.id, name: p.name, note: [s.byAddress && street(p.address), p.status === 'COMPLETED' ? 'Completed project' : 'New project', !s.byAddress && p.neighborhood?.name].filter(Boolean).join(', '), score: s.score + 0.2, go: () => open.current(p.slug, true) }); }
    for (const pin of all.current.pins) if (pin.id[0] === 'b') { const a = all.current.existing[pin.id.slice(2)]?.address, s = rank(pin.name, a); if (s) out.push({ key: pin.id, name: pin.name, note: a ? street(a) : 'Finished building', score: s.score, go: () => flyTo.current(pin) }); }
    for (const pin of all.current.pins) if (pin.id[0] === 'c') { const a = all.current.cons[pin.id.slice(2)]?.address, s = rank(pin.name, a); if (s) out.push({ key: pin.id, name: pin.name, note: [pin.note, a && street(a)].filter(Boolean).join(', '), score: s.score, go: () => flyTo.current(pin) }); }
    return out;
  }).sort((x, y) => y.score - x.score || x.name.length - y.name.length).slice(0, 7), [q, projects]);   // eslint-disable-line react-hooks/exhaustive-deps
  const choose = (h?: Hit) => { if (!h) return; setQ(''); setOptions(false); h.go(); };

  const p = card?.kind === 'project' ? card.p : null, floors = p?.floors || 0, height = p ? all.current.heights[p.slug] || 0 : 0;
  const canStand = !!p && p.status !== 'COMPLETED' && floors > 1 && height > 0, eye = Math.min(height - 1.5, (height / Math.max(1, floors)) * (floor - 1) + 1.7);
  const stand = (f: number, b?: number) => { setFloor(f); setInside(true); if (b !== undefined) setBearing(b); engine.current?.floorView(Math.min(height - 1.5, (height / floors) * (f - 1) + 1.7), b ?? (inside ? undefined : 90)); };
  // With reduced motion the map turns a quarter at once instead of moving slowly round
  const calm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const round = (look: string) => <button type="button" aria-pressed={calm ? undefined : spinning} onClick={() => { setTouched(true); engine.current?.spin(!spinning); }} className={look}>{calm ? 'Turn to the next side' : spinning ? 'Stop' : 'Fly around'}</button>;
  const wide = 'mt-2 w-full rounded-xl bg-[#e6ecee] py-3 text-sm font-semibold text-[#081B30]';
  const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
    <button type="button" aria-pressed={on} onClick={() => set(!on)} className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs font-medium ${on ? 'border-[#081B30] bg-[#081B30] text-white' : 'border-black/10 text-[#081B30]'}`}><span>{label}</span><span className={on ? 'text-white/80' : 'text-[#506176]'}>{on ? 'On' : 'Off'}</span></button>
  );
  // Direct sun on the side being looked at, at this height, with the shade of every tower here whose height we have
  const side = Math.round(bearing / 5) * 5, sun = useMemo(() => {
    if (!inside || !p) return null;
    const at = { lat: p.latitude, lng: p.longitude }, tall = tallAround(at, [...projects.filter((x) => x.status !== 'COMPLETED' && x.slug !== p.slug).map((x) => ({ lat: x.latitude, lng: x.longitude, top: all.current.heights[x.slug] || 0 })), ...all.current.pins.filter((x) => x.kind === 'done')]);
    const [june, dec] = [5, 11].map((m) => sunOnSide(at.lat, at.lng, side, m, eye, tall)); return { june, dec };
  }, [inside, p, projects, side, eye]);
  const FloorTools = () => (
    <div className="rounded-xl bg-[#e6ecee] p-3">
      <div className="flex items-center justify-between text-xs text-[#506176]"><span>{inside ? `Looking ${compass(bearing)}` : 'See the view from'}</span><span className="font-semibold text-[#081B30]">Floor {floor}, about {Math.round(eye * 3.281)} ft up</span></div>
      <input type="range" min={1} max={floors} value={floor} onChange={(e) => stand(Number(e.target.value))} aria-label="Floor to see the view from" className="mt-2 w-full accent-[#00665C]" style={{ width: '100%' }} />
      {inside ? (
        <><div className="mt-2 grid grid-cols-3 gap-1.5 text-[13px] font-medium text-[#081B30]">
          <button type="button" onClick={() => stand(floor, bearing - 45)} className="rounded-lg bg-white py-2">Turn left</button>
          <button type="button" onClick={() => stand(floor, bearing + 45)} className="rounded-lg bg-white py-2">Turn right</button>
          <button type="button" onClick={leave} className="rounded-lg bg-[#081B30] py-2 text-white">Step back</button>
        </div>
        {sun && <dl className="mt-2.5 text-xs leading-snug text-[#081B30]"><dt className="font-semibold">Direct sun on this side</dt><dd>June: {saySun(sun.june)}</dd><dd>December: {saySun(sun.dec)}</dd><dd className="mt-0.5 text-[11px] text-[#506176]">An estimate. Of the buildings around, only those named on this map are counted as shade.</dd></dl>}
        <p className="mt-2 text-[11px] leading-snug text-[#506176]">Drag to look around. An illustration from the middle of the building, not the view from a particular residence.</p></>
      ) : <button type="button" onClick={() => stand(floor)} className="mt-2 w-full rounded-lg bg-white py-2 text-[13px] font-medium text-[#081B30]">Stand on this floor</button>}
    </div>
  );

  // Another tower was clicked on this listing's map: beside the floor tools, or along the bottom on a phone
  const other = tower && p && p.slug !== tower.slug && !inside ? (
            <div className="rounded-xl bg-white p-3 shadow-lg">
              <span className="block text-[15px] font-semibold leading-tight text-[#081B30]">{p.name}</span>
              <span className="mt-1 block text-xs leading-snug text-[#506176]">{[onHold(p) ? 'On hold' : STATUS_LABELS[p.status], floors && `${floors} floors`, p.status !== 'COMPLETED' && completionInfo(p.estCompletion, p.status).short].filter(Boolean).join(', ')}</span>
              {p.priceMin && p.status !== 'COMPLETED' ? <span className="mt-0.5 block text-xs font-semibold text-[#081B30]">From {shortPrice(p.priceMin)}</span> : null}
              <Link href={`/properties/${p.slug}`} className="mt-2.5 block rounded-lg bg-[#00665C] py-2.5 text-center text-[13px] font-semibold" style={{ color: '#fff', textDecoration: 'none' }}>Open this listing</Link>
              <button type="button" onClick={() => open.current(tower.slug, true)} className="mt-1.5 block w-full py-1.5 text-center text-xs font-medium text-[#506176] underline underline-offset-2">Back to {tower.name}</button>
            </div>
  ) : null;

  return (
    <div ref={wrap} data-busy={busy} className="absolute inset-0 text-[#081B30]" onPointerDown={() => setTouched(true)}>
      <style>{CSS}</style>
      <div ref={box} className="city-box absolute inset-0" onKeyDown={(e) => { if (e.key !== 'Escape') return; if (inside) leave(); else if (card && !tower) close(); }} />
      <p aria-hidden="true" className="city-keys pointer-events-none absolute bottom-24 left-1/2 z-10 w-max max-w-[calc(100%-32px)] -translate-x-1/2 rounded-2xl bg-[#081B30]/90 px-4 py-2.5 text-center text-[13px] leading-snug text-white shadow">{inside ? 'Arrows look around. Esc steps back.' : `Arrows move. Shift + arrows turn. + and − zoom. Enter opens a tower.${card && !tower ? ' Esc closes it.' : ''}`}</p>

      {/* On a phone the page must still scroll past an embedded map, so it takes a tap to start using it */}
      {backdrop && touch && <button type="button" aria-label="Explore the city in 3D" onClick={() => { setTouched(true); onUse?.(); }} className="absolute inset-0 z-20" style={{ touchAction: 'pan-y' }} />}
      {embed && touch && !touched && ready && !backdrop && <button type="button" onClick={() => setTouched(true)} className="absolute inset-0 z-20 flex items-center justify-center" style={{ touchAction: 'pan-y' }}><span className="rounded-full bg-[#081B30]/90 px-5 py-3 text-sm font-semibold text-white shadow-lg">Tap to explore</span></button>}

      {!embed && !inside && (
        <div className="absolute left-3 right-3 top-3 z-10 rounded-2xl bg-white p-2.5 shadow-lg sm:right-auto sm:w-[320px] sm:p-3">
          <div className="relative flex gap-2">
            <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }} placeholder="Tower, address or area" aria-label="Search a tower, address or area" role="combobox" aria-expanded={hits.length > 0} aria-controls="city-hits" aria-autocomplete="list"
              onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setAt((i) => Math.min(hits.length - 1, i + 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setAt((i) => Math.max(0, i - 1)); } if (e.key === 'Enter') choose(hits[at]); if (e.key === 'Escape') setQ(''); }}
              className="min-w-0 flex-1 rounded-lg border border-black/15 bg-white px-3 py-2 text-base placeholder:text-[#5c6b7d] focus:border-[#00665C] focus:outline-none sm:text-sm" />
            <button type="button" onClick={() => { if (!options && window.innerWidth < 640) close(); setOptions(!options); }} aria-expanded={options} className="shrink-0 rounded-lg border border-black/15 px-3 text-sm font-medium">{options ? 'Close' : 'Filters'}</button>
            {q.trim().length > 1 && (
              <ul id="city-hits" role="listbox" className="absolute left-0 right-0 top-full z-20 mt-1.5 max-h-[50vh] overflow-y-auto rounded-xl bg-white py-1 shadow-xl ring-1 ring-black/10">
                {!hits.length && <li className="px-3 py-2 text-sm text-[#506176]">No building, address or area matches “{q.trim()}”.</li>}
                {hits.map((h, i) => <li key={h.key} role="option" aria-selected={i === at} onPointerEnter={() => setAt(i)} onMouseDown={(e) => { e.preventDefault(); choose(h); }} className={`cursor-pointer px-3 py-2 ${i === at ? 'bg-[#e6ecee]' : ''}`}><span className="block text-sm font-medium">{h.name}</span><span className="block text-xs text-[#506176]">{h.note}</span></li>)}
              </ul>
            )}
          </div>
          <select aria-label="Go to an area" value={area} onChange={(e) => { visit(Number(e.target.value)); setOptions(false); }} className="mt-2 w-full rounded-lg border border-black/15 bg-white px-2.5 py-2 text-sm">
            {CITY_AREAS.map((a, i) => <option key={a.name} value={i}>{a.name}</option>)}
          </select>
          {onGround && (
            <div role="group" aria-label="Map type" className={`mt-2 grid ${grounds.length > 1 ? 'grid-cols-3' : 'grid-cols-2'} gap-0.5 rounded-[10px] bg-[#e6ecee] p-1 text-[13px] font-medium`}>
              <button type="button" aria-pressed className="rounded-[7px] bg-white py-1.5 shadow-sm">3D city</button>
              {grounds.map(([g, l]) => <button key={g} type="button" aria-pressed={false} onClick={() => onGround(g)} className="rounded-[7px] py-1.5 text-[#506176]">{l}</button>)}
            </div>
          )}
          <button type="button" aria-pressed={solo} onClick={() => { if (!solo) { if (stage === 'done') setStage('all'); if (card?.kind === 'building') close(); } setSolo(!solo); }} className={`mt-2 flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-[13px] font-medium ${solo ? 'border-[#081B30] bg-[#081B30] text-white' : 'border-black/15'}`}><span>New towers only</span><span className={solo ? 'text-white/80' : 'text-[#506176]'}>{solo ? 'On' : 'Off'}</span></button>
          {solo && <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-[#506176]">{[['PRE_CONSTRUCTION', 'Planned'], ['UNDER_CONSTRUCTION', 'Being built'], ['NEAR_COMPLETION', 'Nearly finished']].map(([k, l]) => <li key={k} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: HUE[k] }} />{l}</li>)}</ul>}
          {options && (
            <div className="mt-2.5 space-y-2">
              <div role="group" aria-label="Construction stage" className="grid grid-cols-4 gap-0.5 rounded-[10px] bg-[#e6ecee] p-1 text-[11.5px] font-medium">
                {STAGES.map(([v, l]) => <button key={v} type="button" aria-pressed={stage === v} onClick={() => { close(); setStage(v); }} className={`rounded-[7px] py-1.5 ${stage === v ? 'bg-white shadow-sm' : 'text-[#506176]'}`}>{l}</button>)}
              </div>
              {stage !== 'done' && years.length > 1 && (
                <label className="block text-xs font-medium text-[#506176]">Expected by
                  <select value={year} onChange={(e) => { close(); setYear(Number(e.target.value)); }} className="mt-1 w-full rounded-lg border border-black/15 bg-white px-2.5 py-2 text-sm text-[#081B30]"><option value={NO_DATE}>Any year</option>{years.map((y) => <option key={y} value={y}>End of {y}</option>)}</select>
                </label>
              )}
              <Toggle on={(finished && !solo) || stage === 'done'} set={(v) => { setFinished(v); if (v) setSolo(false); }} label="Finished buildings with a profile" />
              <Toggle on={cons} set={(v) => { if (!v && card?.kind === 'cons') close(); setCons(v); }} label="Other proposed towers: offices, rentals" />
              <Toggle on={rail} set={setRail} label="Rail lines and stations" />
              <p className="border-t border-black/10 pt-2 text-xs leading-snug text-[#506176]">{HOW(touch)}</p>
            </div>
          )}
        </div>
      )}

{/* How to move around, until the map is first used */}
      {!embed && ready && !touched && !card && <p className="city-how pointer-events-none absolute bottom-24 left-1/2 z-10 w-max max-w-[calc(100%-32px)] -translate-x-1/2 rounded-2xl bg-[#081B30]/85 px-4 py-2.5 text-center text-[13px] leading-snug text-white shadow">{HOW(touch)}</p>}
      {busy && <p role="status" className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#081B30]/85 px-4 py-2 text-[13px] text-white shadow ${ready ? 'sr-only' : 'top-1/2'}`}>Loading the city…</p>}

      {!tower && card && ready && !backdrop && (
        <div className={`absolute bottom-[72px] left-3 right-3 z-20 max-h-[62%] overflow-y-auto rounded-2xl bg-white p-4 shadow-xl sm:left-auto sm:w-[330px] ${inside ? '' : 'sm:max-h-[calc(100%-96px)]'}`}>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 z-10 h-9 w-9 rounded-full bg-white/90 text-lg hover:bg-[#e6ecee]">×</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p?.mainImageUrl && !inside && <img src={thumbUrl(p.mainImageUrl)!} alt={`${p.name} rendering`} loading="lazy" referrerPolicy="no-referrer" className="mb-3 hidden h-32 w-full rounded-xl object-cover sm:block" />}
          <h2 className="pr-9 text-lg font-semibold leading-tight">{p ? p.name : (card as any).name}</h2>
          {p ? (
            <>
              <p className="mt-1 text-sm text-[#506176]">{[onHold(p) ? 'On hold' : STATUS_LABELS[p.status], floors && `${floors} floors`, p.status !== 'COMPLETED' && completionInfo(p.estCompletion, p.status).short].filter(Boolean).join(', ')}</p>
              {p.priceMin && p.status !== 'COMPLETED' && !inside ? <p className="mt-0.5 text-sm font-medium">From {shortPrice(p.priceMin)}</p> : null}
              {/* While it turns, the card on a phone shrinks to the name and Stop, so the tower can be seen */}
              {p.status !== 'COMPLETED' && !inside && <div className={spinning ? 'hidden sm:block' : ''}><RealSignup key={p.id} projectId={p.id} name={p.name} /></div>}
              {canStand && <div className={`mt-3 ${inside ? '' : 'hidden sm:block'}`}>{FloorTools()}</div>}
              {/* On a phone the card stays short, so the tower is not hidden behind it */}
              {canStand && !inside && <div className="mt-2 flex gap-2"><button type="button" onClick={() => stand(floor)} className={`flex-1 rounded-xl bg-[#e6ecee] py-3 text-sm font-semibold sm:hidden ${spinning ? 'hidden' : ''}`}>View from floor {floor}</button>{round(wide.replace('mt-2 w-full', 'flex-1'))}</div>}
              {!inside && <Link href={`/properties/${p.slug}`} className={`mt-3 text-center ${spinning ? 'hidden sm:block' : 'block'} text-sm font-medium text-[#00665C] underline underline-offset-2`}>See full details</Link>}
            </>
          ) : (
            <>{card.kind === 'building' && !card.img && card.lat && <BuildingPhotos key={card.href} name={card.name} address={card.address} lat={card.lat} lng={card.lng!} floors={card.floors} />}{card.kind === 'building' && card.img && <figure className="mt-2">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={card.img} alt={`${card.name}, Miami`} loading="lazy" className="h-36 w-full rounded-xl object-cover" />{card.credit && <figcaption className="mt-1 text-[10px] text-[#506176]">Photo: {card.credit}</figcaption>}</figure>}<p className="mt-1 text-sm text-[#506176]">{(card as any).facts}</p>{card.kind === 'cons' && <p className="mt-2 line-clamp-4 text-sm leading-snug">{card.text}</p>}{card.kind === 'cons' && <p className="mt-2 text-[11px] leading-snug text-[#506176]">The tower on the map is a plain illustration from the published floors and height, not the architect&rsquo;s design.</p>}
              {round(wide)}
              <Link href={(card as any).href} className="mt-3 block rounded-xl bg-[#00665C] py-3 text-center text-sm font-semibold text-white">{card.kind === 'cons' ? 'Open profile and sources' : 'Open building profile'}</Link></>
          )}
        </div>
      )}

      {embed && ready && !backdrop && (
        <div className="absolute right-3 top-3 z-30 w-[250px] max-w-[calc(100%-24px)] space-y-2">
          <Link href={tower ? `/miami-3d?project=${p?.slug || tower.slug}` : '/miami-3d'} className="ml-auto block w-fit openfull rounded-full bg-white px-4 py-2 text-[13px] font-semibold shadow-lg">Open the full map</Link>
          {other && <div className="hidden sm:block">{other}</div>}
          {tower && canStand && <div className="hidden rounded-xl shadow-lg sm:block">{FloorTools()}</div>}
          {tower && canStand && !inside && round('ml-auto block w-fit rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#081B30] shadow-lg')}
          {tower && canStand && <button type="button" onClick={() => { setTouched(true); if (inside) leave(); else stand(floor); }} className="ml-auto block w-fit rounded-full bg-[#081B30] px-4 py-2 text-[13px] font-semibold text-white shadow-lg sm:hidden">{inside ? 'Step back' : `View from floor ${floor}`}</button>}
        </div>
      )}

      {embed && ready && other && <div className="absolute inset-x-3 bottom-[76px] z-30 sm:hidden">{other}</div>}

      {/* Google requires its name and the data credits on screen, readable and kept apart from anyone else's */}
      {ready && (
        <div className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent pb-2 pl-3 pt-6 text-white ${embed ? 'pr-3' : 'pr-[92px]'}`}>
          <p className="mb-1.5 max-w-[640px] text-[11px] leading-snug" style={{ color: '#fff', margin: '0 0 6px', fontSize: 11 }}>Planned towers are our own illustrations added to the photographs. They are not accurate and should not be relied on.</p>
          <div className="flex items-end justify-between gap-4"><span translate="no" className="shrink-0 text-base font-medium leading-none" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>Google Maps</span><span className="text-right text-[10px] leading-tight">{credits}</span></div>
        </div>
      )}
    </div>
  );
}
