import type { CSSProperties } from 'react';

/** reviews: three rider quotes that ride in from alternate sides into one ruled column (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Riders</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">From the comment cards at the stands this summer.</p>
        </div>
      </header>
      <ul className="reviews__lanes" data-8b-items=":scope > li">
        <li className="reviews__lane" style={{ '--reviews-li-reviews-lane-translate-from': "47.071%", '--reviews-li-reviews-lane-translate-from-m': "35vw" } as CSSProperties}>
          <blockquote className="m-text-6">“I had given up riding to work because of the hill up to Crookes. Now I get there before the bus does.”</blockquote>
          <p className="m-text-4">Priya, Walkley · monthly pass</p>
        </li>
        <li className="reviews__lane" style={{ '--reviews-li-reviews-lane-translate-from': "-47.071%", '--reviews-li-reviews-lane-translate-from-m': "-35vw" } as CSSProperties}>
          <blockquote className="m-text-6">“Two kids on the back of the Hauler and a picnic in the panniers, park to Botanical Gardens without one grumble.”</blockquote>
          <p className="m-text-4">Tom, Nether Edge · day hire</p>
        </li>
        <li className="reviews__lane" style={{ '--reviews-li-reviews-lane-translate-from': "47.071%", '--reviews-li-reviews-lane-translate-from-m': "35vw" } as CSSProperties}>
          <blockquote className="m-text-6">“Ladybower on two Climbers with a swap at Hillsborough. Sixty kilometres and we could still walk to the pub.”</blockquote>
          <p className="m-text-4">Ana and Jules, visiting from Leeds</p>
        </li>
      </ul>
    </section>
  );
}
