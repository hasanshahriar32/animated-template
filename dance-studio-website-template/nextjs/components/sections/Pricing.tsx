import type { CSSProperties } from 'react';

/** pricing: four passes as cards: First class (free), Drop-in, Ten classes, Unlimited (animation: scene:pricing) */
export default function Pricing() {
  return (
    <section id="pricing" data-8b-section="pricing" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="pr__head">
          <h2 id="pricing-title" className="pr__title m-text-2">Pick a pass</h2>
          <p className="pr__lead m-text-4">Start free, pay per class, or come every night. Passes work for every style and every teacher.</p>
        </div>
        <div className="pr__passes" data-8b-items=":scope > .pr__pass" data-8b-fixed="4">
          <article className="pr__pass m-surface-4" style={{ '--pricing-article-pr-pass-rotate-from': "-9deg" } as CSSProperties}>
            <h3 className="m-text-3">First class</h3>
            <p className="pr__price m-text-2">Free<svg className="pr__loop m-mark" data-8b-motion="loopDraw" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true" data-8b-enter="82%"><path pathLength="1" d="M30 22 C80 4 176 8 204 30 C224 48 200 76 132 82 C70 88 12 74 12 50 C12 28 66 12 124 14 C170 16 206 26 212 40" /></svg></p>
            <p className="m-text-3">once, any beginners' class</p>
            <p className="m-text">No card needed. Come early, tell the desk it is your first time and we will find you a spot in the circle.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book it</span>
            </a>
          </article>
          <article className="pr__pass m-surface-5" style={{ '--pricing-article-pr-pass-rotate-from': "-3deg" } as CSSProperties}>
            <h3 className="m-text-3">Drop-in</h3>
            <p className="pr__price m-text-2">£12</p>
            <p className="m-text-3">per class</p>
            <p className="m-text">One class, any style, any night. Pay at the desk or book ahead when the class is busy.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a class</span>
            </a>
          </article>
          <article className="pr__pass m-surface-2" style={{ '--pricing-article-pr-pass-rotate-from': "4deg" } as CSSProperties}>
            <h3 className="m-text-3">Ten classes</h3>
            <p className="pr__price m-text-2">£95</p>
            <p className="m-text-3">£9.50 a class</p>
            <p className="m-text">Valid for four months and shareable with a friend, so you can bring someone along.</p>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Buy ten</span>
            </a>
          </article>
          <article className="pr__pass m-surface" style={{ '--pricing-article-pr-pass-rotate-from': "10deg" } as CSSProperties}>
            <h3 className="m-text-3">Unlimited</h3>
            <p className="pr__price m-text-2">£69</p>
            <p className="m-text-3">a month</p>
            <p className="m-text">Every class, every week, plus the Friday open class. Stop any time with a month's notice.</p>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Go unlimited</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
