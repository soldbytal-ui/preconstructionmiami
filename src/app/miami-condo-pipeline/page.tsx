import Link from 'next/link';
import { onHold } from '@/lib/on-hold';
import { progressOf, LOOKED } from '@/lib/progress';
import type { Metadata } from 'next';
import { throwIfOutage } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';
import { getPipeline, yearOf, type PipeRow } from '@/lib/pipeline';
import { DECIDED, upcomingVotes, VOTES_CHECKED, type Source } from '@/lib/votes';
import { lastProjectUpdate, isoDay, longDay } from '@/lib/freshness';

export const revalidate = 21600;

const URL = 'https://preconstructionmiami.net/miami-condo-pipeline';
const TITLE = 'Miami Condo Pipeline: Units by Year, Area and Developer';
const DESC = 'How many new condo residences are planned and under construction in Miami and South Florida, counted by completion year, stage, neighborhood and developer.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'article', images: DEFAULT_OG },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
};

type Group = { key: string; href?: string; projects: number; units: number; note?: string };
const num = (n: number) => n.toLocaleString('en-US');

function tally(rows: PipeRow[], keyOf: (p: PipeRow) => { key: string; href?: string } | null): Group[] {
  const m = new Map<string, Group>();
  for (const p of rows) {
    const k = keyOf(p);
    if (!k) continue;
    const g = m.get(k.key) || { ...k, projects: 0, units: 0 };
    g.projects++; g.units += p.totalUnits || 0; m.set(k.key, g);
  }
  return [...m.values()];
}

/** A table whose last column is a bar, so the size of each row reads at a glance and the exact figure is still there. */
function BarTable({ caption, head, groups }: { caption: string; head: string; groups: Group[] }) {
  const max = Math.max(...groups.map((g) => g.units), 1);
  return (
    <div className="overflow" tabIndex={0} role="region" aria-label={caption}>
      <table className="datatable">
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{head}</th><th scope="col">Projects</th><th scope="col">Residences</th><th scope="col"><span>Share of residences</span></th></tr></thead>
        <tbody>
          {groups.map((g) => (
            <tr key={g.key}>
              <th scope="row">{g.href ? <Link href={g.href}>{g.key}</Link> : g.key}{g.note && <span>{g.note}</span>}</th>
              <td>{g.projects}</td>
              <td>{num(g.units)}</td>
              <td aria-hidden><div className="bar" title={`${g.key}: ${num(g.units)} residences`} style={{ width: `${Math.max(1.5, (g.units / max) * 100)}%` }} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The sources behind a row, in small print with their dates. */
const Sources = ({ list }: { list: Source[] }) => (
  <small>{list.map((s, i) => <span key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow">{s.name}</a>, {s.date}</span>)}</small>
);

export default async function PipelinePage() {
  const { rows, error } = await getPipeline();
  throwIfOutage(error);
  const thisYear = new Date().getFullYear();
  const units = rows.reduce((s, p) => s + (p.totalUnits || 0), 0);

  const byYear = tally(rows, (p) => { const y = yearOf(p); return { key: y ? String(y) : 'No date announced' }; })
    .sort((a, b) => (a.key === 'No date announced' ? 1 : b.key === 'No date announced' ? -1 : Number(a.key) - Number(b.key)))
    .map((g) => (Number(g.key) < thisYear ? { ...g, note: 'scheduled, not yet finished' } : g));
  const stageKey: Record<string, string> = { PRE_LAUNCH: 'Planned', PRE_CONSTRUCTION: 'Planned', UNDER_CONSTRUCTION: 'Under construction', NEAR_COMPLETION: 'Nearly finished' };
  const order = ['Planned', 'Under construction', 'Nearly finished', 'On hold'];
  const byStage = tally(rows, (p) => ({ key: onHold(p) ? 'On hold' : stageKey[p.status] || p.status })).sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  const byArea = tally(rows, (p) => (p.neighborhood ? { key: p.neighborhood.name, href: `/new-condos-${p.neighborhood.slug}` } : null)).sort((a, b) => b.units - a.units);
  const byDev = tally(rows, (p) => (p.developer ? { key: p.developer.name, href: `/developers/${p.developer.slug}` } : null)).sort((a, b) => b.units - a.units).slice(0, 15);

  const peak = [...byYear].filter((g) => /^\d+$/.test(g.key)).sort((a, b) => b.units - a.units)[0];
  const building = byStage.filter((g) => g.key !== 'Planned' && g.key !== 'On hold').reduce((s, g) => s + g.units, 0);
  const tall = rows.filter((p) => p.heightIsPublished && (p.heightM || 0) >= 182.88).sort((a, b) => (b.heightM || 0) - (a.heightM || 0));
  const biggest = [...rows].sort((a, b) => (b.totalUnits || 0) - (a.totalUnits || 0)).slice(0, 10);
  const withReport = rows.filter((p) => progressOf(p.slug)).length;
  const changed = await lastProjectUpdate();
  const updated = longDay(changed);
  const iso = isoDay(changed);

  const votes = upcomingVotes();
  const faqs = [
    { question: 'How many new condos are being built in Miami and South Florida?', answer: `PreConstructionMiami tracks ${rows.length} new condo projects that are planned or under construction across Miami-Dade, Broward and Palm Beach counties, with about ${num(units)} residences between them. About ${num(building)} of those residences are in buildings already under construction.` },
    peak && { question: 'Which year will the most new Miami condos be finished?', answer: `${peak.key}, on current schedules: ${peak.projects} projects with about ${num(peak.units)} residences are due that year. Completion dates are developer estimates and often slip.` },
    byArea[0] && { question: 'Which neighborhood has the most new condos coming?', answer: `${byArea[0].key} has the most, with about ${num(byArea[0].units)} residences across ${byArea[0].projects} projects${byArea[1] ? `, followed by ${byArea[1].key} with about ${num(byArea[1].units)}` : ''}.` },
    tall.length > 0 && { question: 'How many towers over 600 feet are planned in Miami?', answer: `${tall.length} planned or under-construction towers on our list have a published height of 600 feet or more. The tallest is ${tall[0].name} at about ${num(Math.round((tall[0].heightM || 0) * 3.28084))} feet.` },
    votes[0]?.date && { question: 'Which Miami projects are waiting for a city vote?', answer: `${votes.filter((v) => v.date).map((v) => `${v.name} (${v.who}, ${longDay(new Date(`${v.date}T12:00:00Z`))})`).join('; ')}. Dates can move. We last checked on ${VOTES_CHECKED}.` },
  ].filter(Boolean) as { question: string; answer: string }[];

  const dataset = {
    '@context': 'https://schema.org', '@type': 'Dataset', name: 'Miami and South Florida condo pipeline', description: DESC, url: URL,
    dateModified: iso, license: 'https://creativecommons.org/licenses/by/4.0/', isAccessibleForFree: true,
    creator: { '@type': 'Organization', name: 'PreConstructionMiami', url: 'https://preconstructionmiami.net' },
    spatialCoverage: 'Miami-Dade, Broward and Palm Beach counties, Florida, United States',
    variableMeasured: ['Projects', 'Residences', 'Expected completion year', 'Construction stage', 'Storeys', 'Starting price', 'Last published report on building work'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${URL}/data.csv` }],
  };

  // Biscayne redesign (handoff page 18): crumb / intro / stats / chips / gblock sections with bar datatables
  const sec = (id: string, title: string, body: React.ReactNode, lead?: string) => (
    <section className="gblock" id={id}>
      <div className="sectitle"><div><h2>{title}</h2></div></div>
      {lead && <p>{lead}</p>}
      {body}
    </section>
  );
  return (
    <div className="g page p18 pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Condo pipeline', url: URL }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }} />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Condo pipeline</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Open data · South Florida</div>
            <h1>Miami&apos;s condo pipeline, counted</h1>
            <p>
              {rows.length} new condo projects are planned or under construction across South Florida, with about {num(units)} residences between them.
              {peak && ` The busiest year for completions is ${peak.key}, when about ${num(peak.units)} residences are due.`}
            </p>
            <p>Updated {updated}. Counts come from the projects listed on this site and change as listings are corrected.</p>
            <a href="/miami-condo-pipeline/data.csv" className="btn">Download CSV<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
          </div>
        </header>

        <dl className="stats">
          {[['Projects', String(rows.length)], ['Residences', num(units)], ['Already under construction', `${num(building)} residences`], ['600 ft or taller', `${tall.length} towers`]].map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <div className="chips"><a href="#year">By year</a><a href="#stage">By stage</a><a href="#area">By area</a><a href="#developer">By developer</a><a href="#largest">Largest projects</a><a href="#votes">City votes</a></div>

        {sec('year', 'Residences by expected completion year', <BarTable caption="New condo projects and residences by expected completion year" head="Year" groups={byYear} />, 'Each project is counted in the year its developer expects to finish. Projects scheduled for a year that has passed are still open and are marked.')}
        {sec('stage', 'By construction stage', <BarTable caption="New condo projects and residences by construction stage" head="Stage" groups={byStage} />, 'Planned projects have been announced or approved but have not broken ground. On hold means work has stopped, or the site went to foreclosure before work began.')}
        {sec('area', 'By neighborhood', <BarTable caption="New condo projects and residences by neighborhood" head="Neighborhood" groups={byArea} />, 'Every area with at least one project, largest first. Each name opens that area’s full project table.')}
        {sec('developer', 'The 15 developers with the most residences on the way', <BarTable caption="Developers ranked by residences planned or under construction" head="Developer" groups={byDev} />, 'Joint ventures are counted as their own entry, so a firm that builds with partners appears more than once.')}
        {sec('largest', 'The ten largest projects by residences', <>
          <div className="overflow" tabIndex={0} role="region" aria-label="The ten largest projects">
            <table className="datatable">
              <caption>The ten largest new condo projects by number of residences</caption>
              <thead><tr><th scope="col">Project</th><th scope="col">Area</th><th scope="col">Residences</th><th scope="col">Storeys</th><th scope="col">Due</th></tr></thead>
              <tbody>
                {biggest.map((p) => (
                  <tr key={p.slug}>
                    <th scope="row"><Link href={`/properties/${p.slug}`}>{p.name}</Link></th>
                    <td>{p.neighborhood?.name || ''}</td>
                    <td>{p.totalUnits ? num(p.totalUnits) : ''}</td>
                    <td>{p.floors || ''}</td>
                    <td>{p.estCompletion || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>For height, see <Link href="/tallest-buildings">the tallest towers coming to Miami</Link>, drawn to scale.</p>
        </>)}
        {sec('votes', 'City votes to watch', <>
          <div className="overflow" tabIndex={0} role="region" aria-label="City votes to watch">
            <table className="datatable stackrow">
              <caption>Large South Florida projects waiting for a city decision</caption>
              <thead><tr><th scope="col">Project</th><th scope="col">When</th><th scope="col">Who decides</th><th scope="col">What is being decided</th></tr></thead>
              <tbody>
                {votes.map((v) => (
                  <tr key={v.name}>
                    <th scope="row">{v.href ? <Link href={v.href}>{v.name}</Link> : v.name}<span>{v.area}</span></th>
                    <td>{v.when}</td>
                    <td>{v.who}</td>
                    <td>{v.what} <Sources list={v.src} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>Decided in the last few months</h3>
          <div className="overflow" tabIndex={0} role="region" aria-label="Recent city decisions">
            <table className="datatable stackrow">
              <caption>Recent city decisions on large South Florida projects</caption>
              <thead><tr><th scope="col">Project</th><th scope="col">Date</th><th scope="col">Who decided</th><th scope="col">Result</th></tr></thead>
              <tbody>
                {DECIDED.map((d) => (
                  <tr key={d.name}>
                    <th scope="row">{d.href ? <Link href={d.href}>{d.name}</Link> : d.name}<span>{d.area}</span></th>
                    <td>{longDay(new Date(`${d.date}T12:00:00Z`))}</td>
                    <td>{d.who}</td>
                    <td>{d.result} <Sources list={d.src} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>, `An approval is not a start: a project can be approved and never built. This is not every vote, only the larger ones we could confirm. Boards often move items to a later date, so check the city’s agenda before you go. Last checked ${VOTES_CHECKED}.`)}
        {sec('faq', 'Questions this data answers', <dl>{faqs.map((q) => <div key={q.question}><dt>{q.question}</dt><dd>{q.answer}</dd></div>)}</dl>)}
        {sec('method', 'How this is counted, and how to cite it', <>
          <ul>
            <li>It covers condo projects listed on PreConstructionMiami in Miami-Dade, Broward and Palm Beach counties. It is not a census: projects we have not listed are not counted, and rental buildings are left out. Condos just announced are in <Link href="/construction#new-condos">All construction</Link>.</li>
            <li>Residence counts, storeys and completion dates come from developer announcements, city approvals and press reports, checked project by project.</li>
            <li>Finished buildings are excluded. Completion years are developer estimates.</li>
            <li>The CSV also gives, for {withReport} of the {rows.length} projects, the last published report on the building work, with its source, date and link. We last went through them on {LOOKED}.</li>
          </ul>
          <p>Free to use with credit: <strong>PreConstructionMiami, &ldquo;Miami condo pipeline,&rdquo; {updated}, preconstructionmiami.net/miami-condo-pipeline</strong>.</p>
          <a href="/miami-condo-pipeline/data.csv" className="btn">Download the project list (CSV)</a>
        </>)}
      </div>
    </div>
  );
}
