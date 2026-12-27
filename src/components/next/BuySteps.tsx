/** The four steps of buying before completion, beside a photograph of a Miami tower going up. */
import Link from 'next/link';

export default function BuySteps() {
  return (
    <div className="n">
      <section className="buysteps" id="buying" aria-labelledby="buying-h">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/tower-cranes.webp" srcSet="/home/tower-cranes-640.webp 640w, /home/tower-cranes.webp 960w" sizes="(max-width: 860px) 100vw, 42vw" width={960} height={1200} loading="lazy" alt="Two cranes over a concrete tower going up in Downtown Miami" />
          <figcaption>Photo: <a href="https://commons.wikimedia.org/wiki/File:Un_building_en_construction_%C3%A0_Miami_(janvier_2022).JPG" rel="noopener nofollow">Benoît Prieur</a>, January 2022, public domain (CC0), cropped</figcaption>
        </figure>
        <div>
          <h2 id="buying-h">How buying before it’s built works</h2>
          <ol>
            <li><h3>Reserve</h3><p>A deposit holds a residence while the developer prepares contracts. In Florida an escrow agent keeps it, and you get it back if you ask in writing.</p></li>
            <li><h3>Sign the contract</h3><p>You have 15 days to cancel after you sign and receive the developer’s documents. Deposits up to 10% of the price stay in escrow while the building goes up.</p></li>
            <li><h3>Pay as it rises</h3><p>Further deposits often fall due at construction milestones. Each contract sets its own. At <Link href="/properties/tula-residences">Tula Residences</Link> the published plan is 20% at contract, 10% six months later, then nothing until closing.</p></li>
            <li><h3>Close</h3><p>The balance, often through a mortgage, is paid at closing, once the building receives its certificate of occupancy.</p></li>
          </ol>
          <div className="row"><Link className="btn" href="/florida-condo-buyer-rights">Your rights in Florida</Link></div>
          <p className="fine">This is a general outline, not legal or financial advice. Deposit amounts, refund terms and timing differ between projects; read the contract with a Florida real estate attorney. Law: Florida Statutes 718.202 and 718.503 (2026), checked December 15, 2026. Tula’s plan as listed by duPont Registry Realty and Miami Residential, checked December 26, 2026.</p>
        </div>
      </section>
    </div>
  );
}
