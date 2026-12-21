import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { allArchitects, architectBySlug, hasProfile, type Architect } from '@/lib/architects';
import { feet } from '@/lib/buildings';
import ProjectFactsTable from '@/components/projects/ProjectFactsTable';
import { constructionProjects, STATUS_LABEL } from '@/lib/construction';
import { DEFAULT_OG, fitDesc, pickPageTitle, generateBreadcrumbSchema, generateFAQSchema, generateItemListSchema } from '@/lib/seo';

export const revalidate = 3600;

const BASE = 'https://preconstructionmiami.net';
type Props = { params: Promise<{ slug: string }> };

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/** Everything said about a firm comes from the listings and building profiles: no biography is invented. */
function facts(a: Architect) {
  const works = [
    ...a.projects.map((p: any) => ({ name: p.name, href: `/properties/${p.slug}`, floors: p.floors as number | null, heightM: p.heightM as number | null, area: p.neighborhood?.name as string | undefined, done: false })),
    ...a.buildings.map((b) => ({ name: b.name, href: `/buildings/${b.slug}`, floors: b.floors, heightM: b.heightM, area: b.neighborhood?.name, done: true })),
  ];
  const tallest = [...works].filter((w) => w.heightM || w.floors).sort((x, y) => (y.heightM || 0) - (x.heightM || 0) || (y.floors || 0) - (x.floors || 0))[0] || null;
  const areaCount = new Map<string, number>();
  for (const w of works) if (w.area) areaCount.set(w.area, (areaCount.get(w.area) || 0) + 1);
  const areas = [...areaCount.entries()].sort((x, y) => y[1] - x[1]).map(([n]) => n);
  // Joint ventures are stored as one name ("Mast Capital, Starwood Capital"): count each partner once per project
  const devCount = new Map<string, number>();
  const devSlug = new Map<string, string>();
  for (const d of [...(a.projects as any[]).map((p) => p.developer), ...a.buildings.map((b) => b.developer)]) {
    if (!d?.name) continue;
    const parts = Array.from(new Set(String(d.name).split(/\s*,\s*/).filter(Boolean)));
    if (parts.length === 1 && d.slug) devSlug.set(parts[0], d.slug);
    for (const n of parts) devCount.set(n, (devCount.get(n) || 0) + 1);
  }
  const developers = [...devCount.entries()].sort((x, y) => y[1] - x[1]);
  const years = a.buildings.map((b) => b.yearBuilt).filter(Boolean) as number[];
  const building = a.projects.filter((p: any) => p.status === 'UNDER_CONSTRUCTION').length;
  return { works, tallest, areas, developers, devSlug, years, building };
}

const GENERIC = /\b(architects?|architecture|architectural|design|designs|studio|interiors?|interior|planning|planners|partners|group|inc|llc|pa|and|the|of|international|associates)\b/g;
const key = (n: string) => n.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(GENERIC, ' ').replace(/\s+/g, ' ').trim();
/** Towers on our All construction list (rentals, offices, hotels) that name this firm, matched on the firm's distinctive words */
function constructionFor(a: Architect) {
  const k = key(a.name).replace(/ /g, '');
  if (k.length < 3) return [];
  return constructionProjects.filter((c) => c.architect && key(c.architect).replace(/ /g, '').includes(k));
}

function sentences(a: Architect) {
  const f = facts(a);
  const out: string[] = [];
  const parts = [a.projects.length && plural(a.projects.length, 'new condo project', 'new condo projects'), a.buildings.length && plural(a.buildings.length, 'completed building', 'completed buildings')].filter(Boolean) as string[];
  out.push(`${a.name} is the architect named on ${list(parts)} in South Florida on our records.`);
  if (f.building) out.push(`${plural(f.building, 'of the new projects is', 'of the new projects are')} under construction now.`);
  if (f.tallest) {
    const ft = feet(f.tallest.heightM);
    out.push(`The tallest is ${f.tallest.name}${f.tallest.floors ? `, at ${f.tallest.floors} storeys` : ''}${ft ? ` and ${ft.toLocaleString()} ft` : ''}${f.tallest.done ? '' : ' (planned)'}.`);
  }
  if (f.areas.length) out.push(`Its work here is in ${list(f.areas.slice(0, 4))}${f.areas.length > 4 ? ` and ${f.areas.length - 4} other ${f.areas.length - 4 === 1 ? 'area' : 'areas'}` : ''}.`);
  const cons = constructionFor(a);
  if (cons.length) out.push(`It is also named on ${plural(cons.length, 'other tower', 'other towers')} on our South Florida construction list, such as rentals, offices and hotels.`);
  if (f.years.length) out.push(`The completed buildings date from ${Math.min(...f.years) === Math.max(...f.years) ? Math.min(...f.years) : `${Math.min(...f.years)} to ${Math.max(...f.years)}`}.`);
  return { f, out };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await architectBySlug((await params).slug);
  if (!a) return { title: 'Architect not found' };
  const n = a.projects.length + a.buildings.length;
  // Kept to 42 characters so the whole title, with the site name, shows in search results
  const titleOpt = pickPageTitle([`${a.name}: ${n} Condo Towers in South Florida`, `${a.name}: ${n} Miami Condo Towers`, `${a.name}: Miami Condo Towers`, `${a.name}: Condo Towers`, a.name]);
  const title = titleOpt;
  const ogTitle = typeof titleOpt === 'string' ? titleOpt : titleOpt.absolute;
  const description = fitDesc(sentences(a).out.join(' '));
  const url = `${BASE}/architects/${a.slug}`;
  return {
    title, description, alternates: { canonical: url }, robots: hasProfile(a) ? undefined : { index: false, follow: true },
    openGraph: { title: ogTitle, description, url, type: 'profile', images: DEFAULT_OG },
  };
}

export default async function ArchitectPage({ params }: Props) {
  const a = await architectBySlug((await params).slug);
  if (!a) notFound();
  const { f, out } = sentences(a);
  // Other firms with work in the same areas (profiles only), most shared areas first
  const mine = new Set(f.areas);
  const peers = (await allArchitects())
    .filter((o) => o.slug !== a.slug && hasProfile(o))
    .map((o) => {
      const theirs = new Set([...o.projects.map((p: any) => p.neighborhood?.name), ...o.buildings.map((b) => b.neighborhood?.name)].filter(Boolean));
      return { o, shared: [...mine].filter((x) => theirs.has(x)) };
    })
    .filter((x) => x.shared.length)
    .sort((x, y) => y.shared.length - x.shared.length || y.o.projects.length + y.o.buildings.length - (x.o.projects.length + x.o.buildings.length))
    .slice(0, 8);
  const url = `${BASE}/architects/${a.slug}`;
  const faqs = [
    { question: `What has ${a.name} designed in Miami and South Florida?`, answer: `On our records: ${list(f.works.slice(0, 12).map((w) => w.name))}${f.works.length > 12 ? `, and ${f.works.length - 12} more` : ''}.` },
    f.tallest && { question: `What is the tallest ${a.name} building in South Florida?`, answer: `${f.tallest.name}${f.tallest.floors ? `, at ${f.tallest.floors} storeys` : ''}${feet(f.tallest.heightM) ? ` and ${feet(f.tallest.heightM)!.toLocaleString()} ft` : ''}${f.tallest.done ? '' : '. It is not yet complete'}.` },
    f.developers.length > 0 && { question: `Which developers work with ${a.name}?`, answer: `${list(f.developers.slice(0, 6).map(([n, c]) => (c > 1 ? `${n} (${c} projects)` : n)))}.` },
  ].filter(Boolean) as { question: string; answer: string }[];
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: a.name, url, knowsAbout: 'Architecture', description: `${a.name}: architect of ${f.works.length} South Florida ${f.works.length === 1 ? 'tower' : 'towers'} on our records${f.tallest ? `, the tallest being ${f.tallest.name}` : ''}.` };

  // Biscayne redesign (handoff page 17): crumb / intro / stats / gblock sections
  return (
    <div className="g page p17 pt-14 min-[1140px]:pt-[70px]">
      {[org, generateFAQSchema(faqs), generateItemListSchema(f.works.map((w, i) => ({ name: w.name, url: `${BASE}${w.href}`, position: i + 1 }))),
        generateBreadcrumbSchema([{ name: 'Home', url: BASE }, { name: 'Architects', url: `${BASE}/architects` }, { name: a.name, url }])].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/architects">Architects index</Link> / {a.name}</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Architect profile</div>
            <h1>{a.name}</h1>
            <p>{out.join(' ')}</p>
            <Link href="/architects" className="textlink">All architects<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></Link>
          </div>
        </header>

        <dl className="stats">
          {[['New projects', String(a.projects.length)], ['Completed buildings', String(a.buildings.length)], ['Tallest', f.tallest?.floors ? `${f.tallest.floors} storeys` : 'n/a'], ['Areas', String(f.areas.length)]].map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        {a.projects.length > 0 && (
          <section className="gblock" id="new">
            <div className="sectitle"><div><h2>New projects designed by {a.name}</h2></div></div>
            <ProjectFactsTable gpt projects={a.projects as any} showArea caption={`New condo projects designed by ${a.name}: area, developer, storeys, residences, starting price, completion and stage`} />
          </section>
        )}

        {a.buildings.length > 0 && (
          <section className="gblock" id="completed">
            <div className="sectitle"><div><h2>Completed buildings by {a.name}</h2></div></div>
            <p>Finished towers with a profile on this site. This is not the firm’s full portfolio.</p>
            <div className="overflow" tabIndex={0} role="region" aria-label={`Completed buildings by ${a.name}`}>
              <table className="datatable">
                <caption>Completed buildings designed by {a.name}: developer, area, year built, storeys, height and residences</caption>
                <thead><tr><th scope="col">Building</th><th scope="col">Developer</th><th scope="col">Area</th><th scope="col">Built</th><th scope="col">Storeys</th><th scope="col">Height</th><th scope="col">Residences</th></tr></thead>
                <tbody>
                  {a.buildings.map((b: any) => (
                    <tr key={b.slug}>
                      <th scope="row"><Link href={`/buildings/${b.slug}`}>{b.name}</Link></th>
                      <td>{b.developer ? <Link href={`/developers/${b.developer.slug}`}>{b.developer.name}</Link> : ''}</td>
                      <td>{b.neighborhood?.name || ''}</td>
                      <td>{b.yearBuilt || ''}</td>
                      <td>{b.floors || ''}</td>
                      <td>{feet(b.heightM) ? `${feet(b.heightM)!.toLocaleString()} ft` : ''}</td>
                      <td>{b.totalUnits ? b.totalUnits.toLocaleString() : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {f.developers.length > 0 && (
          <section className="gblock" id="developers">
            <div className="sectitle"><div><h2>Developers it works with</h2></div></div>
            <div className="chips">
              {f.developers.slice(0, 12).map(([n, c]) => {
                const label = c > 1 ? `${n} (${c})` : n;
                const slug = f.devSlug.get(n);
                return slug ? <Link key={n} href={`/developers/${slug}`}>{label}</Link> : <span key={n}>{label}</span>;
              })}
            </div>
          </section>
        )}

        {constructionFor(a).length > 0 && (
          <section className="gblock" id="other">
            <div className="sectitle"><div><h2>Other towers by {a.name} going up</h2></div></div>
            <p>From our list of rental, office, hotel and mixed-use towers under way or planned in South Florida, each with its sources.</p>
            <div className="chips">
              {constructionFor(a).map((c) => (
                <Link key={c.slug} href={`/construction/${c.slug}`}>{c.name}<small> · {STATUS_LABEL[c.status]} · {c.area}</small></Link>
              ))}
            </div>
          </section>
        )}

        {peers.length > 0 && (
          <section className="gblock" id="peers">
            <div className="sectitle"><div><h2>Other architects in {list(f.areas.slice(0, 2))}</h2></div></div>
            <p>Firms with projects or completed towers in the same areas, on our records.</p>
            <div className="chips">
              {peers.map(({ o, shared }) => (
                <Link key={o.slug} href={`/architects/${o.slug}`}>{o.name}<small> · {shared.slice(0, 2).join(', ')}</small></Link>
              ))}
            </div>
          </section>
        )}

        <section className="gblock" id="faq">
          <div className="sectitle"><div><h2>Common questions</h2></div></div>
          <dl>{faqs.map((q) => <div key={q.question}><dt>{q.question}</dt><dd>{q.answer}</dd></div>)}</dl>
          <p>Counts come from the listings and building profiles on this site, as named by each developer or public record. They are not a complete list of the firm’s work.</p>
        </section>
      </div>
    </div>
  );
}
