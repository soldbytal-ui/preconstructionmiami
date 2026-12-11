import Link from 'next/link';
import type { Metadata } from 'next';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import RENDERS from '@/lib/construction-renders.json';
import { constructionProjects, constructionChecked, USE_LABEL, STATUS_LABEL, STATUS_ORDER, sizeLine, REGIONS, regionOf, type ConstructionProject } from '@/lib/construction';

export const revalidate = 21600;
const URL = 'https://preconstructionmiami.net/construction';

export const metadata: Metadata = {
  title: 'All Construction in South Florida: Towers Under Way',
  description: 'Every big tower going up or planned in Miami-Dade, Broward and Palm Beach beyond the condos we list: offices, rentals, hotels and mixed-use, with sources.',
  alternates: { canonical: URL },
  openGraph: { title: 'All construction in South Florida', description: 'Offices, rental towers, hotels and mixed-use towers under way or planned, with sources.', url: URL, images: DEFAULT_OG },
};

export default function Page() {
  const list = [...constructionProjects].sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || b.floors - a.floors);
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'South Florida towers under construction, approved or proposed',
    dateModified: constructionChecked, numberOfItems: list.length,
    itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `https://preconstructionmiami.net/construction/${p.slug}` })),
  };
  const crumbs = generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'All construction', url: URL }]);
  const groups = REGIONS.map((r) => [r, list.filter((p) => regionOf(p) === r)] as const).filter(([, items]) => items.length);
  const card = (p: ConstructionProject) => {
    const r = (RENDERS as Record<string, number[]>)[p.slug];
    return (
      <li key={p.slug}>
        <Link href={`/construction/${p.slug}`} className="flex gap-4 rounded-2xl border border-border bg-surface p-4 hover:border-text-muted">
          {r && (
            <span className="flex h-28 w-20 shrink-0 items-end justify-center rounded-xl bg-[#0e131b] p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/construction/${p.slug}.webp`} alt="" aria-hidden loading="lazy" className="max-h-full w-auto" />
            </span>
          )}
          <span className="min-w-0">
            <span className="block text-xs font-medium text-text-muted">{STATUS_LABEL[p.status]} · {USE_LABEL[p.use]}</span>
            <span className="mt-0.5 block font-semibold text-text-primary">{p.name}</span>
            <span className="mt-1 block text-sm text-text-muted">{p.area} · {sizeLine(p)}</span>
          </span>
        </Link>
      </li>
    );
  };
  const counts = STATUS_ORDER.map((s) => [s, list.filter((p) => p.status === s).length] as const).filter(([, n]) => n);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <nav className="text-sm text-text-muted"><Link href="/" className="hover:underline">Home</Link> / All construction</nav>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-text-primary sm:text-4xl">All construction in South Florida</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-text-muted">
          The rest of the skyline from Homestead to Riviera Beach: office towers, rental apartments, hotels and residential towers
          going up or planned beside the condos we list. They shape the views, the streets and the neighbourhoods around them.
          {' '}{list.length} towers: {counts.map(([s, n]) => `${n} ${STATUS_LABEL[s].toLowerCase()}`).join(', ')}.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/miami-3d?construction=all" className="rounded-full bg-[#1c2530] px-5 py-2.5 text-sm font-semibold text-white">Show them on Miami 3D</Link>
          <Link href="/miami-condo-pipeline" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text-primary">The condo pipeline</Link>
        </div>

        <nav className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Counties">
          {groups.map(([r, items]) => (
            <a key={r} href={`#${r.toLowerCase().replace(/\s+/g, '-')}`} className="rounded-full border border-border px-3 py-1 text-text-muted hover:text-text-primary">{r} ({items.length})</a>
          ))}
        </nav>
        {groups.map(([r, items]) => (
          <section key={r} id={r.toLowerCase().replace(/\s+/g, '-')} className="mt-10 scroll-mt-24">
            <h2 className="text-xl font-semibold text-text-primary">{r} <span className="font-normal text-text-muted">({items.length})</span></h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">{items.map(card)}</ul>
          </section>
        ))}
        <p className="mt-8 text-xs text-text-muted">
          Every fact comes from the sources named on each tower&rsquo;s page, checked {new Date(constructionChecked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
          The 3D pictures are generic illustrations at the published height, or the height the storeys suggest.
        </p>
      </div>
    </>
  );
}
