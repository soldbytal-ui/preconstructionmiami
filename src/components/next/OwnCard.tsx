/** Our own card, always second in a page of results. */
import Link from 'next/link';
export default function OwnCard() {
  return (
    <div className="n own"><div className="ours">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/tower-cranes-640.webp" width={640} height={800} alt="" loading="lazy" />
      <h3>Buying before it’s built?</h3><p>See what you pay, when, and what Florida law protects.</p>
      <Link className="btn mint" href="/#buying">See how it works</Link><small>Photo: a tower going up in Downtown Miami, 2022</small>
    </div></div>
  );
}
