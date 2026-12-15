// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;
// fix: moved devsWithProjects before itemList to prevent ReferenceError
import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { generateBreadcrumbSchema, generateItemListSchema, DEFAULT_OG } from '@/lib/seo';
import FirmDirectory from '@/components/developers/FirmDirectory';

export const metadata: Metadata = {
  title: { absolute: 'Miami Pre-Construction Developers | PreConstructionMiami' },
  description:
    'Explore top pre-construction condo developers in South Florida. Browse developer profiles, project portfolios, and track records from Brickell to Palm Beach.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/developers',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'Miami Pre-Construction Developers',
    description: 'Explore top pre-construction condo developers in South Florida. Browse profiles, portfolios, and track records.',
    url: 'https://preconstructionmiami.net/developers',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miami Pre-Construction Developers',
    description: 'Explore top pre-construction condo developers in South Florida.',
  },
};

export default async function DevelopersPage() {
  const { data: developers } = await supabase
    .from('developers')
    .select('*, projects:projects(id, name, slug, priceMin, priceMax, neighborhood:neighborhoods(name))')
    .order('name');

  // Filter to only show developers with at least 1 project
  // Most active first, then by name
  const devsWithProjects = (developers || [])
    .filter((d: any) => d.projects && d.projects.length > 0)
    .sort((a: any, b: any) => b.projects.length - a.projects.length || a.name.localeCompare(b.name));
  const projectTotal = devsWithProjects.reduce((n: number, d: any) => n + d.projects.length, 0);

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Developers', url: 'https://preconstructionmiami.net/developers' },
  ]);

  const itemList = generateItemListSchema(
    devsWithProjects.map((d: any, i: number) => ({
      name: d.name,
      url: `https://preconstructionmiami.net/developers/${d.slug}`,
      position: i + 1,
    }))
  );

  const firms = devsWithProjects.map((d: any) => ({
    slug: d.slug,
    name: d.name,
    logoUrl: d.logoUrl,
    description: d.description,
    hoods: [...new Set((d.projects || []).map((p: any) => p.neighborhood?.name).filter(Boolean))] as string[],
    count: d.projects.length,
    base: '/developers',
  }));

  // Biscayne redesign (handoff page 14): crumb / intro / browser / directory of .firm rows
  return (
    <div className="g page p14 pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Developers</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">People shaping the skyline</div>
            <h1>Who is building South Florida</h1>
            <p>{devsWithProjects.length} developers are behind the {projectTotal} projects on this site. They are listed with the most active first. Open one to see everything it is building.</p>
            <Link href="/architects" className="textlink">View architects<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></Link>
          </div>
        </header>
        <FirmDirectory firms={firms} />
      </div>
    </div>
  );
}
