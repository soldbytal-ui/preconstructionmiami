import Link from 'next/link';
import type { Metadata } from 'next';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';

// A buyer's guide to Florida's condo safety rules. Every statement below comes from the
// Florida DBPR pages listed under Sources, checked on the date in CHECKED.
const CHECKED = { iso: '2026-12-09', long: 'December 9, 2026' };
const URL = 'https://preconstructionmiami.net/florida-condo-safety-law';

const SOURCES = [
  { label: 'DBPR: Inspections (milestone inspections and SIRS)', href: 'https://condos.myfloridalicense.com/inspections/' },
  { label: 'DBPR: Frequently asked questions', href: 'https://condos.myfloridalicense.com/faqs/' },
  { label: 'DBPR: SIRS reporting and database', href: 'https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/condominiums-and-cooperatives-sirs-reporting/' },
  { label: 'Florida Statutes s. 553.899 (milestone inspections)', href: 'http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.899.html' },
  { label: 'HB 913 (2025), enrolled text', href: 'https://www.flsenate.gov/Session/Bill/2025/913/BillText/er/PDF' },
  { label: 'Miami-Dade County: building recertification search', href: 'https://www.miamidade.gov/Apps/RER/carbr/Home/Recert' },
];

const FAQS = [
  {
    question: 'Which Florida condo buildings need a milestone inspection?',
    answer: 'Every residential condominium or cooperative building that is three or more habitable stories tall. The first inspection is due when the building turns 30, or 25 if the local building department decides local conditions require it, and then every 10 years. A building’s age counts from the date its certificate of occupancy was issued.',
  },
  {
    question: 'What is a SIRS?',
    answer: 'A structural integrity reserve study: a reserve study, based on a visual inspection, that sets how much the association must save each year to repair and replace eight structural items: roof, structure, fireproofing and fire protection, plumbing, electrical, waterproofing and exterior painting, windows and exterior doors, and other structural items over the state’s cost threshold. Associations with buildings of three or more habitable stories must have one at least every 10 years.',
  },
  {
    question: 'Can a condo association still waive its reserves?',
    answer: 'Not for SIRS items in a budget adopted on or after January 1, 2025. Associations whose budget was adopted on or before December 31, 2024 could vote to waive or reduce them, but must fund SIRS reserves according to the study from January 1, 2026.',
  },
  {
    question: 'What does this mean for someone buying a pre-construction condo?',
    answer: 'A new tower’s first milestone inspection falls 30 years after its certificate of occupancy (25 where the local department requires it), and its association must fund structural reserves according to its SIRS. Inspection reports and reserve studies are part of the association’s official records and must be provided to prospective buyers, so ask for the proposed budget and how reserves are funded before you sign.',
  },
];

export const metadata: Metadata = {
  title: 'Florida Condo Safety Law Explained',
  description: 'Florida’s milestone inspections and structural integrity reserve studies explained for condo buyers, with deadlines and sources from the state DBPR.',
  alternates: { canonical: URL },
  openGraph: {
    images: DEFAULT_OG,
    title: 'Florida condo safety law: what buyers need to know',
    description: 'Milestone inspections, SIRS reserve studies and deadlines, from the state’s own pages.',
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
    headline: 'Florida condo safety law: milestone inspections and SIRS, explained for buyers',
    url: URL,
    datePublished: CHECKED.iso,
    dateModified: CHECKED.iso,
    inLanguage: 'en-US',
    author: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net/about' },
    image: 'https://preconstructionmiami.net/og-image.png',
    publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' },
    citation: SOURCES.map((s) => s.href),
    about: ['Milestone inspection', 'Structural integrity reserve study', 'Florida condominium law'],
  };
  const crumbs = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Florida condo safety law', url: URL },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(FAQS)) }} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav className="text-sm text-text-muted"><Link href="/" className="hover:underline">Home</Link> / Florida condo safety law</nav>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-text-primary sm:text-4xl">Florida condo safety law: inspections and reserves, explained for buyers</h1>
        <p className="mt-3 text-sm text-text-muted">Checked against the state’s pages on {CHECKED.long}. This is a plain-English summary, not legal advice.</p>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <p className="leading-relaxed text-text-primary">
            <strong>In short:</strong> since the 2022 reforms (Senate Bill 4-D), every Florida condo building of three or more habitable storeys must have a
            structural <strong>milestone inspection</strong> at 30 years old (25 where the local building department requires it) and every 10 years after,
            and its association must have a <strong>structural integrity reserve study (SIRS)</strong> at least every 10 years and save money according to it.
            Reserves for those structural items can no longer be waived in budgets adopted from January 1, 2025.
          </p>
        </div>

        <Section title="Milestone inspections">
          <p>Who needs one: all residential condominium and cooperative buildings, including mixed-ownership buildings, that are three or more habitable stories tall.</p>
          <p>When: at 30 years of age and every 10 years after, or at 25 years and every 10 years after if the local enforcement agency (usually the city or county building department) decides local circumstances require it. Age counts from the date the certificate of occupancy was issued.</p>
          <p>How it works: a licensed architect or engineer does a visual assessment (phase 1). Only if it finds substantial structural deterioration does a phase 2 follow, which can include destructive testing and sets out the repairs. Repairs found in phase 2 must begin within 365 days of the report, unless the local government sets an earlier date.</p>
          <p>What owners get: the association must give every unit owner the inspector’s summary within 45 days of receiving the report, post it in the building, and publish the full report on its website if it is required to have one.</p>
        </Section>

        <Section title="Structural integrity reserve studies (SIRS)">
          <p>A SIRS is a reserve study, built on a visual inspection, of eight structural items: the roof, structural systems, fireproofing and fire protection, plumbing, electrical systems, waterproofing and exterior painting, windows and exterior doors, and other items over the state’s cost threshold (set at $25,000 and adjusted yearly for inflation) that affect structural integrity. It sets a yearly savings schedule so the reserve account never runs dry.</p>
          <p>Who and how often: residential condominium associations, for each building three or more stories tall, at least every 10 years after the condominium was created. It must be done or verified by a licensed engineer or architect, or a certified reserve specialist or professional reserve analyst.</p>
          <p>Deadlines: owner-controlled associations that existed on or before July 1, 2022 had to complete a SIRS by December 31, 2025 (the date set by HB 913 in 2025). An association whose milestone inspection is due on or before December 31, 2026 may do both together, but the SIRS may not be later than that date.</p>
          <p>Reporting: within 45 days of finishing a SIRS, the association must tell owners it is available and report it to the state Division of Condominiums, which lists completed studies in a public <a className="underline text-text-primary" href="https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/condominiums-and-cooperatives-sirs-reporting/" rel="noopener" target="_blank">SIRS reporting database</a>.</p>
          <p>Funding: budgets adopted on or after January 1, 2025 may not waive SIRS reserves. Associations with a budget adopted on or before December 31, 2024 could vote to waive or reduce them, but must fund them according to the study from January 1, 2026. Where reserves fall short, the association may need special assessments, a loan or a line of credit.</p>
        </Section>

        <Section title="What it means if you are buying">
          <p><strong>A pre-construction condo</strong> starts the clock fresh: its first milestone inspection falls 30 years after the certificate of occupancy (25 where the local department requires it). Its association still has to fund structural reserves according to its SIRS, so those reserves are part of the monthly fees from the start.</p>
          <p><strong>A resale condo</strong> may be in the middle of inspections, repairs or new reserve funding. Inspection reports and reserve studies are part of the association’s official records and must be given to prospective buyers.</p>
          <p>Questions worth asking before you sign:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>When is (or was) the building’s milestone inspection due, and did phase 1 lead to a phase 2?</li>
            <li>When was the last SIRS done, and does the budget fund reserves at the level it recommends?</li>
            <li>Are any special assessments, loans or lines of credit planned to meet the funding schedule?</li>
            <li>For a new building, what reserve contribution is in the proposed budget in the developer’s documents?</li>
          </ul>
          <p>
            In Miami-Dade, the county’s <a className="underline text-text-primary" href="https://www.miamidade.gov/Apps/RER/carbr/Home/Recert" rel="noopener" target="_blank">recertification search</a> shows a building’s inspection status.
            Each of our <Link href="/buildings" className="underline text-text-primary">existing building profiles</Link> links to these records.
          </p>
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
          <p className="text-sm">Rules change; check the state’s pages or ask a Florida real estate attorney before relying on a deadline.</p>
        </Section>
      </article>
    </>
  );
}
