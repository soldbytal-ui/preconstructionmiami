'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

type Neighborhood = { id: string; name: string; slug: string; count?: number };

const STAGES: [string, string][] = [
  ['', 'All'],
  ['planned', 'Planned'],
  ['building', 'Under construction'],
  ['near', 'Near completion'],
  ['completed', 'Completed'],
];

// GPT redesign filter row (.filterrow, .field, .seg in gpt.css); needs a .g ancestor
export default function ProjectFilters({ neighborhoods, categories = [], total }: { neighborhoods: Neighborhood[]; categories?: [string, string][]; total?: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      params.delete('page');
      params.delete('status');
      const qs = params.toString();
      router.push(qs ? `/new-condos?${qs}` : '/new-condos', { scroll: false });
    },
    [router, searchParams]
  );

  // Wait for a pause in typing before searching
  useEffect(() => {
    if (q === (searchParams.get('q') || '')) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => updateParam('q', q.trim()), 300);
    return () => clearTimeout(timer.current);
  }, [q, searchParams, updateParam]);

  const stage = searchParams.get('stage') || '';

  return (
    <>
      <div className="filterrow">
        <label className="field find">Search
          <span><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search project, developer or area" autoComplete="off" /></span>
        </label>
        <label className="field">Neighborhood
          <select value={searchParams.get('neighborhood') || ''} onChange={(e) => updateParam('neighborhood', e.target.value)}>
            <option value="">All areas</option>
            {neighborhoods.map((n) => <option key={n.id} value={n.slug}>{n.name}{n.count ? ` (${n.count})` : ''}</option>)}
          </select>
        </label>
        <label className="field">Category
          <select value={searchParams.get('category') || ''} onChange={(e) => updateParam('category', e.target.value)}>
            <option value="">All categories</option>
            {categories.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="field">Budget
          <select value={searchParams.get('budget') || ''} onChange={(e) => updateParam('budget', e.target.value)}>
            <option value="">Any budget</option>
            <option value="750000">Up to $750K</option>
            <option value="1500000">Up to $1.5M</option>
            <option value="3000000">Up to $3M</option>
            <option value="6000000">Up to $6M</option>
          </select>
        </label>
        <label className="field">Sort
          <select value={searchParams.get('sort') || ''} onChange={(e) => updateParam('sort', e.target.value)}>
            <option value="">Tallest first</option>
            <option value="price_asc">Price, low to high</option>
            <option value="price_desc">Price, high to low</option>
            <option value="soon">Soonest completion</option>
            <option value="az">A to Z</option>
          </select>
        </label>
      </div>
      <div className="between">
        <div className="seg" role="group" aria-label="Stage">
          {STAGES.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={stage === value} onClick={() => updateParam('stage', value)}>{label}</button>
          ))}
        </div>
        {total !== undefined && <output aria-live="polite">{total} {total === 1 ? 'project' : 'projects'}</output>}
      </div>
    </>
  );
}
