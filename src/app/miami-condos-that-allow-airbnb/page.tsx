import Link from 'next/link';
import type { Metadata } from 'next';
import RentalPolicyTables from '@/components/rentals/RentalPolicyTables';
import { rentalBuildings, rentalSources, rentalChecked, ruleSummary, type RentalCategory } from '@/lib/rentalPolicies';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';

const URL = 'https://preconstructionmiami.net/miami-condos-that-allow-airbnb';
const TITLE = 'Miami Condos That Allow Airbnb, Monthly and 6-Month Rentals';
const DESC = 'Miami condo buildings grouped by the shortest lease they allow: nightly stays, 30-day minimum and 6-month minimum, with the source for every building.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
};

const SECTIONS: { id: RentalCategory; title: string; nav: string; blurb: string }[] = [
  { id: 'short-term', nav: 'Nightly stays', title: 'Buildings that allow nightly and short stays',
    blurb: 'The buildings Airbnb and other short-stay hosts look for. Many are condo-hotels or new towers sold with short stays written into their documents; in some, short stays run through the building’s own hotel program.' },
  { id: 'monthly', nav: '30-day minimum', title: 'Buildings with a 30-day minimum',
    blurb: 'Month-to-month renting: a lease must run at least 30 days, usually up to 12 times a year. Some buildings cap the number of leases lower, shown on each row.' },
  { id: 'six-month', nav: '6-month minimum', title: 'Buildings with a 6-month minimum',
    blurb: 'Seasonal renting: a lease must run at least six months, so a unit can be let once or twice a year.' },
  { id: 'three-month', nav: '3 to 4 months', title: 'Buildings with a 3 to 4 month minimum',
    blurb: 'Between the two: a lease must run at least three or four months, usually up to three or four times a year.' },
  { id: 'disputed', nav: 'Sources disagree', title: 'Buildings where the sources disagree',
    blurb: 'Published lists give different rules for these buildings, so we have not placed them in a group. Ask the association which rule is current.' },
];

const FAQ = [
  { q: 'Which Miami condos allow Airbnb?',
    a: (n: Record<string, number>) => `Published building lists agree on ${n['short-term']} Miami-area condo buildings that allow nightly or short stays, most of them in Downtown Miami, Brickell, South Beach and Mid-Beach. They include condo-hotels and new towers sold with short stays written into their documents. The full list, with a source for each building, is on this page.` },
  { q: 'What does a 30-day minimum mean?',
    a: () => 'The building’s rules require every lease to run at least 30 days. Where the rules also allow 12 leases a year, an owner can rent month to month all year. Some buildings set a lower number of leases a year, which limits how often the unit can change tenants.' },
  { q: 'Does a building allowing short stays make Airbnb legal there?',
    a: () => 'Not on its own. A building’s rules are one layer; the city’s zoning and licensing rules for short-term rentals are another, and they vary by city and by district. Check both with the association and the city before you buy to rent.' },
  { q: 'Why are 12-month buildings not listed?',
    a: () => 'A 12-month minimum is the standard rule in most Miami condo associations, so a list of them would be a list of most buildings. This page covers the buildings that allow something shorter.' },
  { q: 'How current is this list?',
    a: () => 'Associations can change their rental rules by vote, and new buildings sometimes change theirs between sales launch and opening. Each row names where the rule was published. Treat the list as a starting point and confirm the rule in the building’s current documents.' },
];

export default function RentalPolicyPage() {
  const rows = rentalBuildings.map((b) => ({ ...b, summary: ruleSummary(b) }));
  const count = rows.reduce<Record<string, number>>((m, r) => ({ ...m, [r.category]: (m[r.category] || 0) + 1 }), {});
  const checked = new Date(rentalChecked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const faq = FAQ.map((f) => ({ q: f.q, a: f.a(count) }));

  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const listSchema = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Miami condo buildings that allow nightly and short stays',
    itemListElement: rows.filter((r) => r.category === 'short-term').slice(0, 50).map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.name, ...(r.href ? { url: `https://preconstructionmiami.net${r.href}` } : {}) })),
  };

  return (
    <main className="pt-24 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Condos that allow Airbnb', url: URL }])) }} />

      <header className="container-main mb-8">
        <h1 className="max-w-4xl text-4xl md:text-6xl font-semibold tracking-tight leading-[1.04] text-text-primary">Miami condos by the shortest lease they allow</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-muted">
          {count['short-term']} buildings allow nightly stays, {count['monthly']} set a 30-day minimum and {count['six-month']} set a 6-month minimum.
          A further {count['three-month']} sit at three to four months. Each building is listed with where its rule was published. Last checked {checked}.
        </p>
        <nav aria-label="Jump to a group" className="mt-6 flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-text-primary hover:bg-border/40">
              {s.nav} <span className="text-text-muted">{count[s.id] || 0}</span>
            </a>
          ))}
        </nav>
        <p className="mt-6 max-w-3xl rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-text-muted">
          <strong className="text-text-primary">Before you rely on this:</strong> these rules come from published lists and building profiles, not from each association&rsquo;s documents, and associations can change them. A building allowing short stays does not by itself make them legal there; city zoning and licensing rules also apply. Confirm the current rule with the association and the city before buying.
        </p>
      </header>

      <div className="container-main">
        <RentalPolicyTables rows={rows} sections={SECTIONS} sources={rentalSources} />

        <section className="mt-20 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary">Questions buyers ask</h2>
          <dl className="mt-6 space-y-6">
            {faq.map((f) => (
              <div key={f.q}>
                <dt className="font-medium text-text-primary">{f.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary">How this list was put together</h2>
          <p className="mt-3 leading-relaxed text-text-muted">
            We compared building-by-building rental rules published by the sources below and kept Miami-Dade buildings only. A building is placed in a group when every source that covers it gives the same minimum stay; where they differ it is listed under &ldquo;Sources disagree&rdquo; with each claim. Buildings with a 12-month minimum, and buildings the sources mark as unconfirmed, are left out.
          </p>
          <ul className="mt-4 space-y-2 text-text-muted">
            {Object.values(rentalSources).map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow" className="text-text-primary underline underline-offset-4">{s.name}</a> <span>({s.date})</span></li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-text-muted">
            Looking at a new tower to rent out? See <Link href="/new-condos" className="text-text-primary underline underline-offset-4">every new project</Link> or <Link href="/contact-us" className="text-text-primary underline underline-offset-4">ask us about a building</Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
