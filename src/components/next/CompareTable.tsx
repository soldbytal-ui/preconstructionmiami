import Link from 'next/link';
export type CompareRow = {
  slug: string; name: string; area: string; areaSlug: string | null; address: string | null; stage: string | null;
  from: number | null; price: string | null; priceNote: string | null; src: { name: string; date: string; url: string } | null;
  due: string | null; homes: number | null; floors: number | null; /** metres */ h: number | null; about: boolean; types: string | null; deposits: string[] | null; depositSrc: { name: string; date: string; url: string } | null;
  dev: { name: string; slug: string } | null; architect: string | null; rail: string | null; at: [number, number] | null; /** width and height of its picture in metres */ art: [number, number] | null;
};
/** The year the developer gave has passed; finished buildings are never in these rows. */
export const late = (r: { due: string | null }) => /^20\d\d$/.test(r.due || '') && Number(r.due) < new Date().getFullYear();
const num = (x: number) => x.toLocaleString('en-US');
const none = <i>Not published</i>;

/** Two or three projects, fact by fact, with the towers drawn to one scale on top. Used by the tool and by the comparison pages; needs a .n ancestor. */
export default function CompareTable({ rows }: { rows: CompareRow[] }) {
  const top = Math.max(...rows.map((r) => (r.art ? r.h || r.art[1] : 0)), 1);
  const facts: [string, (r: CompareRow) => React.ReactNode][] = [
    ['Starting price', (r) => r.price ? <><b>{r.price}</b>{r.priceNote && <small>{r.priceNote}</small>}{r.src && <small><a href={r.src.url} target="_blank" rel="noopener nofollow">{r.src.name}</a>, {r.src.date}</small>}</> : <i>Ask for current prices</i>],
    ['Expected completion', (r) => (r.due ? (late(r) ? `Was due ${r.due}` : r.due) : none)],
    ['Stage', (r) => r.stage || none],
    ['Homes', (r) => (r.homes ? num(r.homes) : none)],
    ['Floors', (r) => r.floors || none],
    ['Height', (r) => (r.h ? `${r.about ? 'About ' : ''}${num(Math.round(r.h * 3.28084))} ft` : none)],
    ['Homes per floor, on average', (r) => (r.homes && r.floors ? (r.homes / r.floors < 10 ? (r.homes / r.floors).toFixed(1).replace(/\.0$/, '') : Math.round(r.homes / r.floors)) : none)],
    ['Home types', (r) => r.types || none],
    ['Deposits', (r) => (r.deposits ? <><ul>{r.deposits.map((d) => <li key={d}>{d}</li>)}</ul>{r.depositSrc && <small><a href={r.depositSrc.url} target="_blank" rel="noopener nofollow">{r.depositSrc.name}</a>, {r.depositSrc.date}</small>}</> : <i>Ask for the schedule</i>)],
    ['Neighborhood', (r) => (r.areaSlug ? <Link href={`/new-condos-${r.areaSlug}`}>{r.area}</Link> : r.area)],
    ['Address', (r) => r.address?.split(',')[0] || none],
    ['Nearest rail station', (r) => r.rail || <i>None within a mile</i>],
    ['Developer', (r) => (r.dev ? <Link href={`/developers/${r.dev.slug}`}>{r.dev.name}</Link> : none)],
    ['Architect', (r) => r.architect || none],
  ];
  return (
    <div className="versus" style={{ '--n': rows.length } as React.CSSProperties}>
      <table>
        <caption className="sr">{rows.map((r) => r.name).join(' and ')} compared</caption>
        <thead><tr><td />{rows.map((r) => <th key={r.slug} scope="col">
          {r.art && <span className="art">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/skyline/${r.slug}.webp`} alt={`${r.name}, our 3D illustration`} style={{ width: `calc(var(--tall) * ${((r.art[0] * ((r.h || r.art[1]) / r.art[1])) / top).toFixed(4)})` }} /></span>}
          <Link href={`/properties/${r.slug}`}>{r.name}</Link></th>)}</tr></thead>
        <tbody>{facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th>{rows.map((r) => <td key={r.slug}>{v(r)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
