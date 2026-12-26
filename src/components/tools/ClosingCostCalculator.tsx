'use client';

import { useEffect, useState } from 'react';
import { closingCosts, COUNTY_LABEL, type County } from '@/lib/closing-costs';

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const num = (s: string) => Math.max(0, Number(s.replace(/[^\d.]/g, '')) || 0);

/** Sums update as you type. A listing can open it filled in through the address: #price=1200000&county=other&name=... (nothing is sent anywhere). */
export default function ClosingCostCalculator() {
  const [price, setPrice] = useState('1,000,000'), [county, setCounty] = useState<County>('miami-dade'), [loanPct, setLoanPct] = useState(0);
  const [kind, setKind] = useState<'new' | 'resale'>('new'), [fee, setFee] = useState(''), [covers, setCovers] = useState(false);
  const [monthly, setMonthly] = useState(''), [quotes, setQuotes] = useState(''), [name, setName] = useState('');
  useEffect(() => {
    const h = new URLSearchParams(window.location.hash.slice(1)), p = num(h.get('price') || '');
    if (p >= 10_000 && p <= 500_000_000) { setPrice(p.toLocaleString('en-US')); setName((h.get('name') || '').slice(0, 80)); }
    if (h.get('county') === 'other') setCounty('other');
  }, []);
  const p = num(price), isNew = kind === 'new', feePct = isNew ? Math.min(num(fee), 10) : 0;
  const { lines, total, pct } = closingCosts({ price: p, county, loan: (p * loanPct) / 100, feePct, feeCovers: covers, sellerPaysDeed: !isNew, monthlyFee: num(monthly), months: isNew ? 3 : 1, quotes: num(quotes) });
  const tidy = (s: string, set: (v: string) => void) => { const n = Math.round(num(s)); set(n ? n.toLocaleString('en-US') : ''); };

  return (
    <div className="costcalc">
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset><legend>What are you buying?</legend>
          <label className="pick"><input type="radio" name="kind" checked={isNew} onChange={() => setKind('new')} /> New, from the developer</label>
          <label className="pick"><input type="radio" name="kind" checked={!isNew} onChange={() => setKind('resale')} /> Resale, from an owner</label>
        </fieldset>
        <label>Price<span className="money"><input inputMode="numeric" value={price} onChange={(e) => { setPrice(e.target.value); setName(''); }} onBlur={() => tidy(price, setPrice)} /></span>
          {name && <small>Starting price at {name}</small>}</label>
        <label>County<select value={county} onChange={(e) => setCounty(e.target.value as County)}>{(Object.keys(COUNTY_LABEL) as County[]).map((c) => <option key={c} value={c}>{COUNTY_LABEL[c]}</option>)}</select></label>
        <label>Mortgage: {loanPct ? `${loanPct}% of the price, ${usd((p * loanPct) / 100)}` : 'none, paying cash'}<input type="range" min={0} max={80} step={5} value={loanPct} onChange={(e) => setLoanPct(Number(e.target.value))} /></label>
        {isNew && <><label>Developer&rsquo;s closing fee, % of price<input inputMode="decimal" placeholder="From your contract, for example 1.75" value={fee} onChange={(e) => setFee(e.target.value)} /></label>
          {feePct > 0 && <label className="pick"><input type="checkbox" checked={covers} onChange={(e) => setCovers(e.target.checked)} /> My contract says this fee pays the deed tax and title insurance</label>}</>}
        <label>Monthly association fee<span className="money"><input inputMode="numeric" placeholder="From the building’s budget" value={monthly} onChange={(e) => setMonthly(e.target.value)} onBlur={() => tidy(monthly, setMonthly)} /></span></label>
        <label>Quotes you already have<span className="money"><input inputMode="numeric" placeholder="Lawyer, lender, inspection" value={quotes} onChange={(e) => setQuotes(e.target.value)} onBlur={() => tidy(quotes, setQuotes)} /></span></label>
      </form>
      <div className="sum" aria-live="polite">
        <p>Estimated closing costs</p>
        <strong>{usd(total)}</strong>
        <p>{pct.toFixed(2)}% of the price, on top of it</p>
        <dl>{lines.map((l) => <div key={l.key}><dt>{l.label}{l.note && <small>{l.note}</small>}</dt><dd>{l.amount || !l.note ? usd(l.amount) : '—'}</dd></div>)}</dl>
        {isNew && !feePct && <p className="warn">No developer&rsquo;s closing fee is included yet. Many Miami developers charge one, so check your contract.</p>}
      </div>
    </div>
  );
}
