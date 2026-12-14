import { rentalForPath } from '@/lib/rentalPolicies';
import RentalRuleCard from '@/components/rentals/RentalRuleCard';
// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;
// Pages are generated on first visit, then cached (ISR).
export async function generateStaticParams() {
  return [];
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice, formatPriceRange, STATUS_LABELS, CATEGORY_LABELS, completionInfo } from '@/lib/utils';
import { generateRealEstateListingSchema, generateBreadcrumbSchema, fitDesc, pickTitle, DEFAULT_OG } from '@/lib/seo';
import Markdown from 'react-markdown';
import StatusBadge from '@/components/projects/StatusBadge';
import InquiryForm from '@/components/projects/InquiryForm';
import FollowButton from '@/components/account/FollowButton';
import ListingHero from '@/components/projects/ListingHero';
import { getSkyline } from '@/lib/skyline';
import ProjectCard from '@/components/projects/ProjectCard';
import { buildingsNear } from '@/lib/buildings';
import SafeImage from '@/components/ui/SafeImage';
import ImageGallery from '@/components/projects/ImageGallery';
import verifiedSites from '../../../../data/verified-websites.json';
import TowerModelViewer from '@/components/projects/TowerModelViewer';
import { stationsNear, distanceText } from '@/lib/transit';
import FloorPlans from '@/components/projects/FloorPlans';
import ArchitectLinks from '@/components/projects/ArchitectLinks';
import { architectProfileSlugs } from '@/lib/architects';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await supabase
    .from('projects')
    .select('*, neighborhood:neighborhoods(*), developer:developers(name)')
    .eq('slug', slug)
    .single();

  if (!project) return { title: 'Project Not Found' };

  const area = project.neighborhood?.name || 'Miami';
  const n = project.name;
  const title = pickTitle([
    `${n} | Pre-Construction Condos in ${area}`,
    `${n} | Pre-Construction in ${area}`,
    `${n} | New Condos in ${area}`,
    `${n} | Pre-Construction Condos`,
    n,
  ]);
  // Built from the listing's own fields so search results never show a stale storey count or price
  const stage: Record<string, string> = { PRE_LAUNCH: 'planned', PRE_CONSTRUCTION: 'planned', UNDER_CONSTRUCTION: 'under-construction', NEAR_COMPLETION: 'nearly finished', COMPLETED: 'completed' };
  const what = `${project.floors ? `${project.floors}-storey ` : ''}${stage[project.status] || 'new'} condo ${project.floors && project.floors >= 12 ? 'tower' : 'project'}`;
  const description = fitDesc([
    `${project.name} is a ${what} in ${area}${project.developer?.name ? ` by ${project.developer.name}` : ''}.`,
    project.totalUnits ? `${project.totalUnits.toLocaleString()} residences${project.soldOut ? ', sold out' : project.priceMin ? ` from ${formatPrice(project.priceMin)}` : ''}.` : project.priceMin && !project.soldOut ? `From ${formatPrice(project.priceMin)}.` : '',
    completionInfo(project.estCompletion, project.status).sentence,
    'Photos, facts and its place on the 3D map.',
  ].filter(Boolean).join(' '), 160);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `https://preconstructionmiami.net/properties/${slug}`,
    },
    openGraph: {
      images: DEFAULT_OG,
      title,
      description,
      url: `https://preconstructionmiami.net/properties/${slug}`,
      type: 'website',
      ...(project.mainImageUrl && { images: [{ url: project.mainImageUrl, alt: project.name }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(project.mainImageUrl && { images: [project.mainImageUrl] }),
    },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const { data: project, error: loadError } = await supabase
    .from('projects')
    .select('*, neighborhood:neighborhoods(*), developer:developers(*)')
    .eq('slug', slug)
    .single();

  throwIfOutage(loadError);
  if (!project) notFound();
  const architectProfiles = project.architect ? await architectProfileSlugs() : new Set<string>();

  const { data: relatedProjects } = await supabase
    .from('projects')
    .select(CARD_COLUMNS)
    .eq('neighborhoodId', project.neighborhoodId)
    .neq('id', project.id)
    .limit(3);

  // Finished condo buildings a short walk away: what a buyer can compare this project with today
  const nearby = await buildingsNear(project.latitude, project.longitude);
  // Linked only when this exact address was checked to be the project's own or its developer's site (data/verified-websites.json)
  const officialSite = project.websiteUrl && (verifiedSites.sites as Record<string, string>)[project.slug] === project.websiteUrl ? project.websiteUrl : null;

  // How this project sits among the others in its area, worked out from the listings themselves
  const { data: areaRows } = project.neighborhoodId
    ? await supabase.from('projects').select('id, name, slug, floors, priceMin, status, soldOut, estCompletion').eq('neighborhoodId', project.neighborhoodId)
    : { data: [] as any[] };
  const peers = (areaRows || []) as any[];
  const compare: string[] = [];
  const ord = (k: number) => (k === 1 ? '' : k === 2 ? 'second-' : k === 3 ? 'third-' : `${k}th-`);
  if (project.neighborhood && peers.length > 1) {
    const areaName = project.neighborhood.name;
    // Height rank is only worth stating for the tall end of an area's list
    if (project.floors && project.floors >= 12) {
      const taller = peers.filter((q) => (q.floors || 0) > project.floors).length;
      const tied = peers.filter((q) => q.floors === project.floors).length;
      const top = [...peers].filter((q) => q.floors).sort((a, b) => b.floors - a.floors)[0];
      if (taller === 0 && tied > 1) compare.push(`At ${project.floors} storeys, ${project.name} is one of ${tied} towers tied as the tallest of the ${peers.length} new condo projects we track in ${areaName}.`);
      else if (taller < 5) compare.push(`${project.name} is the ${ord(taller + 1)}tallest of the ${peers.length} new condo projects we track in ${areaName}${taller > 0 && top ? `; the tallest is ${top.name} at ${top.floors} storeys` : ''}.`);
    }
    const priced = peers.filter((q) => q.priceMin && !q.soldOut && q.status !== 'COMPLETED').map((q) => q.priceMin as number).sort((a, b) => a - b);
    if (project.priceMin && !project.soldOut && project.status !== 'COMPLETED' && priced.length > 2) {
      const cheaper = priced.filter((v) => v < project.priceMin).length;
      compare.push(`Its starting price of ${formatPrice(project.priceMin)} is ${cheaper === 0 ? 'the lowest' : cheaper === priced.length - 1 ? 'the highest' : `higher than ${cheaper} and lower than ${priced.length - 1 - cheaper}`} of the ${priced.length} projects in ${areaName} with a published price, which run from ${formatPrice(priced[0])} to ${formatPrice(priced[priced.length - 1])}.`);
    }
    const sameYear = project.estCompletion && project.status !== 'COMPLETED' && !completionInfo(project.estCompletion, project.status).overdue ? peers.filter((q) => q.id !== project.id && q.estCompletion === project.estCompletion && q.status !== 'COMPLETED') : [];
    if (sameYear.length) compare.push(`${sameYear.length === 1 ? 'One other project' : `${sameYear.length} other projects`} in ${areaName} ${sameYear.length === 1 ? 'is' : 'are'} also due in ${project.estCompletion}: ${sameYear.slice(0, 4).map((q) => q.name).join(', ')}${sameYear.length > 4 ? ' and others' : ''}.`);
  }

  const listingSchema = generateRealEstateListingSchema(project);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Properties', url: 'https://preconstructionmiami.net/new-condos' },
    ...(project.neighborhood
      ? [{ name: project.neighborhood.name, url: `https://preconstructionmiami.net/new-condos-${project.neighborhood.slug}` }]
      : []),
    { name: project.name, url: `https://preconstructionmiami.net/properties/${project.slug}` },
  ]);

  // Defensive: amenities may be stored as string, array, or null
  let amenities: string[] = [];
  if (Array.isArray(project.amenities)) {
    amenities = project.amenities;
  } else if (typeof project.amenities === 'string') {
    try { amenities = JSON.parse(project.amenities); } catch { amenities = []; }
  }
  const projectImages = (project.images as any) || {};
  const galleryImages = Array.isArray(projectImages.gallery) ? projectImages.gallery as { url: string; alt?: string; type?: 'rendering' | 'photo' | 'aerial' }[] : [];
  const floorPlanImages = Array.isArray(projectImages.floorPlans) ? projectImages.floorPlans as { url: string; label?: string }[] : [];

  // The 3D tile: this tower with the nearest listed towers from the same area, tallest first
  const skyline = await getSkyline();
  const tower = skyline.find((s) => s.slug === project.slug) || null;
  const around = tower
    ? skyline.filter((s) => s.slug !== tower.slug && s.status !== 'COMPLETED' && s.neighborhoodSlug && s.neighborhoodSlug === tower.neighborhoodSlug).slice(0, 5)
    : [];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-muted mb-5 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-accent-green transition-colors">Home</Link>
          <span className="text-text-muted/40">/</span>
          <Link href="/new-condos" className="hover:text-accent-green transition-colors">Properties</Link>
          {project.neighborhood && (
            <>
              <span className="text-text-muted/40">/</span>
              <Link href={`/new-condos-${project.neighborhood.slug}`} className="hover:text-accent-green transition-colors">
                {project.neighborhood.name}
              </Link>
            </>
          )}
          <span className="text-text-muted/40">/</span>
          <span className="text-text-primary font-medium">{project.name}</span>
        </nav>

        {/* Header: stage, name, address and the four numbers a buyer looks for first */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
              <span className="eyebrow !text-text-muted">{CATEGORY_LABELS[project.category] || project.category}</span>
              <StatusBadge status={project.status} soldOut={project.soldOut} />
            </div>
            <h1 className="mt-3 text-[40px] md:text-[64px] leading-[1.02] tracking-[-0.055em] text-text-primary">{project.name}</h1>
            {project.address && <p className="mt-3 text-text-muted">{project.address}</p>}
            {project.developer && (
              <p className="mt-1 text-text-muted">
                by <Link href={`/developers/${project.developer.slug}`} className="text-text-primary font-medium underline decoration-border underline-offset-4 hover:text-accent-green">{project.developer.name}</Link>
              </p>
            )}
            {officialSite && (
              <p className="text-sm mt-1">
                <a href={officialSite} target="_blank" rel="noopener nofollow" className="text-text-muted underline decoration-border underline-offset-4 hover:text-accent-green hover:decoration-accent-green transition-colors">
                  Official project website ({new URL(officialSite).hostname.replace(/^www\./, '')})
                </a>
              </p>
            )}
          </div>
          <FollowButton projectId={project.id} projectName={project.name} className="self-start md:self-end" />
        </div>
        <dl className="mt-6 grid grid-cols-2 md:grid-cols-4 border-y border-border">
          {[
            { label: 'Price', value: formatPriceRange(project.priceMin, project.priceMax) },
            { label: 'Total units', value: project.totalUnits ? `${project.totalUnits} residences` : 'Not yet published' },
            { label: 'Floors', value: project.floors ? `${project.floors} storeys` : 'Not yet published' },
            { label: completionInfo(project.estCompletion, project.status).label, value: completionInfo(project.estCompletion, project.status).value },
          ].map((spec, i) => (
            <div key={spec.label} className={`py-4 md:py-5 ${i % 2 ? 'pl-4 border-l border-border' : ''} ${i === 2 ? 'max-md:border-t md:pl-6 md:border-l' : ''} ${i === 3 ? 'max-md:border-t md:pl-6' : ''} ${i === 1 ? 'md:pl-6' : ''}`}>
              <dt className="text-[13px] text-text-muted">{spec.label}</dt>
              <dd className="mt-1 font-display text-[19px] md:text-[22px] font-bold tracking-[-0.03em] text-text-primary">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 mb-10">
          <p className="mb-3 text-[12px] text-text-muted">Prices shown are approximate and subject to change. Verify with the developer or a licensed agent.</p>
          <ListingHero slug={project.slug} name={project.name} status={project.status} soldOut={project.soldOut} main={project.mainImageUrl || null} gallery={galleryImages} tower={tower} around={around} />
          {/* Shown only once the photo source has been confirmed as the developer's own */}
          {projectImages.credit?.confirmed && (
            <p className="mt-2 text-[11px] text-text-muted/60">
              Renderings courtesy of the developer. Images are artist&apos;s conceptual renderings and may differ from the finished building.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {project.unitTypes && (
              <div className="glass-panel rounded-xl p-4">
                <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Unit Types</div>
                <div className="text-text-primary font-medium">{project.unitTypes}</div>
              </div>
            )}

            {project.depositStructure && (
              <div className="bg-accent-green/5 border border-accent-green/20 rounded-xl p-4">
                <div className="text-xs text-accent-green uppercase tracking-wider mb-1">Deposit Structure</div>
                <div className="text-text-primary font-medium">{project.depositStructure}</div>
              </div>
            )}

            {/* Description — single unified content section */}
            {(project.longDescription || project.description) && (
              <div className="prose prose-invert prose-sm max-w-none
                prose-headings:text-text-primary prose-headings:font-semibold
                prose-h2:text-lg prose-h2:mt-10 prose-h2:mb-3 prose-h2:pl-4 prose-h2:border-l-[3px] prose-h2:border-accent-green/60
                prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2
                prose-p:text-text-muted prose-p:leading-relaxed prose-p:mb-4
                prose-li:text-text-muted prose-li:leading-relaxed
                prose-strong:text-text-primary prose-strong:font-semibold
                prose-a:text-accent-green prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                prose-hr:border-border prose-hr:my-8
                prose-ul:space-y-1 prose-ul:mb-4
              ">
                <Markdown
                  components={{
                    a: ({ href, children }) => {
                      if (href?.startsWith('/')) {
                        return <a href={href}>{children}</a>;
                      }
                      return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
                    },
                    h2: ({ children }) => (
                      <h2 className="text-lg font-semibold text-text-primary mt-10 mb-3 pl-4 border-l-[3px] border-accent-green/60">{children}</h2>
                    ),
                  }}
                >
                  {project.longDescription || project.description}
                </Markdown>
              </div>
            )}

            {compare.length > 0 && project.neighborhood && (
              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">How it compares in {project.neighborhood.name}</h2>
                <p className="text-text-muted leading-relaxed">{compare.join(' ')}</p>
                <p className="mt-3">
                  <Link href={`/new-condos-${project.neighborhood.slug}`} className="text-sm font-medium text-accent-green link-underline">Compare every new project in {project.neighborhood.name}</Link>
                </p>
              </section>
            )}

            {/* Amenities */}
            {amenities.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {amenities.map((amenity: string) => (
                    <div key={amenity} className="flex items-center gap-2 text-sm text-text-muted">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-green flex-shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery */}
            <div id="gallery" className="scroll-mt-24"><ImageGallery images={galleryImages} projectName={project.name} /></div>

            {/* Floor Plans — gated */}
            <TowerModelViewer slug={project.slug} name={project.name} />
            <FloorPlans floorPlans={floorPlanImages} projectId={project.id} projectName={project.name} />

            {/* Architect */}
            {project.architect && (
              <div className="glass-panel rounded-xl p-4">
                <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Architect</div>
                <div className="text-text-primary font-medium"><ArchitectLinks field={project.architect} profiles={architectProfiles} /></div>
              </div>
            )}

            {/* Published rental rule, where a list covers this building */}
            {(() => { const r = rentalForPath(`/properties/${project.slug}`); return r ? <RentalRuleCard name={project.name} rental={r} /> : null; })()}

            {/* Rail stations close by (county open data, straight-line distance) */}
            {(() => {
              const near = stationsNear(Number(project.latitude), Number(project.longitude));
              if (!near.length) return null;
              return (
                <div className="glass-panel rounded-xl p-4">
                  <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Rail nearby</div>
                  <ul className="text-text-primary font-medium space-y-0.5">
                    {near.map((s) => (
                      <li key={s.system}>{s.name} station ({s.system}), {distanceText(s.miles)} away</li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-xs text-text-muted">
                    Straight-line distance from the project&rsquo;s map position; the walk is longer. Station data: Miami-Dade County.{' '}
                    <Link href={`/miami-3d?project=${project.slug}&transit=1`} className="text-accent-green hover:underline">See the lines on the 3D map</Link>
                  </p>
                </div>
              );
            })()}

            {/* FAQ Section */}
            {project.faqJson && Array.isArray(project.faqJson) && project.faqJson.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {(project.faqJson as { question: string; answer: string }[]).map((faq, i) => (
                    <details key={i} className="glass-panel rounded-xl group">
                      <summary className="cursor-pointer p-4 flex items-center justify-between text-text-primary font-medium hover:text-accent-green transition-colors">
                        {faq.question}
                        <svg className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-4 pb-4 text-text-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                      '@context': 'https://schema.org',
                      '@type': 'FAQPage',
                      mainEntity: (project.faqJson as { question: string; answer: string }[]).map(faq => ({
                        '@type': 'Question',
                        name: faq.question,
                        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                      })),
                    }),
                  }}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="sticky top-24 scroll-mt-24" id="inquire">
              {project.soldOut && (
                <p className="mb-4 rounded-2xl border-2 border-ink bg-surface px-4 py-3 text-sm text-text-primary">
                  <span className="font-semibold">This project is sold out.</span> Use the form to ask about resale units here or similar projects nearby.
                </p>
              )}
              <InquiryForm projectId={project.id} projectName={project.name} />

              {/* Form disclaimer */}
              <p className="text-[10px] text-text-muted/50 mt-3 px-1 leading-relaxed">
                By submitting this form, you agree to our{' '}
                <Link href="/terms" className="underline hover:text-text-muted">Terms of Service</Link> and{' '}
                <Link href="/privacy" className="underline hover:text-text-muted">Privacy Policy</Link>.
                PreConstructionMiami partners with licensed local real estate professionals to assist you.
                We are an informational platform and do not directly participate in real estate transactions.
              </p>

              {/* Neighborhood link */}
              {project.neighborhood && (
                <Link
                  href={`/new-condos-${project.neighborhood.slug}`}
                  className="mt-6 block card p-5 group hover:border-accent-green/30 transition-all"
                >
                  <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Neighborhood</div>
                  <div className="text-text-primary text-lg font-semibold group-hover:text-accent-green transition-colors">
                    {project.neighborhood.name}
                  </div>
                  <div className="text-accent-green text-sm mt-1">View all projects &rarr;</div>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Finished buildings nearby */}
        {nearby.length >= 2 && (
          <div className="mt-20 pt-10 border-t border-border">
            <h2 className="text-2xl font-semibold text-text-primary">Finished condo buildings near {project.name}</h2>
            <p className="mt-2 max-w-2xl text-text-muted">
              Buildings already standing within a ten-minute walk. Units in them are bought and sold on the resale market, which makes them the natural comparison for a new project.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((b) => (
                <li key={b.id}>
                  <Link href={`/buildings/${b.slug}`} className="block h-full rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-text-primary">
                    <span className="block font-semibold text-text-primary">{b.name}</span>
                    <span className="mt-1 block text-sm text-text-muted">
                      {[b.yearBuilt ? `Built ${b.yearBuilt}` : null, b.floors ? `${b.floors} storeys` : null, b.totalUnits ? `${b.totalUnits.toLocaleString('en-US')} residences` : null].filter(Boolean).join(' · ') || 'Condo building'}
                    </span>
                    <span className="mt-2 block text-sm text-text-muted">{Math.max(1, Math.round(b.distanceM / 80))} min walk{b.address ? ` · ${b.address.split(',')[0]}` : ''}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related Projects */}
        {(relatedProjects || []).length > 0 && (
          <div className="mt-20 pt-10 border-t border-border">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">
              More in {project.neighborhood?.name || 'This Area'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
              {(relatedProjects || []).map((p: any) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
