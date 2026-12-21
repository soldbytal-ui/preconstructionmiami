import Link from 'next/link';
import { newsArticles } from '@/lib/development-news';
import { newsDate } from '@/lib/development-news-data';

/** "In the news" block for a page that stories link to through their `related` field. Server component; needs a .g ancestor. */
export default function NewsMentions({ href, title }: { href: string; title: string }) {
  const stories = newsArticles.filter((a) => a.related?.some((r) => r.href === href)).slice(0, 3);
  if (!stories.length) return null;
  return (
    <section className="gblock" id="news">
      <div className="sectitle"><div><h2>{title}</h2></div></div>
      <ul className="newsmentions">
        {stories.map((a) => (
          <li key={a.slug}><Link href={`/news/${a.slug}`}>{a.title}</Link> <small>{a.category} · {newsDate(a.eventDate)}</small></li>
        ))}
      </ul>
      <p><Link href="/news">All South Florida development news</Link></p>
    </section>
  );
}
