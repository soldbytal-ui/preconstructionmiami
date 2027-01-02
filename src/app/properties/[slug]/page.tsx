import PlaceStage from '@/components/place/PlaceStage';
import { paint } from '@/lib/place-colors';
import SHARE_CARDS from '@/lib/share-cards.json';
import { rentalForPath } from '@/lib/rentalPolicies';
import RentalRuleCard from '@/components/rentals/RentalRuleCard';
// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;
// Made at publish time from the saved copy of the data, so no visitor waits for a page's first load
export async function generateStaticParams() {
  const { data } = await supabase.from('projects').select('slug');
  return (data || []).map((r: any) => ({ slug: r.slug }));
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import NewsMentions from '@/components/news/NewsMentions';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { countyAt } from '@/lib/closing-costs';
import { taxCity, yearlyTax } from '@/lib/property-tax';
import { formatPrice, STATUS_LABELS, CATEGORY_LABELS, completionInfo, currentCompletion, thumbUrl } from '@/lib/utils';
import { generateRealEstateListingSchema, generateBreadcrumbSchema, fitDesc, pickTitle, DEFAULT_OG } from '@/lib/seo';
import Markdown from 'react-markdown';
import InquiryForm from '@/components/projects/InquiryForm';
import { heroPhone } from '@/lib/hero-phone';
import { pairsWith, pairSlug } from '@/lib/compare';
import { DETAILS } from '@/lib/listing-details';
import { progressOf, HEAD, LOOKED } from '@/lib/progress';
import { firstDate } from '@/lib/first-dates';
import { ON_HOLD, SALES_PAUSED, holdWord } from '@/lib/on-hold';
import { DEPOSITS } from '@/lib/deposits';
import { FACTS, SRC, CHECKED, fromPrice, withoutPrices } from '@/lib/sourced';
import FloorStory from '@/components/next/FloorStory';
import TulaPicker from '@/components/next/TulaPicker';
import RealView from '@/components/next/RealView';
import Money from '@/components/next/Money';
import Steps from '@/components/next/Steps';
import FollowButton from '@/components/account/FollowButton';
import { getSkyline } from '@/lib/skyline';
import ProjectCard from '@/components/projects/ProjectCard';
import { buildingsNear } from '@/lib/buildings';
import ImageGallery from '@/components/projects/ImageGallery';
import verifiedSites from '../../../../data/verified-websites.json';
import { stationsNear, distanceText } from '@/lib/transit';
import { word } from '@/lib/around';
import { aroundListing } from '@/lib/around-data';
import FloorPlans from '@/components/projects/FloorPlans';
import ArchitectLinks from '@/components/projects/ArchitectLinks';
import { architectProfileSlugs } from '@/lib/architects';

// Picture hosts browsers can no longer open (the Onda site's security certificate is for another name, December 2026). The listing keeps the links.
const GONE_HOSTS = /^https:\/\/ondaresidences\.com\//;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await supabase
    .from('projects')
    .select('*, neighborhood:neighborhoods(*), developer:developers(name)')
    .eq('slug', slug)
    .single();

  if (!project) return { title: 'Project Not Found' };

  // A few towers stand in a town that has no area page of its own; search results name that town
  const town = (project.address || '').split(',')[1]?.replace(/\bFL\b.*$/, '').trim();
  const area = town && !['Miami', 'Miami Beach'].includes(town) ? town : project.neighborhood?.name || 'Miami';
  const n = project.name;
  const title = pickTitle(project.status === 'COMPLETED' ? [
    `${n} | New Condos in ${area}`,
    `${n} | Condos in ${area}`,
    `${n} | New Condos`,
    n,
  ] : [
    `${n} | Pre-Construction Condos in ${area}`,
    `${n} | Pre-Construction in ${area}`,
    `${n} | New Condos in ${area}`,
    `${n} | Pre-Construction Condos`,
    n,
  ]);
  // Built from the listing's own fields so search results never show a stale storey count or price
  const stage: Record<string, string> = { PRE_LAUNCH: 'planned', PRE_CONSTRUCTION: 'planned', UNDER_CONSTRUCTION: 'under-construction', NEAR_COMPLETION: 'nearly finished', COMPLETED: 'completed' };
  const what = `${project.floors ? `${project.floors}-storey ` : ''}${ON_HOLD[slug] ? holdWord(slug) : stage[project.status] || 'new'} condo ${project.floors && project.floors >= 12 ? 'tower' : 'project'}`;
  const description = fitDesc([
    `${project.name} is a ${what} in ${area}${project.developer?.name ? ` by ${project.developer.name.replace(/\.$/, '')}` : ''}.`,
    project.totalUnits ? `${project.totalUnits.toLocaleString()} residences${project.soldOut ? ', sold out' : project.priceMin ? ` from ${formatPrice(project.priceMin)}` : ''}.` : project.priceMin && !project.soldOut ? `From ${formatPrice(project.priceMin)}.` : '',
    completionInfo(project.estCompletion, project.status).sentence,
    'Photos, facts and its place on the 3D map.',
  ].filter(Boolean).join(' '), 160);
  // no photo yet: share a card with our own tower illustration (scripts/share-cards.py)
  const share = project.mainImageUrl || ((SHARE_CARDS as string[]).includes(slug) ? `https://preconstructionmiami.net/share/${slug}.jpg` : '');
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
      ...(share && { images: [{ url: share, alt: project.name }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(share && { images: [share] }),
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
  // Stored text names the completion year it was written with; keep it true to the project's present date and stage
  const upToDate = (t: any) => (typeof t === 'string' ? currentCompletion(t, project.estCompletion, project.status).replace(/\b(Co|Inc|Corp)\.\./g, '$1.') : t);
  project.description = upToDate(project.description); project.longDescription = upToDate(project.longDescription);
  if (Array.isArray(project.faqJson)) project.faqJson = (project.faqJson as any[]).map((f) => ({ ...f, question: project.status === 'COMPLETED' && typeof f.question === 'string' ? f.question.replace(/^When will (.+) be completed\?$/, 'When was $1 completed?') : f.question, answer: upToDate(f.answer) }));
  // The written text quotes prices that have no source on record: those sentences are left out
  project.longDescription = withoutPrices(project.longDescription); project.description = withoutPrices(project.description);
  if (Array.isArray(project.faqJson)) project.faqJson = (project.faqJson as any[]).filter((f) => !/\$\s?\d/.test(String(f.answer)) && !/price|cost/i.test(String(f.question)));
  const architectProfiles = project.architect ? await architectProfileSlugs() : new Set<string>();

  const { data: relatedProjects } = await supabase
    .from('projects')
    .select(CARD_COLUMNS)
    .eq('neighborhoodId', project.neighborhoodId)
    .neq('id', project.id)
    .limit(3);

  // 2026 property tax on the starting price, for listings still for sale in a city whose rate we have
  const taxKey = project.priceMin && !project.soldOut ? taxCity(project.address, project.neighborhood?.slug) : null;
  const yearTax = taxKey ? Math.round(yearlyTax(Number(project.priceMin), taxKey) / 100) * 100 : 0;

  // Finished condo buildings a short walk away: what a buyer can compare this project with today
  const nearby = await buildingsNear(project.latitude, project.longitude);
  // Linked only when this exact address was checked to be the project's own or its developer's site (data/verified-websites.json)
  const officialSite = project.websiteUrl && (verifiedSites.sites as Record<string, string>)[project.slug] === project.websiteUrl ? project.websiteUrl : null;

  // Comparison pages this project is part of
  const vs = pairsWith(project.slug), { data: vsNames } = vs.length ? await supabase.from('projects').select('slug, name, status').in('slug', vs.map((p) => p.find((q) => q !== project.slug)!)) : { data: [] as any[] };
  const versus = vs.flatMap((p) => { const o = (vsNames || []).find((q: any) => q.slug !== project.slug && p.includes(q.slug) && q.status !== 'COMPLETED'); return o ? [{ href: `/compare/${pairSlug(p)}`, name: o.name as string }] : []; });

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
    const sameYear = /\d/.test(project.estCompletion || '') && project.status !== 'COMPLETED' && !completionInfo(project.estCompletion, project.status).overdue ? peers.filter((q) => q.id !== project.id && q.estCompletion === project.estCompletion && q.status !== 'COMPLETED') : [];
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
  const galleryImages = (Array.isArray(projectImages.gallery) ? projectImages.gallery as { url: string; alt?: string; type?: 'rendering' | 'photo' | 'aerial' }[] : []).filter((g) => !GONE_HOSTS.test(g?.url || ''));
  const floorPlanImages = Array.isArray(projectImages.floorPlans) ? projectImages.floorPlans as { url: string; label?: string }[] : [];

  // The 3D tile: this tower with the nearest listed towers from the same area, tallest first
  const skyline = await getSkyline();
  const tower = skyline.find((s) => s.slug === project.slug) || null;
  const around = tower
    ? skyline.filter((s) => s.slug !== tower.slug && s.status !== 'COMPLETED' && s.neighborhoodSlug && s.neighborhoodSlug === tower.neighborhoodSlug).slice(0, 5)
    : [];

  // Towers planned or being built close by: what may rise in front of a given floor
  const rising = await aroundListing(project as any, skyline);
  const ci = completionInfo(project.estCompletion, project.status);
  // Its completion year's list across South Florida (year pages, or the written guides for 2026 and 2028)
  const dueYear = project.status !== 'COMPLETED' && !ci.overdue ? Number(String(project.estCompletion || '').match(/\b(20\d\d)\b/)?.[1]) : NaN;
  const yearHref = ({ 2026: '/blog/new-miami-condos-completing-2026', 2027: '/new-condos/completing/2027', 2028: '/blog/new-miami-condos-completing-2028', 2029: '/new-condos/completing/2029', 2030: '/new-condos/completing/2030' } as Record<number, string>)[dueYear];
  const photoCount = new Set([project.mainImageUrl, ...galleryImages.map((g) => g.url)].filter(Boolean)).size;
  const sizes = project.sizeRangeMin && project.sizeRangeMax ? `${Number(project.sizeRangeMin).toLocaleString('en-US')} to ${Number(project.sizeRangeMax).toLocaleString('en-US')} sq ft` : null;
  const near = stationsNear(Number(project.latitude), Number(project.longitude));
  const rental = rentalForPath(`/properties/${project.slug}`);
  const faqs = project.faqJson && Array.isArray(project.faqJson) ? (project.faqJson as { question: string; answer: string }[]) : [];
  const done = project.status === 'COMPLETED', tula = project.slug === 'tula-residences', tall = Number(project.floors) > 1 && rising.heightM > 0;
  const hero: string | null = tula ? '/next/tula-hero.webp' : project.mainImageUrl;
  const two = [...new Set(galleryImages.map((x) => x.url).filter((u) => u && u !== hero && u !== project.mainImageUrl))].slice(0, 2);
  const backdrop: string | null = galleryImages.map((x) => x.url).find((u) => u && u !== hero) || project.mainImageUrl;
  const credit = projectImages.credit?.label ? String(projectImages.credit.label) : done ? 'Picture supplied by the developer' : 'Developer’s rendering';
  const detail = DETAILS[project.slug], progress = done ? null : progressOf(project.slug), moved = done ? null : firstDate(project.slug, project.estCompletion);
  const sourced = done ? undefined : FACTS[project.slug], source = sourced?.src ? SRC[sourced.src] : null, steps = sourced?.steps || [];
  const stageLine: Record<string, string> = { PRE_LAUNCH: 'Construction has not started', PRE_CONSTRUCTION: 'Construction has not started', UNDER_CONSTRUCTION: 'It is under construction', NEAR_COMPLETION: 'It is nearly finished', COMPLETED: 'It is finished' };
  const opening = `${[project.totalUnits && `${Number(project.totalUnits).toLocaleString('en-US')} homes`, project.floors && `${project.floors} ${project.floors === 1 ? 'floor' : 'floors'}`].filter(Boolean).join(' on ') || 'New homes'}${project.neighborhood ? ` in ${project.neighborhood.name}` : ''}${project.developer ? `, by ${project.developer.name.replace(/\.$/, '')}` : ''}. ${ON_HOLD[project.slug] || (SALES_PAUSED[project.slug] ? `${stageLine[project.status]}. ${SALES_PAUSED[project.slug]}` : stageLine[project.status]) || ''}${!done && !SALES_PAUSED[project.slug] && !ci.overdue && /20\d\d/.test(ci.value) ? `, with completion expected in ${ci.value}` : ''}.`;
  const Expand = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" /></svg>;
  const Out = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;

  // GPT redesign (Dec 2026): markup and class names follow docs/redesign-design-and-checklist.html, styles in gpt.css
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }) }} />
      )}

      <div className="n project pt-14 min-[1140px]:pt-[70px]" style={paint(project.neighborhood?.slug)}>
        <header className={`open${hero ? '' : ' drawn'}${two.length === 2 ? ' hastwo' : ''}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {hero ? <picture>{heroPhone(hero) && <source media="(max-width: 760px)" srcSet={heroPhone(hero)!} />}<img src={hero} alt={hero.startsWith('/next/') ? `Our 3D illustration of ${project.name}` : `${project.name}, developer’s rendering`} {...(thumbUrl(hero) !== hero ? { srcSet: `${thumbUrl(hero)} 720w, ${hero} 1600w`, sizes: '100vw' } : {})} fetchPriority="high" /></picture>
            // eslint-disable-next-line @next/next/no-img-element
            : <img src={`/next/tower/${project.slug}.webp`} alt={`Our 3D illustration of ${project.name}`} fetchPriority="high" />}
          <nav aria-label="Breadcrumb" className="path"><Link href="/">Home</Link> / <Link href="/new-condos">All new condos</Link>{project.neighborhood && <> / <Link href={`/new-condos-${project.neighborhood.slug}`}>{project.neighborhood.name}</Link></>}</nav>
          <div><h1>{project.name}</h1><p>{opening}</p>
            <div className="row">{tall ? <a className="btn mint" href={tula ? '#plans' : '#around'}>{tula ? 'Choose a home' : 'Pick a floor'}</a> : null}<a className="btn clear" href="#inquire">Get prices and availability</a></div></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {two.length === 2 && <div className="two" aria-hidden="true">{two.map((u) => <img key={u} src={thumbUrl(u) || u} alt="" loading="lazy" />)}</div>}
          <small>{hero ? (hero.startsWith('/next/') ? 'Our 3D illustration, from published plans' : credit) : 'Our 3D illustration'}</small>
        </header>
        <dl className="facts">
          <div><dt>Where</dt><dd>{project.address || project.neighborhood?.name || 'Not yet published'}</dd></div>
          <div><dt>Price</dt><dd>{project.soldOut ? 'Sold out' : fromPrice(project.slug) && !done ? fromPrice(project.slug) : done ? 'Resale prices vary' : 'Ask for the current price'}</dd></div>
          <div><dt>Homes and floors</dt><dd>{[project.totalUnits && `${Number(project.totalUnits).toLocaleString('en-US')} homes`, project.floors && `${project.floors} floors`].filter(Boolean).join(', ') || 'Not yet published'}</dd></div>
          <div><dt>{ci.label === 'Est. Completion' ? 'Estimated completion' : ci.label}</dt><dd>{ci.value}</dd></div>
          {project.developer && <div><dt>Developer</dt><dd><Link href={`/developers/${project.developer.slug}`}>{project.developer.name}</Link></dd></div>}
          {project.architect && <div><dt>Architect</dt><dd><ArchitectLinks field={project.architect} profiles={architectProfiles} /></dd></div>}
          <div><dt>Status</dt><dd>{[project.soldOut ? 'Sold out' : ON_HOLD[project.slug] ? 'On hold' : STATUS_LABELS[project.status] || project.status, ON_HOLD[project.slug]].filter(Boolean).join('. ')}</dd></div>
          <div className="keep g"><FollowButton gpt projectId={project.id} projectName={project.name} /></div>
        </dl>

        {project.latitude && project.longitude && project.floors ? (
          <PlaceStage className="site" label={`Simple 3D model of ${project.name} among its neighbors`} style={paint(project.neighborhood?.slug)}
            shape={{ lat: Number(project.latitude), lon: Number(project.longitude), n: String(project.address || '').split(' ')[0], build: 1, floors: Number(project.floors), ...(project.heightM && project.heightIsPublished ? { m: Number(project.heightM) } : {}), ...(done ? { done: 1 as const } : {}) }}>
            <div className="bp-cover"><div className="bp-id"><h2>{done ? 'Where it stands' : 'Where it will stand'}</h2><p>{project.name} among its real neighbors. The block shows {project.heightM && project.heightIsPublished ? 'its height' : 'its number of floors'}, not the architect’s design.</p></div></div>
          </PlaceStage>
        ) : null}

        {tula && <TulaPicker />}
        {tall && <FloorStory title={tula ? 'What rises around you.' : undefined} slug={project.slug} name={project.name} floors={Number(project.floors)} heightM={rising.heightM} towers={rising.towers} done={done}
          lead={rising.towers.length ? `${rising.towers.length === 1 ? 'One new tower is' : `${word(rising.towers.length).replace(/^./, (c) => c.toUpperCase())} new towers are`} planned or under construction within 2,000 feet, about a seven-minute walk. Choose a floor to see which would rise above it.` : 'Move up the tower to see how high each floor stands. We track no other new tower within 2,000 feet.'} />}

        {project.latitude && project.longitude
          ? <RealView slug={project.slug} name={project.name} lat={Number(project.latitude)} lng={Number(project.longitude)} heightM={(project.floors || 15) * 3.5} pic={backdrop} credit={credit} done={done}
              text={done ? 'Fly around the building and its surroundings.' : 'See where the tower will stand among today’s buildings, then choose a floor to look at the view from there. The city takes a few seconds to sharpen.'} />
          : null}

        {!done && !project.soldOut && (
          <section className="band" id="price"><div className="in"><h2>What you pay, and when.</h2>
            {sourced?.from && source
              ? <Money types={sourced.types || [['Starting price', sourced.from]]} words={sourced.words || null} note={`starting price${sourced.note ? `, ${sourced.note}` : ''}`} plan={sourced.deposits?.plan || null} />
              : sourced?.deposits ? <Money types={[['', 0]]} words="Ask for the current price." note="" plan={sourced.deposits.plan} />
              : <p className="big ask-price"><b>Ask for the current price.</b></p>}
            {sourced?.from && source
              ? <p className="fine cite">Price as published by <a href={source.url} target="_blank" rel="noopener nofollow">{source.name}</a>, {source.date}.{source.date.startsWith('read') ? '' : ` Checked ${CHECKED}.`} Prices move as homes sell, so ask for the current list before you decide.</p>
              : <p className="lead">We only show a price when we can name its source, and we have not found one for {project.name} yet.</p>}
            {sourced?.deposits && <p className="fine cite">Deposit plan as listed by <a href={sourced.deposits.url} target="_blank" rel="noopener nofollow">{sourced.deposits.src}</a>, {sourced.deposits.date}. {sourced.deposits.note ? `${sourced.deposits.note} ` : ''}Plans can change, and if a step has already passed, ask whether that payment is due when you sign. <Link href="/miami-condo-deposit-schedules">Compare {Object.keys(DEPOSITS).length} deposit plans</Link></p>}
            {!sourced?.deposits && <p className="lead">The deposit plan for {project.name} is not published here yet. These Florida rules apply to every contract for a home that is not finished.</p>}
            <div className="law"><p><b>First 10%</b> of the price stays in escrow while the building is unfinished.</p><p><b>Above 10%</b> the developer may use your deposit for construction, but only if the contract says so in bold.</p><p><b>15 days</b> to cancel, counted from signing and receiving the developer’s documents.</p></div>
            <p className="fine">Florida Statutes 718.202 and 718.503 (2026), checked December 15, 2026. General information, not legal advice. <Link href="/florida-condo-buyer-rights">How Florida protects deposits</Link></p>
          </div></section>
        )}

        {steps.length > 1 && (
          <section className="time" id="timeline"><div className="in"><h2>{done ? 'How it got here.' : 'How far along it is.'}</h2><Steps steps={steps} now={Math.max(0, steps.length - 2)} />
            <p className="fine">Dates as published by {source ? <a href={source.url} target="_blank" rel="noopener nofollow">{source.name}</a> : 'the press'} and in <Link href="/news">our development news</Link>. Checked {CHECKED}. Completion dates often move. <Link href="/florida-condo-buyer-rights#late-or-cancelled">What happens to your deposit if a building is late</Link></p></div></section>
        )}
      </div>

      <div className="g page p3 details">
        <div className="wrap">
          <div className="sectitle"><div><h2>Everything we know about {project.name}</h2></div></div>
          <div className="actions">
            {photoCount > 0 && <a href="#gallery" className="soft">Show all {photoCount} photos<Expand /></a>}
            {tower && <Link href={`/miami-3d?project=${project.slug}`} className="soft"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5m-9 5v10m0-10L3 7" /></svg>See it on the 3D map<Out /></Link>}
            {officialSite && <a href={officialSite} target="_blank" rel="noopener nofollow" className="soft">Official website<Out /></a>}
          </div>
          <p>Prices shown are approximate and subject to change. Verify with developer or licensed agent.{projectImages.credit?.confirmed ? ' Images are artist’s conceptual renderings and may differ from the finished building.' : ''}</p>

          <div className="split">
            <div>
              {(project.longDescription || project.description) && (
                <div className="story">
                  <Markdown components={{ a: ({ href, children }) => href?.startsWith('/') ? <a href={href}>{children}</a> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> }}>
                    {project.longDescription || project.description}
                  </Markdown>
                </div>
              )}

              {progress && (
                <section className="gblock" id="progress">
                  <div className="sectitle"><div><h2>Is it going ahead?</h2></div></div>
                  <div className="story"><p><strong>{HEAD[progress.stage]}</strong> {progress.text}</p>
                    {moved && <p>The first finish date we found was {moved.first}, in <a href={moved.url} target="_blank" rel="noopener nofollow">{moved.source}</a> on {moved.day}. It is now listed for {moved.now}. Dates move on many new buildings, so check the outside completion date in the contract.</p>}</div>
                  <p className="muted">Source: <a href={progress.source.url} target="_blank" rel="noopener nofollow">{progress.source.name}</a>, {progress.source.date}. We last looked on {LOOKED}. A newer report may exist.</p>
                </section>
              )}

              {detail && (
                <section className="gblock" id="details">
                  <div className="sectitle"><div><h2>The homes and the building</h2></div></div>
                  <div className="story">{detail.text.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}</div>
                  <p className="muted">Source: {detail.src.map((s, i) => <span key={s.url}>{i > 0 && ' and '}<a href={s.url} target="_blank" rel="noopener nofollow">{s.name}</a>, {s.date}</span>)}.{!done && ' Plans change before a building is finished, so check the current documents.'}</p>
                </section>
              )}

              <section className="gblock" id="facts">
                <div className="sectitle"><div><h2>Project facts</h2></div></div>
                <dl className="facts">
                  <div><dt>Address</dt><dd>{project.address || 'Not yet published'}</dd></div>
                  <div><dt>Floors</dt><dd>{project.floors || 'Not yet published'}</dd></div>
                  <div><dt>Units</dt><dd>{project.totalUnits ? `${project.totalUnits} residences` : 'Not yet published'}</dd></div>
                  <div><dt>Height</dt><dd>{project.heightM && project.heightIsPublished ? `${Math.round(Number(project.heightM) * 3.28084).toLocaleString('en-US')} ft` : 'Not yet published'}</dd></div>
                  <div><dt>Price per sq ft</dt><dd>{project.pricePerSqft ? `$${Number(project.pricePerSqft).toLocaleString('en-US')}` : 'Price not yet published'}</dd></div>
                  {project.priceMin && !project.soldOut && project.latitude ? <div><dt>Closing costs</dt><dd><a href={`/closing-cost-calculator#price=${Math.round(Number(project.priceMin))}&county=${countyAt(Number(project.latitude))}&name=${encodeURIComponent(project.name)}`}>Estimate them from the starting price</a></dd></div> : null}
                  {taxKey && yearTax > 0 ? <div><dt>Property tax</dt><dd>About ${yearTax.toLocaleString('en-US')} a year on the starting price if it is not your main home. <a href={`/monthly-cost-calculator#price=${Math.round(Number(project.priceMin))}&city=${taxKey}&name=${encodeURIComponent(project.name)}`}>Work out your monthly cost</a></dd></div> : null}
                  <div><dt>Residence sizes</dt><dd>{sizes || detail?.sizes || 'Not yet published'}</dd></div>
                  {project.unitTypes && <div><dt>Unit types</dt><dd>{project.unitTypes}</dd></div>}
                  <div><dt>Deposit structure</dt><dd>{project.depositStructure || 'Not yet published'}{project.depositStructure && <> <Link href="/florida-condo-buyer-rights">How Florida protects deposits</Link></>}</dd></div>
                  <div><dt>{ci.label === 'Est. Completion' ? 'Estimated completion' : ci.label}</dt><dd>{ci.value}</dd></div>
                  {project.architect && <div><dt>Architect</dt><dd><ArchitectLinks field={project.architect} profiles={architectProfiles} /></dd></div>}
                  {project.developer && <div><dt>Developer</dt><dd><Link href={`/developers/${project.developer.slug}`}>{project.developer.name}</Link></dd></div>}
                  <div><dt>Category</dt><dd>{CATEGORY_LABELS[project.category] || project.category}</dd></div>
                  {officialSite && <div><dt>Official website</dt><dd><a href={officialSite} target="_blank" rel="noopener nofollow">{new URL(officialSite).hostname.replace(/^www\./, '')}</a></dd></div>}
                </dl>
              </section>

              {compare.length > 0 && project.neighborhood && (
                <section className="gblock" id="compare">
                  <div className="sectitle"><div><h2>How it compares in {project.neighborhood.name}</h2></div></div>
                  <p>{compare.join(' ')}</p>
                  <p><Link href={`/new-condos-${project.neighborhood.slug}`}>Compare every new project in {project.neighborhood.name}</Link>{yearHref && <> · <Link href={yearHref}>Every South Florida condo due in {dueYear}</Link></>}{project.status !== 'COMPLETED' && Number(project.totalUnits) > 0 && Number(project.totalUnits) <= 50 && <> · <Link href="/new-condos/boutique">Other small buildings</Link></>}{project.status === 'COMPLETED' && <> · <Link href="/new-condos/move-in-ready">Every new building that is already finished</Link></>}</p>
                </section>
              )}

              <NewsMentions href={`/properties/${project.slug}`} title={`${project.name} in the news`} />

              {amenities.length > 0 && (
                <section className="gblock" id="amenities">
                  <div className="sectitle"><div><h2>Amenities</h2></div></div>
                  <ul className="amenities">
                    {amenities.map((a: string) => <li key={a}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 13 5 5L20 6" /></svg>{a}</li>)}
                  </ul>
                </section>
              )}

              <section className="gblock scroll-mt-24" id="gallery">
                <ImageGallery images={galleryImages} projectName={project.name} />
              </section>

              <section className="gblock" id="floorplans">
                {floorPlanImages.length > 0
                  ? <FloorPlans floorPlans={floorPlanImages} projectId={project.id} projectName={project.name} />
                  : <><div className="sectitle"><div><h2>Floor plans</h2></div></div><p>Floor plans are not published here yet. <a href="#inquire">Request available plans</a>.</p></>}
              </section>

              {rental && <section className="gblock" id="rental"><RentalRuleCard name={project.name} rental={rental} /></section>}

              {near.length > 0 && (
                <section className="gblock" id="rail">
                  <div className="sectitle"><div><h2>Rail nearby</h2></div></div>
                  <ul>{near.map((st) => <li key={st.system}>{st.name} station ({st.system}), {distanceText(st.miles)} away</li>)}</ul>
                  <p>Straight-line distance from the project&rsquo;s map position; the walk is longer. Station data: Miami-Dade County. <Link href={`/miami-3d?project=${project.slug}&transit=1`}>See the lines on the 3D map</Link></p>
                </section>
              )}

              {faqs.length > 0 && (
                <section className="gblock" id="faq">
                  <div className="sectitle"><div><h2>Frequently Asked Questions</h2></div></div>
                  <div className="answers">
                    {faqs.map((f, i) => <div key={i}><h3>{f.question}</h3><div>{f.answer}</div></div>)}
                  </div>
                </section>
              )}
            </div>

            <aside id="inquire" className="scroll-mt-24">
              <div className="lg:sticky lg:top-24">
                {project.soldOut && <p><strong>This project is sold out.</strong> Use the form to ask about resale units here or similar projects nearby.</p>}
                <InquiryForm gpt projectId={project.id} projectName={project.name} />
              </div>
            </aside>
          </div>

          {nearby.length >= 2 && (
            <section className="gblock" id="finished">
              <div className="sectitle"><div><h2>Finished condo buildings near {project.name}</h2></div></div>
              <p>Buildings already standing within a ten-minute walk. Units in them are bought and sold on the resale market, which makes them the natural comparison for a new project.</p>
              <div className="nearby">
                {nearby.map((b) => (
                  <Link key={b.id} href={`/buildings/${b.slug}`}>
                    <span>{b.name}</span>
                    <span>{[b.yearBuilt ? `Built ${b.yearBuilt}` : null, b.floors ? `${b.floors} storeys` : null, b.totalUnits ? `${b.totalUnits.toLocaleString('en-US')} residences` : null].filter(Boolean).join(' · ') || 'Condo building'}</span>
                    <span>{Math.max(1, Math.round(b.distanceM / 80))} min walk{b.address ? ` · ${b.address.split(',')[0]}` : ''}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {project.status !== 'COMPLETED' && (
            <section className="gblock" id="versus">
              <div className="sectitle"><div><h2>Compare {project.name}</h2></div><Link href={`/compare?p=${project.slug}`} className="textlink">Compare with any condo</Link></div>
              {versus.length > 0
                ? <div className="nearby">{versus.map((v) => <Link key={v.href} href={v.href}><span>{project.name} vs {v.name}</span><span>Price, dates, homes and height</span></Link>)}</div>
                : <p>Put {project.name} next to one or two other new condos: price, dates, homes, height and deposits.</p>}
            </section>
          )}

          {(relatedProjects || []).length > 0 && (
            <section className="gblock" id="more">
              <div className="sectitle"><div><h2>More in {project.neighborhood?.name || 'this area'}</h2></div></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
                {(relatedProjects || []).map((p: any) => <ProjectCard key={p.id} project={p} />)}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
