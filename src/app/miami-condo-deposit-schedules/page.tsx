import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { onHold } from '@/lib/on-hold';
import { DEPOSITS, beforeClosing, toSign } from '@/lib/deposits';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';

// Every plan comes from src/lib/deposits.ts, each with its source and date.
export const revalidate = 21600;
const BASE = 'https://preconstructionmiami.net', URL = `${BASE}/miami-condo-deposit-schedules`;
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const GROUPS = [{ id: 'up-to-30', t: '30% or less before closing', is: (n: number) => n <= 30 }, { id: '31-to-40', t: '35% to 40% before closing', is: (n: number) => n > 30 && n <= 40 }, { id: '50', t: '50% before closing', is: (n: number) => n > 40 }];

async function load() {
  const { data, error } = await supabase.from('projects').select(CARD_COLUMNS);
  throwIfOutage(error);
  return ((data as any[]) || []).filter((p) => DEPOSITS[p.slug] && p.status !== 'COMPLETED' && !p.soldOut && !onHold(p))
    .map((p) => ({ ...p, d: DEPOSITS[p.slug], before: beforeClosing(DEPOSITS[p.slug]) })).sort((a, b) => a.before - b.before || a.name.localeCompare(b.name));
}

export async function generateMetadata(): Promise<Metadata> {
  const n = (await load()).length, title = `Miami Condo Deposit Schedules: ${n} Projects`;
  const description = `What ${n} new Miami and South Florida condos ask you to pay before closing, and when: each step of the deposit plan, the amount in dollars, and the source.`;
  return { title: { absolute: title }, description, alternates: { canonical: URL }, openGraph: { title, description, url: URL, images: DEFAULT_OG, type: 'website' }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function DepositSchedulesPage() {
  const rows = await load();
  if (!rows.length) return null;
  const count = (f: (n: number) => boolean) => rows.filter((r) => f(r.before)).length, low = rows[0].before, high = rows[rows.length - 1].before;
  const tally = new Map<number, number>(); for (const r of rows) tally.set(r.before, (tally.get(r.before) || 0) + 1);
  const [usual, usualN] = [...tally].sort((a, b) => b[1] - a[1])[0];
  const names = (ps: any[]) => ps.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const least = rows.filter((r) => r.before === low);
  const faqs = [
    { question: 'How much deposit do you pay on a new Miami condo?', answer: `Of the ${rows.length} plans on this page, the total before closing runs from ${low}% to ${high}% of the price. ${usual}% is the most common, in ${usualN} of them. The rest is due at closing.` },
    { question: 'Which new Miami condos ask for the smallest deposit?', answer: `Of the plans we have found, ${names(least)} ask for the least before closing, at ${low}% of the price. Plans change, so ask for the current one in writing.` },
    { question: 'What if construction has already started when I buy?', answer: 'Some steps in the plan may already have passed. Ask whether those payments are due when you sign. A building that has reached its full height can ask for most of the deposit at contract.' },
    { question: 'Is my deposit protected?', answer: 'Under Florida Statutes 718.202, the first 10% of the price stays in escrow while the building is unfinished. The developer may use money above 10% for construction, but only once construction has begun and only if the contract says so in bold type.' },
  ];
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'New Miami condos with a published deposit schedule', numberOfItems: rows.length, itemListElement: rows.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${BASE}/properties/${p.slug}` })) };
  return (
    <>
      {[generateBreadcrumbSchema([{ name: 'Home', url: BASE }, { name: 'New condos', url: `${BASE}/new-condos` }, { name: 'Deposit schedules', url: URL }]), itemList, generateFAQSchema(faqs)].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <div className="g page pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/new-condos">New condos</Link> / Deposit schedules</nav>
          <header className="intro"><div>
            <h1>Miami condo deposit schedules</h1>
            <p>You pay for a new condo in steps while it is being built. Here are the published plans for {rows.length} projects in Miami and South Florida: what falls due, when, and how much that is at the starting price.</p>
            <p>Most of these plans come from brokers, not from the developers themselves, and they change between sales releases. Your contract decides. Ask for the current plan in writing before you reserve.</p>
          </div></header>
          <dl className="stats">
            <div><dt>Projects with a published plan</dt><dd>{rows.length}</dd></div>
            <div><dt>Most common total before closing</dt><dd>{usual}%</dd></div>
            <div><dt>Ask for 30% or less</dt><dd>{count((n) => n <= 30)}</dd></div>
            <div><dt>Ask for 50%</dt><dd>{count((n) => n === 50)}</dd></div>
          </dl>
          {GROUPS.map((g) => { const ps = rows.filter((r) => g.is(r.before)); return ps.length ? (
            <section className="gblock" id={g.id} key={g.id}>
              <div className="sectitle"><div><h2>{g.t}</h2></div></div>
              <div className="overflow" tabIndex={0} role="region" aria-label={g.t}>
                <table className="datatable">
                  <thead><tr><th scope="col">Building</th><th scope="col">Before closing</th><th scope="col">What is due, and when</th><th scope="col">Price from</th><th scope="col">To sign, at that price</th><th scope="col">Before closing, at that price</th><th scope="col">Source</th></tr></thead>
                  <tbody>{ps.map((p) => (
                    <tr key={p.slug}>
                      <th scope="row"><Link href={`/properties/${p.slug}#price`}>{p.name}</Link></th>
                      <td>{p.before}%</td>
                      <td><div className="min-w-[230px]">{p.d.plan.map(([n, w]: [number, string], i: number) => <span key={i} className="block">{n}% {/^(January|Early 2026|Third)/.test(w) ? `in ${w}` : w.charAt(0).toLowerCase() + w.slice(1)}</span>)}</div></td>
                      <td>{p.priceMin ? usd(p.priceMin) : 'Not published'}</td>
                      <td>{p.priceMin && toSign(p.d) ? usd((p.priceMin * toSign(p.d)) / 100) : ''}</td>
                      <td>{p.priceMin ? usd((p.priceMin * p.before) / 100) : ''}</td>
                      <td><a href={p.d.url} target="_blank" rel="noopener nofollow">{p.d.src}</a>, {p.d.date}{p.d.note ? `. ${p.d.note}` : ''}</td>
                    </tr>))}</tbody>
                </table>
              </div>
            </section>) : null; })}
          <p>“To sign” adds the reservation and contract payments. Dollar amounts use the lowest starting price we have a source for, so a larger home costs more at every step. Closing costs come on top, at the end.</p>
          <section className="gblock" id="faq">
            <div className="sectitle"><div><h2>Questions about deposits</h2></div></div>
            <div className="max-w-[760px] space-y-6">{faqs.map((f) => <div key={f.question}><h3>{f.question}</h3><div>{f.answer}</div></div>)}</div>
          </section>
          <section className="gblock" id="more">
            <div className="sectitle"><div><h2>Before you sign</h2></div></div>
            <div className="chips">
              <Link href="/florida-condo-buyer-rights">Your right to cancel</Link>
              <Link href="/florida-condo-buyer-rights#late-or-cancelled">If the building is late or cancelled</Link>
              <Link href="/blog/miami-pre-construction-deposit-structure-explained">How deposits work</Link>
              <Link href="/closing-cost-calculator">Closing cost calculator</Link>
              <Link href="/compare">Compare condos</Link>
              <Link href="/contact-us">Ask for a current plan</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
