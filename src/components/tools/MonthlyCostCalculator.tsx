'use client';

import { useEffect, useState } from 'react';
import { CITY_TAX, loanPayment, RATE_YEAR, yearlyTax, type CityKey, type Use } from '@/lib/property-tax';

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const num = (s: string) => Math.max(0, Number(s.replace(/[^\d.]/g, '')) || 0);
const COUNTIES = ['Miami-Dade', 'Broward', 'Palm Beach'];

/** A listing can open it filled in through the address: #price=1200000&city=miami&name=... (nothing is sent anywhere). */
export default function MonthlyCostCalculator() {
  const [price, setPrice] = useState('1,000,000'), [city, setCity] = useState<CityKey>('miami'), [use, setUse] = useState<Use>('other'), [name, setName] = useState('');
  const [fee, setFee] = useState(''), [insurance, setInsurance] = useState(''), [loanPct, setLoanPct] = useState(0), [rate, setRate] = useState(''), [years, setYears] = useState(30);
  useEffect(() => {
    const h = new URLSearchParams(window.location.hash.slice(1)), p = num(h.get('price') || ''), c = h.get('city') || '';
    if (p >= 10_000 && p <= 500_000_000) { setPrice(p.toLocaleString('en-US')); setName((h.get('name') || '').slice(0, 80)); }
    if (Object.hasOwn(CITY_TAX, c)) setCity(c as CityKey);
  }, []);
  const p = num(price), loan = (p * loanPct) / 100, r = Math.min(num(rate), 25), tax = yearlyTax(p, city, use);
  const lines = [
    { label: `Property tax, ${CITY_TAX[city].name}`, note: `${usd(tax)} a year`, amount: tax / 12 },
    ...(num(fee) ? [{ label: 'Association fee', note: '', amount: num(fee) }] : []),
    ...(num(insurance) ? [{ label: 'Your own insurance', note: `${usd(num(insurance))} a year`, amount: num(insurance) / 12 }] : []),
    ...(loan > 0 && r > 0 ? [{ label: 'Mortgage payment', note: `${usd(loan)} at ${r}% over ${years} years`, amount: loanPayment(loan, r, years) }] : []),
  ];
  const total = lines.reduce((s, l) => s + l.amount, 0), missing = [!num(fee) && 'the association fee', !num(insurance) && 'insurance', loan > 0 && !r && 'the mortgage, which needs an interest rate'].filter(Boolean) as string[];
  const tidy = (s: string, set: (v: string) => void) => { const n = Math.round(num(s)); set(n ? n.toLocaleString('en-US') : ''); };

  return (
    <div className="costcalc">
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Price<span className="money"><input inputMode="numeric" value={price} onChange={(e) => { setPrice(e.target.value); setName(''); }} onBlur={() => tidy(price, setPrice)} /></span>
          {name && <small>Starting price at {name}</small>}</label>
        <label>City<select value={city} onChange={(e) => setCity(e.target.value as CityKey)}>{COUNTIES.map((c) => <optgroup key={c} label={c}>{(Object.keys(CITY_TAX) as CityKey[]).filter((k) => CITY_TAX[k].county === c).map((k) => <option key={k} value={k}>{CITY_TAX[k].name}</option>)}</optgroup>)}</select></label>
        <fieldset><legend>How will you use it?</legend>
          <label className="pick"><input type="radio" name="use" checked={use === 'other'} onChange={() => setUse('other')} /> Second home or rental</label>
          <label className="pick"><input type="radio" name="use" checked={use === 'home'} onChange={() => setUse('home')} /> Main home, already living in Florida</label>
          <label className="pick"><input type="radio" name="use" checked={use === 'new-resident'} onChange={() => setUse('new-resident')} /> Main home, moving to Florida in 2027 or later</label>
        </fieldset>
        <label>Monthly association fee<span className="money"><input inputMode="numeric" placeholder="From the building’s budget" value={fee} onChange={(e) => setFee(e.target.value)} onBlur={() => tidy(fee, setFee)} /></span></label>
        <label>Your own insurance, per year<span className="money"><input inputMode="numeric" placeholder="From an insurance quote" value={insurance} onChange={(e) => setInsurance(e.target.value)} onBlur={() => tidy(insurance, setInsurance)} /></span></label>
        <label>Mortgage: {loanPct ? `${loanPct}% of the price, ${usd(loan)}` : 'none, paying cash'}<input type="range" min={0} max={80} step={5} value={loanPct} onChange={(e) => setLoanPct(Number(e.target.value))} /></label>
        {loanPct > 0 && <><label>Interest rate, %<input inputMode="decimal" placeholder="From your lender" value={rate} onChange={(e) => setRate(e.target.value)} /></label>
          <label>Length of the loan<select value={years} onChange={(e) => setYears(Number(e.target.value))}>{[30, 20, 15].map((y) => <option key={y} value={y}>{y} years</option>)}</select></label></>}
      </form>
      <div className="sum" aria-live="polite">
        <p>Estimated cost to own</p>
        <strong>{usd(total)}</strong>
        <p>a month</p>
        <dl>{lines.map((l) => <div key={l.label}><dt>{l.label}{l.note && <small>{l.note}</small>}</dt><dd>{usd(l.amount)}</dd></div>)}</dl>
        {missing.length > 0 && <p className="warn">Not included yet: {missing.join(', ')}.</p>}
        <p style={{ marginTop: 14 }}><small>{RATE_YEAR} tax rates on the full price. The county sets its own value each January, so your bill can differ.</small></p>
      </div>
    </div>
  );
}
