import Link from 'next/link';
import { ruleSummary, rentalSources, rentalChecked, RENTAL_GROUP_LABEL, type RentalBuilding } from '@/lib/rentalPolicies';

/** The published rental rule for one building, with every source named and linked. Used on building and project pages. */
export default function RentalRuleCard({ name, rental }: { name: string; rental: RentalBuilding }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-xl font-semibold text-text-primary">Renting out a unit in {name}</h2>
      <p className="mt-2 text-text-primary font-medium">{RENTAL_GROUP_LABEL[rental.category]}: {ruleSummary(rental)}</p>
      <ul className="mt-2 space-y-1 text-sm text-text-muted">
        {rental.claims.map((c, i) => (
          <li key={i}>
            {c.rule}, according to{' '}
            <a href={c.url || rentalSources[c.source]?.url} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent-green">{rentalSources[c.source]?.name}</a>
            {rentalSources[c.source]?.date ? ` (${rentalSources[c.source].date})` : ''}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-text-muted">
        Taken from published lists, not the association&rsquo;s own documents, and checked {new Date(rentalChecked).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. Rules change: confirm with the association before you buy.{' '}
        <Link href="/miami-condos-that-allow-airbnb" className="underline hover:text-accent-green">All buildings by rental rule</Link>
      </p>
    </section>
  );
}
