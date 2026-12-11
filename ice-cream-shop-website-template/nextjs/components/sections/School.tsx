import type { CSSProperties } from 'react';

/** school: "Saturday churn school": a kitchen photo, a paragraph, when, who and price, and a booking button */
export default function School() {
  return (
    <section id="school" data-8b-section="school" className="school">
      <div className="school__photo m-photo" data-8b-motion="stick" style={{ '--stick-rotate-to': "-3deg", '--stick-translate-y-to': "0px", '--stick-delay': "0s" } as CSSProperties} data-8b-enter="90%">
        <img src="https://images.unsplash.com/photo-1692411715805-81718ce00552?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFraW5nJTIwaWNlJTIwY3JlYW0lMjBraXRjaGVufGVufDF8MHx8fDE3OTE0NDAxMzB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=670&q=60" alt="Two people preparing ice cream at a steel kitchen counter" width="800" height="1000" loading="lazy" />
      </div>
      <div className="school__body">
        <h2 className="m-text-2 school__title" data-8b-motion="fill" data-8b-split="words">Saturday churn school</h2>
        <p className="m-text">Two hours in the back kitchen with whoever made this week’s flavours. You pick fruit at the market stall, cook your own base, run the churn and take home the pint you made.</p>
        <dl className="school__ticket m-surface" data-8b-motion="stick" style={{ '--stick-rotate-to': "1.2deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.06s" } as CSSProperties} data-8b-enter="90%">
          <div className="school__cell">
            <dt className="m-text-5">When</dt>
            <dd className="m-text-4">Saturdays, 9 to 11</dd>
          </div>
          <div className="school__cell">
            <dt className="m-text-5">Who</dt>
            <dd className="m-text-4">Six of you, eight and up</dd>
          </div>
          <div className="school__cell">
            <dt className="m-text-5">Price</dt>
            <dd className="m-text-4">£45, pint included</dd>
          </div>
        </dl>
        {" "}
        <a className="m-btn" href="#visit">
          <span className="m-btn__label">Book a Saturday</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
