import { onHold } from '@/lib/on-hold';
import { progressOf } from '@/lib/progress';
import { firstDate } from '@/lib/first-dates';
import { getPipeline, yearOf, STAGE_OF } from '@/lib/pipeline';

export const revalidate = 3600;

const cell = (v: unknown) => { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };

const last = (slug: string) => { const w = progressOf(slug); return w ? [w.text, w.source.name, w.source.date, w.source.url] : ['', '', '', '']; };

const first = (p: { slug: string; status: string; estCompletion?: string | null }) => { const f = p.status === 'COMPLETED' ? null : firstDate(p.slug, p.estCompletion); return f ? [f.first, f.iso, f.url] : ['', '', '']; };

export async function GET() {
  const { rows } = await getPipeline();
  const head = ['project', 'area', 'developer', 'stage', 'expected_completion_year', 'storeys', 'residences', 'starting_price_usd', 'url', 'last_report_on_building_work', 'report_source', 'report_date', 'report_url', 'first_finish_year_found', 'first_finish_year_date', 'first_finish_year_source'];
  const lines = rows
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => [p.name, p.neighborhood?.name, p.developer?.name, onHold(p) ? 'On hold' : STAGE_OF[p.status] || p.status, yearOf(p), p.floors, p.totalUnits, p.soldOut ? '' : p.priceMin, `https://preconstructionmiami.net/properties/${p.slug}`, ...last(p.slug), ...first(p)].map(cell).join(','));
  return new Response([head.join(','), ...lines].join('\n') + '\n', {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="miami-condo-pipeline.csv"' },
  });
}
