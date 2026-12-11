import type { CSSProperties } from 'react';

/** reviews: six short reviews on white cards in one continuous moving row (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="l-clip" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="rv__head">
        <h2 className="rv__title m-text-2" id="reviews-title" data-8b-motion="relay" data-8b-items=":scope > span">
          <span style={{ '--len': "8" } as CSSProperties}>What the</span>
          <span style={{ '--len': "14" } as CSSProperties}>neighbours say</span>
        </h2>
        <p className="rv__lead m-text-6">Rated 4.9 out of 5 from 612 reviews on Google and Checkatrade.</p>
      </div>
      <div className="rv__viewport" data-loop-row="">
        <ul className="rv__row" data-8b-items=":scope > li">
          <li className="rv__item">
            <blockquote className="rv__card m-surface">
              <p className="m-text-6">“Boiler died on a Sunday night. Callum was here before ten and we had heating by midnight.”</p>
              <footer className="rv__who">
                <span className="m-text-4">Hannah, Crookes</span>
                <span className="m-badge">Breakdown</span>
              </footer>
            </blockquote>
          </li>
          <li className="rv__item">
            <blockquote className="rv__card m-surface">
              <p className="m-text-6">“The quote was itemised to the last valve, and the invoice matched it exactly.”</p>
              <footer className="rv__who">
                <span className="m-text-4">Richard, Ecclesall</span>
                <span className="m-badge">New boiler</span>
              </footer>
            </blockquote>
          </li>
          <li className="rv__item">
            <blockquote className="rv__card m-surface">
              <p className="m-text-6">“Aisha walked us through the heat loss room by room before selling us anything.”</p>
              <footer className="rv__who">
                <span className="m-text-4">Sam and Priya, Totley</span>
                <span className="m-badge">Heat pump</span>
              </footer>
            </blockquote>
          </li>
          <li className="rv__item">
            <blockquote className="rv__card m-surface">
              <p className="m-text-6">“Six days, as promised. They even hoovered the loft hatch.”</p>
              <footer className="rv__who">
                <span className="m-text-4">Mark, Nether Edge</span>
                <span className="m-badge">Bathroom</span>
              </footer>
            </blockquote>
          </li>
          <li className="rv__item">
            <blockquote className="rv__card m-surface">
              <p className="m-text-6">“Found a leak two other firms had missed, under the bath, in forty minutes.”</p>
              <footer className="rv__who">
                <span className="m-text-4">Joan, Hillsborough</span>
                <span className="m-badge">Leak</span>
              </footer>
            </blockquote>
          </li>
          <li className="rv__item">
            <blockquote className="rv__card m-surface">
              <p className="m-text-6">“Twelve flats, two boilers, no tenant without hot water for more than a morning.”</p>
              <footer className="rv__who">
                <span className="m-text-4">Kelham Lofts management</span>
                <span className="m-badge">Plant room</span>
              </footer>
            </blockquote>
          </li>
        </ul>
      </div>
    </section>
  );
}
