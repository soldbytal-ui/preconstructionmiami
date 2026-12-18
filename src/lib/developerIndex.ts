import { constructionProjects } from '@/lib/construction';

/** Towers on the construction list that name this developer, matched on its full name (so "Related Group" never picks up Related Companies or Related Ross) */
const nameKey = (n: string) => ' ' + n.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]/g, ' ').replace(/\b(inc|llc|lp|the)\b/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
export function constructionByDeveloper(name: string) {
  const k = nameKey(name);
  if (k.trim().length < 4) return [];
  return constructionProjects.filter((c) => c.developer && nameKey(c.developer).includes(k));
}

/**
 * Whether a developer page is too thin to index. Its page then stays reachable (noindex, follow) and out of the sitemap.
 * Thin: no new projects and at most one finished building; or a single project with no description of the firm,
 * no finished buildings and no other towers going up, where the project's own page already says everything.
 */
export function isThinDeveloper(o: { name: string; description?: string | null; projects: number; buildings: number }) {
  if (o.projects === 0) return o.buildings <= 1;
  const described = (o.description || '').trim().length > 80;
  return o.projects === 1 && !described && o.buildings === 0 && constructionByDeveloper(o.name).length === 0;
}

/** Joint ventures whose name lists this firm as a partner ("Related Group, Tricap" for "Related Group"). */
export function jvPartnersOf<T extends { id: string; name: string }>(dev: { id: string; name: string }, all: T[]): T[] {
  if (/[,&/]/.test(dev.name)) return [];
  const me = dev.name.toLowerCase();
  return all.filter((v) => v.id !== dev.id && v.name.split(/\s*[,&/]\s*/).some((part) => part.trim().toLowerCase() === me));
}

/** Rows from `developers` (with projects(count), buildings(count)) whose pages are indexable; joint-venture projects count toward each partner. Shared by the sitemap and llms-full.txt. */
export function indexableDevelopers<T extends { id: string; name: string; description?: string | null }>(devs: T[]): T[] {
  return devs.filter((d) => {
    const jv = jvPartnersOf(d, devs);
    const sum = (k: 'projects' | 'buildings') => [d, ...jv].reduce((n, x: any) => n + (x[k]?.[0]?.count || 0), 0);
    return !isThinDeveloper({ name: d.name, description: d.description, projects: sum('projects'), buildings: sum('buildings') });
  });
}
