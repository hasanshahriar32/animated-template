import type { CSSProperties } from 'react';

/** languages: six large language names, each with a greeting bubble, levels and lesson times */
export default function Languages() {
  return (
    <section id="languages" data-8b-section="languages">
      <div className="l-wrap">
        <div className="la__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Six languages</span> <span className="m-heading__line m-heading__accent">around one table</span></h2>
          <p className="m-lead">Every course runs ten weeks, two hours a week, with eight people at most. From your very first hello to arguing about films.</p>
        </div>
        <ul className="la__list" data-8b-items=":scope > li">
          <li className="la__row">
            <span className="la__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <h3 className="la__name">Spanish</h3>
            {" "}
            <span className="m-bubble la__hello" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "-14deg" } as CSSProperties}>
              <span className="m-bubble__text" lang="es">¿Qué tal?</span>
            </span>
            {" "}
            <p className="m-text-2 la__meta">A1 to C1 · Tuesdays and Thursdays, 6:30 pm</p>
          </li>
          <li className="la__row">
            <span className="la__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <h3 className="la__name">French</h3>
            {" "}
            <span className="m-bubble-2 la__hello" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "12deg" } as CSSProperties}>
              <span className="m-bubble-2__text" lang="fr">Ça va&nbsp;?</span>
            </span>
            {" "}
            <p className="m-text-2 la__meta">A1 to C1 · Mondays and Wednesdays, 6:30 pm</p>
          </li>
          <li className="la__row">
            <span className="la__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <h3 className="la__name">Italian</h3>
            {" "}
            <span className="m-bubble la__hello" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "-10deg" } as CSSProperties}>
              <span className="m-bubble__text" lang="it">Come va?</span>
            </span>
            {" "}
            <p className="m-text-2 la__meta">A1 to B2 · Tuesdays, 7 pm · Saturdays, 10 am</p>
          </li>
          <li className="la__row">
            <span className="la__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <h3 className="la__name">Portuguese</h3>
            {" "}
            <span className="m-bubble-2 la__hello" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "14deg" } as CSSProperties}>
              <span className="m-bubble-2__text" lang="pt">Tudo bem?</span>
            </span>
            {" "}
            <p className="m-text-2 la__meta">A1 to B2 · Thursdays, 7 pm</p>
          </li>
          <li className="la__row">
            <span className="la__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <h3 className="la__name">German</h3>
            {" "}
            <span className="m-bubble la__hello" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "-12deg" } as CSSProperties}>
              <span className="m-bubble__text" lang="de">Wie geht's?</span>
            </span>
            {" "}
            <p className="m-text-2 la__meta">A1 to B2 · Saturdays, 10 am</p>
          </li>
          <li className="la__row">
            <span className="la__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <h3 className="la__name">Japanese</h3>
            {" "}
            <span className="m-bubble-2 la__hello" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "10deg" } as CSSProperties}>
              <span className="m-bubble-2__text" lang="ja-Latn">O-genki?</span>
            </span>
            {" "}
            <p className="m-text-2 la__meta">A1 to B1 · Saturdays, 1 pm</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
