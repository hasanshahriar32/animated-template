import type { CSSProperties } from 'react';

/** faq: five questions and answers as native <details> rows on light glass, with an orb behind and a sticky heading */
export default function Faq() {
  return (
    <section className="faq" id="faq" data-8b-section="faq">
      <span className="faq__orb" aria-hidden="true" data-8b-motion="drift" data-depth="1.8" style={{ '--drift-translate-y-from': "54vh" } as CSSProperties} />
      {" "}
      <div className="wrap faq__grid">
        <div className="faq__head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Before you come</h2>
          <p className="m-text-4">Anything else, ask at the desk or write to us. We answer the same day.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item m-surface-3">
            <summary className="m-text-5">How long does a set last?</summary>
            <p className="m-text">Three weeks on most nails, up to four for a bare builder set. Refill before the growth gap reaches a millimetre and a half.</p>
          </details>
          <details className="faq__item m-surface-3">
            <summary className="m-text-5">Will gel damage my nails?</summary>
            <p className="m-text">Careless removal does, not the gel. We soak and lift, never drill into your own nail, and Ines runs bare sets for nails that need a rest.</p>
          </details>
          <details className="faq__item m-surface-3">
            <summary className="m-text-5">Can I bring my own design?</summary>
            <p className="m-text">Yes. Add a photo to your booking note so we can set aside time for the painting and pick the right artist.</p>
          </details>
          <details className="faq__item m-surface-3">
            <summary className="m-text-5">What if a nail chips?</summary>
            <p className="m-text">Come back within seven days and we repair it free, no questions asked.</p>
          </details>
          <details className="faq__item m-surface-3">
            <summary className="m-text-5">Do you take walk-ins?</summary>
            <p className="m-text">When a table is free. Ring ahead and we will tell you honestly how long the wait is.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
