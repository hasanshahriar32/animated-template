import type { CSSProperties } from 'react';

/** parent-reviews: five parent reviews dealt like cards from one pile (animation: scene:reviews-deal) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="parent-reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="m-text-3 rev-title">From the school gate</h2>
      <ul className="rev-fan" data-8b-items="" data-8b-fixed="5">
        <li className="rev-slot" style={{ '--reviews-li-rev-slot-rotate-from': "-14deg" } as CSSProperties}>
          <div className="m-surface rev">
            <blockquote className="m-text-5 rev__quote">“The cords have survived two brothers and a dog. Still no hole in either knee.”</blockquote>
            <p className="rev__who">
              <span className="m-text-6">Hannah</span>
              <span className="m-text-4 rev__where">mum of Ollie and Sam, Hove</span>
            </p>
          </div>
        </li>
        <li className="rev-slot" style={{ '--reviews-li-rev-slot-rotate-from': "9deg" } as CSSProperties}>
          <div className="m-surface rev">
            <blockquote className="m-text-5 rev__quote">“We let the hem down in August and got a whole extra year out of the splash jacket.”</blockquote>
            <p className="rev__who">
              <span className="m-text-6">Tom</span>
              <span className="m-text-4 rev__where">dad of Ada, Lewes</span>
            </p>
          </div>
        </li>
        <li className="rev-slot" style={{ '--reviews-li-rev-slot-rotate-from': "-4deg" } as CSSProperties}>
          <div className="m-surface rev">
            <blockquote className="m-text-5 rev__quote">“Meera chose a dinosaur patch for her torn dress. Now she wants to rip everything.”</blockquote>
            <p className="rev__who">
              <span className="m-text-6">Priya</span>
              <span className="m-text-4 rev__where">mum of Meera, Kemptown</span>
            </p>
          </div>
        </li>
        <li className="rev-slot" style={{ '--reviews-li-rev-slot-rotate-from': "12deg" } as CSSProperties}>
          <div className="m-surface rev">
            <blockquote className="m-text-5 rev__quote">“Nothing scratches, nothing pinches, and it all washes like iron.”</blockquote>
            <p className="rev__who">
              <span className="m-text-6">Jo</span>
              <span className="m-text-4 rev__where">grandma of three, Worthing</span>
            </p>
          </div>
        </li>
        <li className="rev-slot" style={{ '--reviews-li-rev-slot-rotate-from': "-8deg" } as CSSProperties}>
          <div className="m-surface rev">
            <blockquote className="m-text-5 rev__quote">“Saturday story morning is our ritual. We usually leave with socks.”</blockquote>
            <p className="rev__who">
              <span className="m-text-6">Callum</span>
              <span className="m-text-4 rev__where">dad of Rosie, Brighton</span>
            </p>
          </div>
        </li>
      </ul>
    </section>
  );
}
