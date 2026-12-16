import Link from 'next/link';
import type { Metadata } from 'next';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';

// A buyer's guide to the 15-day right to cancel and deposit escrow rules for new Florida condos.
// Every statement below comes from the 2026 Florida Statutes sections listed under Sources, checked on CHECKED.
const CHECKED = { iso: '2026-12-15', long: 'December 15, 2026' };
const URL = 'https://preconstructionmiami.net/florida-condo-buyer-rights';

const SOURCES = [
  { label: 'Florida Statutes s. 718.503 (developer disclosure; voidability), 2026', href: 'https://www.flsenate.gov/Laws/Statutes/2026/718.503' },
  { label: 'Florida Statutes s. 718.202 (sales and reservation deposits), 2026', href: 'https://www.flsenate.gov/Laws/Statutes/2026/718.202' },
];

const FAQS = [
  {
    question: 'Can I cancel a pre-construction condo contract in Florida?',
    answer: 'Yes, within a set window. A contract with a developer for a residential condo unit can be voided by the buyer by written notice of intent to cancel within 15 days after the buyer signs it and receives all the documents the developer must provide under section 718.503 of the Florida Statutes. The right ends at closing, and any waiver of it has no effect.',
  },
  {
    question: 'What if the developer changes the project after I sign?',
    answer: 'If the developer sends an amendment that materially alters or modifies the offering in a way that is adverse to the buyer, the buyer may void the contract by written notice within 15 days after receiving that amendment. Higher costs than the estimated budget figures do not count as a material adverse change.',
  },
  {
    question: 'Is my deposit on a new Florida condo protected?',
    answer: 'Before construction is substantially complete, payments up to 10 percent of the price must go into an escrow account held by an escrow agent independent of the developer. Payments above 10 percent go into a special escrow account; the developer may use them for actual construction costs only if the contract says so in a bold legend, and never for sales commissions, marketing, loan costs, attorney fees or insurance.',
  },
  {
    question: 'Is a reservation deposit refundable?',
    answer: 'Yes. Reservation deposits must be paid to an escrow agent, and on written request by the prospective buyer they must be refunded in full, immediately and without qualification. Once a purchase contract is signed, the deposit falls under the ordinary contract deposit rules instead.',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'Florida Condo Buyer Rights: 15-Day Cancel & Deposits' },
  description: 'The 15-day right to cancel a new Florida condo contract and how deposits must be held in escrow, explained from Florida Statutes 718.503 and 718.202.',
  alternates: { canonical: URL },
  openGraph: {
    images: DEFAULT_OG,
    title: 'Florida pre-construction condo buyer rights: 15-day cancel and deposit escrow',
    description: 'What the Florida Condominium Act says about cancelling a developer contract and protecting your deposit.',
    url: URL,
    type: 'article',
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-text-primary">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-text-muted">{children}</div>
    </section>
  );
}

export default function Page() {
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Florida pre-construction condo buyer rights: the 15-day right to cancel and deposit escrow',
    url: URL,
    datePublished: CHECKED.iso,
    dateModified: CHECKED.iso,
    inLanguage: 'en-US',
    author: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net/about' },
    image: 'https://preconstructionmiami.net/og-image.png',
    publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' },
    citation: SOURCES.map((s) => s.href),
    about: ['Florida Condominium Act', 'Condominium deposit escrow', 'Right to cancel a condo contract'],
  };
  const crumbs = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Florida condo buyer rights', url: URL },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(FAQS)) }} />

      <article className="mx-auto max-w-3xl px-4 pt-24 pb-12 sm:px-6">
        <nav className="text-sm text-text-muted"><Link href="/" className="hover:underline">Home</Link> / Florida condo buyer rights</nav>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-text-primary sm:text-4xl">Buying a new Florida condo: your 15-day right to cancel and how your deposit is protected</h1>
        <p className="mt-3 text-sm text-text-muted">Checked against the 2026 Florida Statutes on {CHECKED.long}. This is a plain-English summary, not legal advice.</p>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <p className="leading-relaxed text-text-primary">
            <strong>In short:</strong> when you sign a contract with a developer for a new condo in Florida, you can cancel it by written notice within
            <strong> 15 days</strong> after signing and receiving the developer&rsquo;s required documents, and again within 15 days of any amendment that changes the offering
            against you. While the building is unfinished, your deposit up to <strong>10%</strong> of the price must sit in escrow with an agent independent of the developer; money above 10% may be spent on
            construction only if your contract says so in bold.
          </p>
        </div>

        <Section title="The 15-day right to cancel">
          <p>Section 718.503 of the Florida Statutes requires every developer contract for a residential condo unit (or a lease of more than five years) to carry a legend in conspicuous type saying the buyer may void it. The buyer can do so by delivering written notice of the intention to cancel:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>within 15 days after the buyer signs the contract and receives all the items the developer must deliver under section 718.503; and</li>
            <li>within 15 days after receiving from the developer any amendment that materially alters or modifies the offering in a way that is adverse to the buyer.</li>
          </ul>
          <p>The law adds that any waiver of these rights has no effect, that the buyer may extend closing by up to 15 days after receiving all the required items, and that the right to void the contract ends at closing.</p>
          <p>Budget figures in the developer&rsquo;s documents are estimates only. If actual costs turn out higher, that alone is not a material adverse change.</p>
          <p>The contract&rsquo;s first page must also warn that oral representations cannot be relied upon: what counts is the contract and the documents the developer is required to provide. The contract must name the escrow agent and give its address.</p>
        </Section>

        <Section title="How deposits must be held">
          <p>Section 718.202 sets out what happens to the money you pay before closing when the building is not yet substantially complete:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Up to 10% of the price:</strong> paid into an escrow account. The escrow agent gives you a receipt on request.</li>
            <li><strong>Above 10%:</strong> held in a special escrow account and not used by the developer before closing, unless the contract allows it. If it does, the developer may withdraw it once construction has begun, for actual construction and development costs only.</li>
            <li><strong>Never allowed:</strong> using those advance payments for salespeople&rsquo;s salaries, commissions or expenses, advertising and marketing, loan fees and interest, attorney fees, accounting fees or insurance.</li>
            <li><strong>The warning you should see:</strong> a contract that lets the developer use payments for construction must print, in bold on the first page and just above your signature: &ldquo;Any payment in excess of 10 percent of the purchase price made to developer prior to closing pursuant to this contract may be used for construction purposes by the developer.&rdquo;</li>
          </ul>
          <p>The escrow agent must be independent of the developer and must be a bank, a savings and loan association, a Florida Bar attorney, a licensed Florida real estate broker, an authorised title insurer, or a lender with a net worth over $5 million.</p>
          <p>If the buyer properly ends the contract under its terms or the law, the escrowed money goes back to the buyer with any interest earned. If the buyer defaults, it goes to the developer. If the developer fails to follow these escrow rules, the buyer can void the contract and get back everything paid, with interest, and a developer who wilfully breaks them commits a third-degree felony.</p>
        </Section>

        <Section title="Reservation deposits">
          <p>Many Miami projects take a reservation before contracts are ready. Under section 718.202, reservation deposits must also be paid to an escrow agent, and on the prospective buyer&rsquo;s written request they must be refunded in full, immediately and without qualification. Once you sign a purchase contract, that money becomes a contract deposit and the rules above apply.</p>
        </Section>

        <Section title="What to do before you sign">
          <ul className="list-disc space-y-1 pl-5">
            <li>Note the date you sign and the date you receive the full set of developer documents: the law counts the 15 days from signing and receiving all of them, so keep a record of both.</li>
            <li>Find the escrow agent&rsquo;s name in the contract and check it is not the developer or a company tied to it.</li>
            <li>Look for the bold &ldquo;may be used for construction purposes&rdquo; legend, so you know whether payments above 10% can be spent before closing.</li>
            <li>Keep copies of every amendment the developer sends, with the date you received it.</li>
            <li>Read how deposit schedules usually work in our <Link href="/blog/miami-pre-construction-deposit-structure-explained" className="underline text-text-primary">guide to Miami deposit structures</Link>, and what to ask about the finished building in our <Link href="/florida-condo-safety-law" className="underline text-text-primary">Florida condo safety law</Link> guide.</li>
          </ul>
        </Section>

        <Section title="Common questions">
          {FAQS.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold text-text-primary">{f.question}</h3>
              <p className="mt-1">{f.answer}</p>
            </div>
          ))}
        </Section>

        <Section title="Sources">
          <ul className="list-disc space-y-1 pl-5">
            {SOURCES.map((s) => (
              <li key={s.href}><a className="underline text-text-primary" href={s.href} rel="noopener" target="_blank">{s.label}</a></li>
            ))}
          </ul>
          <p className="text-sm">Laws change; read your own contract and ask a Florida real estate attorney before relying on a deadline. <Link href="/new-condos" className="underline text-text-primary">Browse new condo projects</Link>.</p>
        </Section>
      </article>
    </>
  );
}
