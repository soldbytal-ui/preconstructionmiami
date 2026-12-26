import Link from 'next/link';
import Guide, { GuideSection } from '@/components/ui/Guide';
import ClosingCostCalculator from '@/components/tools/ClosingCostCalculator';
import type { Metadata } from 'next';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';
import { deedTax, titlePremium, recording, PAGES } from '@/lib/closing-costs';

// Rates live in src/lib/closing-costs.ts. Every one comes from a source listed below, checked on CHECKED.
const CHECKED = { iso: '2026-12-26', long: 'December 26, 2026' };
const URL = 'https://preconstructionmiami.net/closing-cost-calculator';
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const PRICES = [500_000, 750_000, 1_000_000, 2_000_000, 5_000_000];
const cash = (p: number, c: 'miami-dade' | 'other') => deedTax(p, c) + titlePremium(p) + recording(PAGES.deed);

const SOURCES = [
  { label: 'Florida Statutes chapter 201, 2026: deed tax (201.02), condo surtax exemption (201.031), mortgage tax (201.08)', href: 'https://flsenate.gov/Laws/Statutes/2026/Chapter201/All' },
  { label: 'Florida Department of Revenue: documentary stamp tax, including the Miami-Dade rate', href: 'https://floridarevenue.com/forms_library/current/gt800014.pdf' },
  { label: 'Florida Statutes s. 199.133, 2026: intangible tax on mortgages', href: 'https://flsenate.gov/Laws/Statutes/2026/0199.133' },
  { label: 'Florida Administrative Code 69O-186.003: title insurance rates', href: 'https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-186-003' },
  { label: 'Florida Statutes s. 28.24, 2026: recording fees', href: 'https://www.flsenate.gov/Laws/Statutes/2026/28.24' },
  { label: 'Miami-Dade Clerk: recording fees and taxes', href: 'https://www.miamidadeclerk.gov/library/county_recorder/985-Web.pdf' },
  { label: 'Condo Black Book: developer closing fees and association payments', href: 'https://www.condoblackbook.com/blog/miami-pre-construction-frequently-asked-questions' },
  { label: 'MIAMI REALTORS®: new construction due diligence checklist', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/02/New-Construction-Condominium-Due-Diligence-Checklist-Condominiums-with-21-or-More-Residential-Units.pdf' },
];

const FAQS = [
  { question: 'How much are closing costs on a $1 million condo in Miami?', answer: `Paying cash, the deed tax is ${usd(deedTax(1e6, 'miami-dade'))}, the owner’s title policy ${usd(titlePremium(1e6))} and recording about ${usd(recording(PAGES.deed))}: ${usd(cash(1e6, 'miami-dade'))} in all. A developer’s closing fee, association payments and your lawyer come on top.` },
  { question: 'Who pays the deed tax on a new condo in Miami?', answer: 'It depends on the contract. Developers usually pass it to the buyer, either as a separate charge or inside their closing fee. In a resale the seller customarily pays it.' },
  { question: 'What is a developer closing fee?', answer: 'A charge in many Miami developer contracts, set as a percentage of the price. Condo Black Book puts it at 1.7% to 2%, meant to cover transfer taxes and other closing costs. The contract says what yours includes, so ask before you add anything twice.' },
  { question: 'Is the deed tax different in Fort Lauderdale or Boca Raton?', answer: 'Yes. A condo in Miami-Dade is taxed at $0.60 per $100 of the price. In Broward, Palm Beach and every other Florida county it is $0.70.' },
  { question: 'What extra costs does a mortgage add?', answer: 'Two taxes on the loan: $0.35 per $100 in documentary stamps and 0.2% in intangible tax, so $5,500 on a $1 million loan. The lender also adds its own title policy, recording and lender charges.' },
];

export const metadata: Metadata = {
  title: { absolute: 'Miami Condo Closing Cost Calculator (Florida Rates)' },
  description: 'Work out closing costs on a new or resale condo in Miami-Dade, Broward or Palm Beach: deed tax, title insurance, mortgage taxes, recording and developer fee.',
  alternates: { canonical: URL },
  openGraph: { images: DEFAULT_OG, title: 'Miami condo closing cost calculator', description: 'Deed tax, title insurance, mortgage taxes, recording and the developer’s fee, from Florida’s published rates.', url: URL, type: 'website' },
};

export default function Page() {
  const app = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Miami condo closing cost calculator', url: URL, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'en-US', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, dateModified: CHECKED.iso, publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' } };
  const crumbs = generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Closing cost calculator', url: URL }]);
  return (
    <>
      {[app, crumbs, generateFAQSchema(FAQS)].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <Guide crumb="Closing cost calculator" eyebrow="Florida · Buyer tool" title="Miami condo closing cost calculator"
        toc={[{ id: 'calculator', label: 'Calculator' }, { id: 'examples', label: 'Costs at common prices' }, { id: 'rates', label: 'The rates we use' }, { id: 'developer-fee', label: 'The developer’s closing fee' }, { id: 'not-included', label: 'What is not included' }, { id: 'questions', label: 'Common questions' }, { id: 'sources', label: 'Sources' }]}
        note={<>What you pay at closing on top of the price, from Florida&rsquo;s published rates. Checked on {CHECKED.long}.</>}>

        <GuideSection id="calculator" title="Work out your closing costs">
          <ClosingCostCalculator />
          <p>This is an estimate, not a quote or legal advice. For a new condo we count three months of association fees (the first month plus two for the reserve), and one month for a resale. Your contract and closing statement decide. For the costs after closing, use the <Link href="/monthly-cost-calculator">monthly cost calculator</Link>.</p>
        </GuideSection>

        <GuideSection id="examples" title="Costs at common prices, paying cash">
          <p>Deed tax, owner&rsquo;s title insurance and recording a {PAGES.deed}-page deed, when the buyer pays all three:</p>
          <table className="costtable">
            <thead><tr><th>Price</th><th>Title policy</th><th>Total in Miami-Dade</th><th>Total elsewhere</th></tr></thead>
            <tbody>{PRICES.map((p) => <tr key={p}><td>{usd(p)}</td><td>{usd(titlePremium(p))}</td><td>{usd(cash(p, 'miami-dade'))}</td><td>{usd(cash(p, 'other'))}</td></tr>)}</tbody>
          </table>
        </GuideSection>

        <GuideSection id="rates" title="The rates we use">
          <ul>
            <li><strong>Deed tax:</strong> $0.60 per $100 for a condo in Miami-Dade, $0.70 per $100 in every other Florida county. The extra Miami-Dade surtax does not apply to a condo unit.</li>
            <li><strong>Owner&rsquo;s title insurance:</strong> the state sets the price. Per $1,000: $5.75 on the first $100,000, $5.00 up to $1 million, $2.50 up to $5 million, $2.25 up to $10 million and $2.00 above that.</li>
            <li><strong>Mortgage taxes:</strong> $0.35 per $100 of the loan in documentary stamps, plus 0.2% in intangible tax.</li>
            <li><strong>Lender&rsquo;s title policy:</strong> from $25 when bought together with the owner&rsquo;s policy. Lenders usually ask for paid additions.</li>
            <li><strong>Recording:</strong> $10 for the first page and $8.50 for each page after it.</li>
          </ul>
        </GuideSection>

        <GuideSection id="developer-fee" title="The developer’s closing fee">
          <p>Many developers charge a closing fee as a percentage of the price. Condo Black Book, a Miami brokerage, puts it at 1.7% to 2% and says it covers transfer taxes and other closing costs. Contracts differ, so we leave it empty until you enter yours.</p>
          <p>Check two things: the percentage, and whether it already pays the deed tax and title insurance. The developer&rsquo;s offering documents should also include a schedule of estimated closing expenses. You have <Link href="/florida-condo-buyer-rights">15 days to cancel</Link> after signing and receiving them.</p>
        </GuideSection>

        <GuideSection id="not-included" title="What is not included">
          <ul>
            <li>Your lawyer, inspection and lender&rsquo;s charges. Prices vary, so add your own quotes.</li>
            <li>Property tax and insurance paid in advance to a lender.</li>
            <li>The rest of the price itself. See how <Link href="/blog/miami-pre-construction-deposit-structure-explained">deposits are usually split</Link>.</li>
          </ul>
          <p>For a line-by-line explanation, read <Link href="/blog/miami-pre-construction-closing-costs-what-buyers-need-to-know">what buyers need to know about closing costs</Link>.</p>
        </GuideSection>

        <GuideSection id="questions" title="Common questions">
          {FAQS.map((f) => <div key={f.question}><h3>{f.question}</h3><p>{f.answer}</p></div>)}
        </GuideSection>

        <GuideSection id="sources" title="Sources">
          <ul>{SOURCES.map((s) => <li key={s.href}><a href={s.href} rel="noopener" target="_blank">{s.label}</a></li>)}</ul>
          <p>Ask a Florida real estate lawyer to check your own figures. <Link href="/new-condos">Browse new condo projects</Link>.</p>
        </GuideSection>
      </Guide>
    </>
  );
}
