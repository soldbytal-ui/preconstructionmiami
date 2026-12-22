'use client';
import { useState } from 'react';
import Link from 'next/link';
import { NEWS_CATEGORIES, newsDate, newsSrcSet, type NewsCard, type NewsCategory } from '@/lib/development-news-data';

// Biscayne markup (.seg / .filterrow / .posts / .blogcard); needs a .g ancestor.
const PAGE = 12;
const arrow = <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;
const Find = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0" /></svg>;

function Card({ a, lead = false }: { a: NewsCard; lead?: boolean }) {
  const fact = a.facts[0];
  const H = lead ? 'h2' : 'h3';
  return (
    <article className={`blogcard news${lead ? ' lead' : ''}${a.image ? ' withimg' : ''}`}>
      {a.image && (
        <figure className="art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.image.src} srcSet={newsSrcSet(a.image)} sizes={lead ? '(max-width: 900px) 100vw, 60vw' : '(max-width: 760px) 100vw, 400px'} alt={a.image.alt} width={a.image.width} height={a.image.height} {...(lead ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} decoding="async" />
        </figure>
      )}
      <div>
        <span className="eyebrow">{a.category} · {a.area} · {newsDate(a.publishedAt)}</span>
        <H><Link href={`/news/${a.slug}`}>{a.title}</Link></H>
        <p>{a.summary}</p>
        {fact && <p className="newsfact"><b>{fact.label}</b> {fact.value}</p>}
        <p className="newsstatus">{a.status}</p>
        <Link href={`/news/${a.slug}`} className="textlink" aria-label={`Read: ${a.title}`}>Read story{arrow}</Link>
      </div>
    </article>
  );
}

export default function NewsFeed({ articles }: { articles: NewsCard[] }) {
  const [category, setCategory] = useState<NewsCategory | 'All'>('All');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const used = NEWS_CATEGORIES.filter((c) => articles.some((a) => a.category === c));
  const needle = query.trim().toLowerCase();
  const rows = articles.filter((a) => (category === 'All' || a.category === category) && (!needle || [a.title, a.summary, a.area, a.address, a.status].join(' ').toLowerCase().includes(needle)));
  const lead = category === 'All' && !needle ? rows[0] : null;
  const rest = lead ? rows.slice(1) : rows;
  const reset = () => { setCategory('All'); setQuery(''); setLimit(PAGE); };
  return (
    <div className="browser newsfeed">
      <div className="filterrow">
        <div className="seg" role="group" aria-label="Filter by category">
          {(['All', ...used] as const).map((c) => (
            <button type="button" key={c} aria-pressed={category === c} onClick={() => { setCategory(c); setLimit(PAGE); }}>{c}</button>
          ))}
        </div>
        <label className="field find">Search<span><Find /><input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Search news or area" autoComplete="off" /></span></label>
      </div>
      <output aria-live="polite">{rows.length} {rows.length === 1 ? 'story' : 'stories'}</output>
      {lead && <Card a={lead} lead />}
      {rest.length > 0 && <div className="posts">{rest.slice(0, limit).map((a) => <Card key={a.slug} a={a} />)}</div>}
      {rows.length === 0 && (
        <div className="empty"><h3>No matching stories</h3><p>Try another category or search term.</p><button type="button" className="textlink" onClick={reset}>Clear filters</button></div>
      )}
      {rest.length > limit && <button type="button" className="btn soft" onClick={() => setLimit((n) => n + PAGE)}>Load more stories</button>}
    </div>
  );
}
