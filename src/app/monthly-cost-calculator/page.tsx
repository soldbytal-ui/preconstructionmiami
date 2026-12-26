import Link from 'next/link';
import Guide, { GuideSection } from '@/components/ui/Guide';
import MonthlyCostCalculator from '@/components/tools/MonthlyCostCalculator';
import type { Metadata } from 'next';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';
import { CITY_TAX, RATE_YEAR, yearlyTax, type CityKey } from '@/lib/property-tax';

// Rates live in src/lib/property-tax.ts. Every one comes from a source listed below, checked on CHECKED.
const CHECKED = { iso: '2026-12-26', long: 'December 26, 2026' };
const URL = 'https://preconstructionmiami.net/monthly-cost-calculator';
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const CITIES = (Object.keys(CITY_TAX) as CityKey[]).sort((a, b) => CITY_TAX[a].mills - CITY_TAX[b].mills);
const pct = (k: CityKey) => `${(CITY_TAX[k].mills / 10).toFixed(2)}%`;
const LOW = CITIES[0], HIGH = CITIES[CITIES.length - 1];

const SOURCES = [
  { label: 'Miami-Dade Property Appraiser: 2026 adopted millage rates', href: 'https://www.miamidadepa.gov/resources-pa/library/reports/millage/2026-adopted-millage-chart.pdf' },
  { label: 'Broward County Property Appraiser: 2026 millage rates', href: 'https://bcpa.net/millage.asp' },
  { label: 'Palm Beach County Property Appraiser: 2026 final millage rates', href: 'https://pbcpao.gov/pdf/taxroll/2026%20Final%20vs%20Proposed%20Millage%20Rates.pdf' },
  { label: 'Miami-Dade Tax Collector: discounts for early payment', href: 'https://www.mdctaxcollector.gov/discounts-for-early-payment' },
  { label: 'Florida Department of Revenue bulletin 26-21: Amendment 3, homestead exemption and assessment cap', href: 'https://floridarevenue.com/property/Documents/PTO_BUL_26-21.pdf' },
  { label: 'Troutman Pepper Locke: what Amendment 3 changes, including school taxes and new residents', href: 'https://www.troutman.com/insights/floridas-amendment-3-passes-what-it-means-for-local-governments-bond-issuers-and-investors/' },
];

const FAQS = [
  { question: 'How much is property tax on a $1 million condo in Miami?', answer: `About ${usd(yearlyTax(1e6, 'miami'))} a year in the City of Miami at the ${RATE_YEAR} rate, if the county values the condo at the full price and it is not your main home. In Miami Beach it is about ${usd(yearlyTax(1e6, 'miami-beach'))}.` },
  { question: 'Which South Florida city has the lowest condo property tax?', answer: `Of the cities where we list new condos, ${CITY_TAX[LOW].name} has the lowest ${RATE_YEAR} rate, ${pct(LOW)} of taxable value. ${CITY_TAX[HIGH].name} has the highest, ${pct(HIGH)}.` },
  { question: 'Does a second home or rental get the homestead exemption?', answer: 'No. The exemption is only for your permanent home in Florida. For other property, yearly increases in assessed value are limited instead: to 5% from 2027, down from 10%. That limit does not cover school taxes.' },
  { question: 'What did Florida’s Amendment 3 change?', answer: 'Voters passed it on November 3, 2026. For a permanent home, up to $150,000 of value is exempt from non-school property taxes in 2027 and up to $250,000 in 2028. People who were not Florida residents on December 31, 2026 start at up to $50,000 and reach the larger amount in their fifth year. The school exemption stays at up to $25,000.' },
];

export const metadata: Metadata = {
  title: { absolute: 'Miami Condo Monthly Cost & Property Tax Calculator' },
  description: `What a new condo costs each month in Miami, Fort Lauderdale or Palm Beach: ${RATE_YEAR} property tax by city, association fee, insurance and mortgage.`,
  alternates: { canonical: URL },
  openGraph: { images: DEFAULT_OG, title: 'Miami condo monthly cost calculator', description: `${RATE_YEAR} property tax rates for 20 South Florida cities, plus association fee, insurance and mortgage.`, url: URL, type: 'website' },
};

export default function Page() {
  const app = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Miami condo monthly cost calculator', url: URL, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'en-US', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, dateModified: CHECKED.iso, publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' } };
  const crumbs = generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Monthly cost calculator', url: URL }]);
  return (
    <>
      {[app, crumbs, generateFAQSchema(FAQS)].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <Guide crumb="Monthly cost calculator" eyebrow="South Florida · Buyer tool" title="What a Miami condo costs each month"
        toc={[{ id: 'calculator', label: 'Calculator' }, { id: 'tax-by-city', label: 'Property tax by city' }, { id: 'homestead', label: 'If it is your main home' }, { id: 'not-exact', label: 'Why your bill can differ' }, { id: 'questions', label: 'Common questions' }, { id: 'sources', label: 'Sources' }]}
        note={<>Property tax, association fee, insurance and mortgage in one figure, with each city&rsquo;s {RATE_YEAR} tax rate. Checked on {CHECKED.long}.</>}>

        <GuideSection id="calculator" title="Work out your monthly cost">
          <MonthlyCostCalculator />
          <p>This is an estimate, not tax or lending advice. We leave the association fee, insurance and interest rate empty because they depend on the building and on you. For the one-time costs, use the <Link href="/closing-cost-calculator">closing cost calculator</Link>.</p>
        </GuideSection>

        <GuideSection id="tax-by-city" title={`Property tax by city, ${RATE_YEAR}`}>
          <p>Lowest to highest. The last column is the yearly tax on a condo valued at $1 million that is not your main home.</p>
          <table className="costtable">
            <thead><tr><th>City</th><th>County</th><th>Rate</th><th>Tax on $1M</th></tr></thead>
            <tbody>{CITIES.map((k) => <tr key={k}><td>{CITY_TAX[k].name}</td><td>{CITY_TAX[k].county}</td><td>{pct(k)}</td><td>{usd(yearlyTax(1e6, k))}</td></tr>)}</tbody>
          </table>
          <p>Some addresses pay a little more:</p>
          <ul>{CITIES.filter((k) => 'note' in CITY_TAX[k]).map((k) => <li key={k}><strong>{CITY_TAX[k].name}:</strong> {(CITY_TAX[k] as { note?: string }).note}.</li>)}</ul>
          <p>The figures in this list are in mills, the unit on the tax bill: 1 mill is $1 for every $1,000 of taxable value.</p>
        </GuideSection>

        <GuideSection id="homestead" title="If it is your main home">
          <p>Florida cuts the tax on a permanent home. Voters raised that exemption on November 3, 2026, with Amendment 3:</p>
          <ul>
            <li><strong>2027:</strong> up to $150,000 of value is exempt from everything except school taxes.</li>
            <li><strong>2028:</strong> up to $250,000, then adjusted for inflation.</li>
            <li><strong>School taxes:</strong> the exemption stays at up to $25,000.</li>
            <li><strong>New to Florida:</strong> if you were not a resident on December 31, 2026, you start at up to $50,000 and reach the larger amount in your fifth year.</li>
          </ul>
          <p>The calculator uses the 2027 amounts. A second home or a rental gets no exemption.</p>
        </GuideSection>

        <GuideSection id="not-exact" title="Why your bill can differ">
          <ul>
            <li>The county values your condo itself, as of January 1. That value may not match the price you paid.</li>
            <li>Rates are set again every autumn. A building finishing in 2028 will be taxed at later rates.</li>
            <li>Paying early is cheaper: in Miami-Dade the discount is 4% in November, 3% in December, 2% in January and 1% in February.</li>
            <li>Some districts add flat charges that are not based on value.</li>
            <li>The previous owner&rsquo;s bill, or the land&rsquo;s bill before the building was finished, says little about yours.</li>
          </ul>
        </GuideSection>

        <GuideSection id="questions" title="Common questions">
          {FAQS.map((f) => <div key={f.question}><h3>{f.question}</h3><p>{f.answer}</p></div>)}
        </GuideSection>

        <GuideSection id="sources" title="Sources">
          <ul>{SOURCES.map((s) => <li key={s.href}><a href={s.href} rel="noopener" target="_blank">{s.label}</a></li>)}</ul>
          <p>Next: <Link href="/new-condos">browse new condo projects</Link> or read about <Link href="/blog/miami-condo-hoa-fees-what-pre-construction-buyers-should-know">association fees</Link>.</p>
        </GuideSection>
      </Guide>
    </>
  );
}
