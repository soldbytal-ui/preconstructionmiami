import Link from 'next/link';
import { onHold } from '@/lib/on-hold';
import FollowButton from '@/components/account/FollowButton';
import SafeImage from '@/components/ui/SafeImage';
import { fromPrice } from '@/lib/sourced';
import { formatPrice, CATEGORY_LABELS, STATUS_LABELS, thumbUrl, completionInfo } from '@/lib/utils';

type ProjectCardProps = {
  project: {
    slug: string;
    name: string;
    status: string;
    category: string;
    priceMin: number | null;
    soldOut?: boolean | null;
    priceMax: number | null;
    totalUnits: number | null;
    floors: number | null;
    estCompletion: string | null;
    mainImageUrl: string | null;
    neighborhood: { name: string; slug: string } | null;
    developer: { name: string } | null;
  };
};

// GPT redesign card (.prop in gpt.css). The .g wrapper only switches the stylesheet on; it adds no box.
export default function ProjectCard({ project }: ProjectCardProps) {
  const done = completionInfo(project.estCompletion, project.status).short;
  const stage = project.status === 'COMPLETED' ? 'completed' : project.status === 'UNDER_CONSTRUCTION' && !onHold(project) ? 'building' : project.status === 'NEAR_COMPLETION' ? 'near' : 'planned';
  const id = (project as any).id as string | undefined;
  return (
    <div className="g contents">
      <article className="prop">
        <div className="propimg">
          <Link href={`/properties/${project.slug}`} tabIndex={-1} aria-hidden="true">
            {project.mainImageUrl ? (
              <figure className="art">
                <SafeImage src={thumbUrl(project.mainImageUrl)} width={720} height={444} alt={`${project.name}, pre-construction in ${project.neighborhood?.name || 'Miami'}`} loading="lazy" />
              </figure>
            ) : (
              // No published image: our own model, labelled, rather than a stock photo of somewhere else
              <figure className="art drawnart"><SafeImage src={`/next/tower/${project.slug}.webp`} width={720} height={444} alt={`Our 3D illustration of ${project.name}`} loading="lazy" /><small>Our 3D illustration</small></figure>
            )}
          </Link>
          {id && <FollowButton gpt full={false} projectId={id} projectName={project.name} source="card" />}
        </div>
        <div className="propbody">
          <div className="over">
            <span className={`stage ${stage}`}>{onHold(project) ? 'On hold' : project.soldOut ? 'Sold out' : STATUS_LABELS[project.status] || project.status}</span>
            <span>{CATEGORY_LABELS[project.category] || project.category}</span>
          </div>
          <h3><Link href={`/properties/${project.slug}`}>{project.name}</Link></h3>
          <div className="muted">{[project.neighborhood?.name, project.developer ? `by ${project.developer.name}` : null].filter(Boolean).join(' · ')}</div>
          <strong>{project.soldOut ? 'Sold out' : project.priceMin ? fromPrice(project.slug) || `From ${formatPrice(project.priceMin)}` : project.status === 'COMPLETED' ? 'Resale prices vary' : 'Ask for the current price'}</strong>
          <div className="bottom">
            {project.totalUnits ? <span>{project.totalUnits} Units</span> : null}
            {project.floors ? <span>{project.floors} Floors</span> : null}
            <span>{done || 'Date not yet published'}</span>
          </div>
        </div>
      </article>
    </div>
  );
}
