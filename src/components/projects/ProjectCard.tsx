import Link from 'next/link';
import { STATUS_DOT } from './StatusBadge';
import SafeImage from '@/components/ui/SafeImage';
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

export default function ProjectCard({ project }: ProjectCardProps) {
  const done = completionInfo(project.estCompletion, project.status).short;
  const label = project.soldOut ? 'Sold out' : STATUS_LABELS[project.status] || project.status;
  return (
    <Link href={`/properties/${project.slug}`} className="group block">
      <div className="relative aspect-[1.62] overflow-hidden rounded-[14px] bg-ink">
        {project.mainImageUrl ? (
          <SafeImage
            src={thumbUrl(project.mainImageUrl)}
            width={720}
            height={444}
            alt={`${project.name}, pre-construction in ${project.neighborhood?.name || 'Miami'}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          // No published image: say so rather than show a stock photo of somewhere else
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(#0e2a45_1px,transparent_1px),linear-gradient(90deg,#0e2a45_1px,transparent_1px)] bg-[size:22px_22px] text-[#9fb4c6]">
            <svg viewBox="0 0 24 24" className="h-9 w-9 text-mint" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" d="M3 21h18M5 21V9h4v12M10 21V4h4v17M15 21v-9h4v9"/></svg>
            <span className="text-xs">Project image unavailable</span>
          </div>
        )}
      </div>
      <div className="mt-3.5 flex items-center justify-between gap-3 text-[13px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-text-primary">
          <span className="h-2 w-2 rounded-full" style={{ background: project.soldOut ? '#081B30' : STATUS_DOT[project.status] || STATUS_DOT.COMPLETED }} aria-hidden />
          {label}
        </span>
        <span className="text-text-muted">{CATEGORY_LABELS[project.category] || project.category}</span>
      </div>
      <h3 className="mt-1.5 text-[21px] leading-tight text-text-primary transition-colors group-hover:text-accent-green">{project.name}</h3>
      <p className="mt-1 text-sm text-text-muted">
        {[project.neighborhood?.name, project.developer ? `by ${project.developer.name}` : null].filter(Boolean).join(' · ')}
      </p>
      <p className="mt-3 font-display text-[19px] font-bold tracking-[-0.03em] text-text-primary">
        {project.soldOut ? 'Sold out' : project.priceMin ? `From ${formatPrice(project.priceMin)}` : 'Price not yet published'}
      </p>
      <div className="mt-3 flex items-center gap-4 border-t border-border pt-3 text-[13px] text-text-muted">
        {project.totalUnits ? <span><span className="font-mono text-text-primary">{project.totalUnits}</span> Units</span> : null}
        {project.floors ? <span><span className="font-mono text-text-primary">{project.floors}</span> Floors</span> : null}
        <span className="ml-auto">{done || 'Date not yet published'}</span>
      </div>
    </Link>
  );
}
