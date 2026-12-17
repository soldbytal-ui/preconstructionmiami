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

  // Biscayne redesign (handoff page 19): crumb / intro / chips / notice / browser / gblock sections
  return (
    <div className="g page p19 pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Condos that allow Airbnb', url: URL }])) }} />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Condos that allow Airbnb</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Rental policy directory</div>
            <h1>Miami condos by the shortest lease they allow</h1>
            <p>
              {count['short-term']} buildings allow nightly stays, {count['monthly']} set a 30-day minimum and {count['six-month']} set a 6-month minimum.
              A further {count['three-month']} sit at three to four months. Each building is listed with where its rule was published. Last checked {checked}.
            </p>
          </div>
        </header>
        <nav aria-label="Jump to a group" className="chips">
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.nav} {count[s.id] || 0}</a>)}
        </nav>
        <div className="notice"><p><strong>Before you rely on this:</strong> these rules come from published lists and building profiles, not from each association&rsquo;s documents, and associations can change them. A building allowing short stays does not by itself make them legal there; city zoning and licensing rules also apply. Confirm the current rule with the association and the city before buying.</p></div>

        <RentalPolicyTables rows={rows} sections={SECTIONS} sources={rentalSources} />

        <section className="gblock" id="faq">
          <div className="sectitle"><div><h2>Questions buyers ask</h2></div></div>
          <dl>{faq.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
        </section>

        <section className="gblock" id="method">
          <div className="sectitle"><div><h2>How this list was put together</h2></div></div>
          <p>We compared building-by-building rental rules published by the sources below and kept Miami-Dade buildings only. A building is placed in a group when every source that covers it gives the same minimum stay; where they differ it is listed under &ldquo;Sources disagree&rdquo; with each claim. Buildings with a 12-month minimum, and buildings the sources mark as unconfirmed, are left out.</p>
          <ul>
            {Object.values(rentalSources).map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow">{s.name}</a> ({s.date})</li>)}
          </ul>
          <p>Looking at a new tower to rent out? See <Link href="/new-condos">every new project</Link> or <Link href="/contact-us">ask us about a building</Link>.</p>
        </section>
      </div>
    </div>
  );
}
