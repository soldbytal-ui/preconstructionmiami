import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';
import { allRows } from '@/lib/buildings';
import { cityOf } from '@/lib/buildingFormat';
import { withYear } from '@/lib/building-years';
import { SIRS_CHECKED, SIRS_URL, sirsPeriod } from '@/lib/sirs';
import SirsBrowser, { type SirsRow } from '@/components/projects/SirsBrowser';

export const revalidate = 86400;

const URL = 'https://preconstructionmiami.net/condo-reserve-studies';
const TITLE = 'Miami Condo Reserve Studies: Which Have a SIRS on File';
const DESC = 'Look up condo buildings in Miami-Dade, Broward and Palm Beach with a structural integrity reserve study (SIRS) in the State of Florida’s database.';

export const metadata: Metadata = {
  title: { absolute: TITLE }, description: DESC, alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
};

const TOWN: Record<string, string> = { 'Deerfield Bch': 'Deerfield Beach', 'Bay Harbor Is': 'Bay Harbor Islands', 'N Lauderdale': 'North Lauderdale', 'N Miami': 'North Miami', 'N Miami Beach': 'North Miami Beach', 'Hallandale': 'Hallandale Beach', 'Dania': 'Dania Beach', 'Sunny Isles': 'Sunny Isles Beach', 'Ft Lauderdale': 'Fort Lauderdale', 'W Palm Beach': 'West Palm Beach', 'N Palm Beach': 'North Palm Beach', 'S Palm Beach': 'South Palm Beach', 'Village Of Royal': 'Royal Palm Beach', 'Village Of Royale': 'Royal Palm Beach', 'Vlg Of Royal Palm Bc': 'Royal Palm Beach', Juno: 'Juno Beach', 'Hillsborough Mile': 'Hillsboro Beach', 'Lauderdale-by-the-sea': 'Lauderdale-by-the-Sea' };
// Law: Florida DBPR pages listed on /florida-condo-safety-law
const FAQS = [
  { question: 'What is a SIRS?', answer: 'A structural integrity reserve study. A visual inspection of the roof, structure, fire protection, plumbing, electrical systems, waterproofing, windows and doors sets how much the condo association must save each year to repair and replace them.' },
  { question: 'Which condo buildings need one?', answer: 'Residential condominium buildings of three or more habitable storeys, at least every 10 years. Associations controlled by their owners that existed on or before July 1, 2022 had until December 31, 2025.' },
  { question: 'What if a building is not in this list?', answer: 'It may still have filed. We match the State’s records by exact name and ZIP code, and some associations file under a different name. Buildings under three storeys do not need a study. Search the State’s database or ask the association.' },
  { question: 'Does a filed study mean the building is in good shape?', answer: 'No. The State’s list only shows that a study was reported. The study itself says what needs work, what it costs and how much is saved. It is part of the association’s official records, and prospective buyers must be given it.' },
];

export default async function Page() {
  const all = await allRows<any>((from, to) => supabase.from('buildings').select('id, name, slug, address, zip, totalUnits, yearBuilt').order('id').range(from, to));
  if (!all.length) throw new Error('Buildings unavailable');
  const rows: SirsRow[] = all.filter((b) => sirsPeriod(b.slug)).map(withYear)
    .map((b: any): SirsRow => { const t = cityOf(b.address) || 'Other'; return [b.name, b.slug, TOWN[t] || t, b.zip || '', b.totalUnits, b.yearBuilt || null, sirsPeriod(b.slug)!]; })
    .sort((a, b) => (b[4] || 0) - (a[4] || 0) || a[0].localeCompare(b[0]));
  const towns = new Map<string, [number, number]>();
  rows.forEach((r) => { const t = towns.get(r[2]) || [0, 0]; towns.set(r[2], [t[0] + 1, t[1] + (r[4] || 0)]); });
  const top = [...towns].sort((a, b) => b[1][0] - a[1][0]).slice(0, 12), n = (x: number) => x.toLocaleString('en-US'), late = rows.filter((r) => r[6] === 2).length;
  return (
    <div className="g page p11 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Condo reserve studies', url: URL }])) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(FAQS)) }} />
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/buildings">Existing buildings</Link> / Reserve studies</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Existing buildings</div>
            <h1>Which condos have a reserve study on file</h1>
            <p>{n(rows.length)} condo buildings in Miami-Dade, Broward and Palm Beach appear in the State of Florida’s database of structural integrity reserve studies (SIRS). {n(late)} of them reported one in July 2025 or later. We checked on {SIRS_CHECKED}.</p>
          </div>
        </header>
        <SirsBrowser rows={rows} />
        <p>Source: <a href={SIRS_URL} target="_blank" rel="noopener noreferrer">Florida Department of Business and Professional Regulation, SIRS database</a>, matched to our <Link href="/buildings/search">building profiles</Link> by exact name and ZIP code. The State shows filings as the associations sent them.</p>
        <section className="gblock">
          <div className="sectitle"><div><h2>Cities with the most studies found</h2></div></div>
          <div className="overflow" tabIndex={0} role="region" aria-label="Reserve studies by city">
            <table className="datatable"><thead><tr><th scope="col">City</th><th scope="col">Buildings with a study</th><th scope="col">Residences in them</th></tr></thead>
              <tbody>{top.map(([t, [c, u]]) => <tr key={t}><th scope="row">{t}</th><td>{n(c)}</td><td>{n(u)}</td></tr>)}</tbody></table>
          </div>
        </section>
        <section className="gblock" id="faq">
          <div className="sectitle"><div><h2>Common questions</h2></div></div>
          <dl>{FAQS.map((f) => <div key={f.question}><dt>{f.question}</dt><dd>{f.answer}</dd></div>)}</dl>
          <p>More on the rules and deadlines: <Link href="/florida-condo-safety-law">Florida condo safety law</Link>. Comparing with something new? A new tower’s first inspection is decades away: <Link href="/new-condos">see every new project</Link>.</p>
        </section>
      </div>
    </div>
  );
}
