// Long-form guide layout from the Biscayne handoff (page 20): crumb, intro, then a reading grid with a
// sticky "On this page" list beside the article. Styles: gpt.css / biscayne.css (.readgrid, .story).
import Link from 'next/link';

export function GuideSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 id={id}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Guide({ crumb, eyebrow, title, note, toc, summary, children }: {
  crumb: string; eyebrow: string; title: string; note: React.ReactNode;
  toc: { id: string; label: string }[]; summary?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div className="g page p20 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / {crumb}</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h1>{title}</h1>
            <p>{note}</p>
          </div>
        </header>
        <div className="readgrid">
          <aside aria-label="On this page"><b>On this page</b>{toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.label}</a>)}</aside>
          <article className="story">
            <div>
              {summary && <div>{summary}</div>}
              {children}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
