import Link from 'next/link';
import { onHold } from '@/lib/on-hold';
import { formatPrice } from '@/lib/utils';
import { STAGE, type FactProject } from '@/lib/facts';

/** Every project in a set as one comparable table: the facts in a form people and search engines can both read. */
export default function ProjectFactsTable({ projects, caption, showArea = false, gpt = false }: { projects: FactProject[]; caption: string; showArea?: boolean; gpt?: boolean }) {
  const rows = [...projects].sort((a, b) => (b.floors || 0) - (a.floors || 0) || a.name.localeCompare(b.name));
  if (!rows.length) return null;
  // GPT redesign table (.datatable in gpt.css); needs a .g ancestor
  if (gpt) return (
    <div className="overflow" tabIndex={0}>
      <table className="datatable">
        <caption>{caption}</caption>
        <thead><tr><th scope="col">Project</th>{showArea && <th scope="col">Area</th>}<th scope="col">Developer</th><th scope="col">Storeys</th><th scope="col">Residences</th><th scope="col">From</th><th scope="col">Due</th><th scope="col">Stage</th></tr></thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.slug}>
              <th scope="row"><Link href={`/properties/${p.slug}`}>{p.name}</Link></th>
              {showArea && <td>{p.neighborhood ? <Link href={`/new-condos-${p.neighborhood.slug}`}>{p.neighborhood.name}</Link> : ''}</td>}
              <td>{p.developer ? <Link href={`/developers/${p.developer.slug}`}>{p.developer.name}</Link> : ''}</td>
              <td>{p.floors || '—'}</td>
              <td>{p.totalUnits ? p.totalUnits.toLocaleString('en-US') : '—'}</td>
              <td>{p.soldOut ? 'Sold out' : p.priceMin ? formatPrice(p.priceMin) : '—'}</td>
              <td>{(p.estCompletion || '').replace(/^TBD$/i, '') || '—'}</td>
              <td>{onHold(p) ? 'On hold' : STAGE[p.status] || p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[640px] text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border text-left text-text-muted">
            <th scope="col" className="px-4 py-3 font-medium">Project</th>
            {showArea && <th scope="col" className="px-4 py-3 font-medium">Area</th>}
            <th scope="col" className="px-4 py-3 font-medium">Developer</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Storeys</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Residences</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">From</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Due</th>
            <th scope="col" className="px-4 py-3 font-medium">Stage</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.slug} className="border-b border-border last:border-0">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-text-primary">
                <Link href={`/properties/${p.slug}`} className="hover:text-accent-green">{p.name}</Link>
              </th>
              {showArea && <td className="px-4 py-3 text-text-muted">{p.neighborhood ? <Link href={`/new-condos-${p.neighborhood.slug}`} className="hover:text-accent-green">{p.neighborhood.name}</Link> : ''}</td>}
              <td className="px-4 py-3 text-text-muted">{p.developer ? <Link href={`/developers/${p.developer.slug}`} className="hover:text-accent-green">{p.developer.name}</Link> : ''}</td>
              <td className="px-4 py-3 text-right tabular-nums text-text-primary">{p.floors || ''}</td>
              <td className="px-4 py-3 text-right tabular-nums text-text-primary">{p.totalUnits ? p.totalUnits.toLocaleString() : ''}</td>
              <td className="px-4 py-3 text-right tabular-nums text-text-primary">{p.soldOut ? 'Sold out' : p.priceMin ? formatPrice(p.priceMin) : ''}</td>
              <td className="px-4 py-3 text-right tabular-nums text-text-primary">{(p.estCompletion || '').replace(/^TBD$/i, '')}</td>
              <td className="px-4 py-3 text-text-muted">{onHold(p) ? 'On hold' : STAGE[p.status] || p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
