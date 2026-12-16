import Link from 'next/link';
import type { Metadata } from 'next';
import { allArchitects, hasProfile } from '@/lib/architects';
import FirmDirectory from '@/components/developers/FirmDirectory';
import { DEFAULT_OG, generateBreadcrumbSchema, generateItemListSchema } from '@/lib/seo';

export const revalidate = 3600;

const URL = 'https://preconstructionmiami.net/architects';
const TITLE = 'Architects of Miami’s Condo Towers';
const DESC = 'The architecture firms designing South Florida’s new condo towers, with every new project and completed building each has on record.';

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
};

export default async function ArchitectsIndex() {
  const all = await allArchitects();
  const firms = all.filter(hasProfile);
  const others = all.filter((a) => !hasProfile(a));
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  const rows = firms.map((a) => ({
    slug: a.slug,
    name: a.name,
    hoods: [...new Set(a.projects.map((p: any) => p.neighborhood?.name).filter(Boolean))] as string[],
    count: a.projects.length + a.buildings.length,
    countText: [a.projects.length && plural(a.projects.length, 'new project', 'new projects'), a.buildings.length && plural(a.buildings.length, 'completed building', 'completed buildings')].filter(Boolean).join(' \u00b7 '),
    base: '/architects',
  }));

  // Biscayne redesign (handoff page 16): crumb / intro / browser / directory of .firm rows / one-project firms
  return (
    <div className="g page p16 pt-14 min-[1140px]:pt-[70px]">
      {[generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Architects', url: URL }]),
        generateItemListSchema(firms.map((a, i) => ({ name: a.name, url: `${URL}/${a.slug}`, position: i + 1 })))].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Architects</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">People shaping the skyline</div>
            <h1>Architects</h1>
            <p>{all.length} architecture firms are named on the new condo projects and completed towers we track. {firms.length} of them have designed two or more, and each of those has a profile listing its work.</p>
            <Link href="/developers" className="textlink">View developers<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></Link>
          </div>
        </header>
        <FirmDirectory firms={rows} placeholder="Find an architecture firm" />
        {others.length > 0 && (
          <section className="gblock" id="single">
            <div className="sectitle"><div><h2>Firms with one project</h2></div></div>
            <ul>
              {others.map((a) => {
                const w = a.projects[0] ? { name: a.projects[0].name, href: `/properties/${a.projects[0].slug}` } : { name: a.buildings[0].name, href: `/buildings/${a.buildings[0].slug}` };
                return <li key={a.slug}><span>{a.name}</span>: <Link href={w.href}>{w.name}</Link></li>;
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
