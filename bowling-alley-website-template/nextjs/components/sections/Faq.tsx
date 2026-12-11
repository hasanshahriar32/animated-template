import type { CSSProperties } from 'react';

/** faq: six questions and answers (native <details>) on a panel with two balls and two brush scribbles (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq-panel">
        <span className="m-sphere fq-ball fq-ball--a" aria-hidden="true" />
        {" "}
        <span className="m-sphere fq-ball fq-ball--b" aria-hidden="true" />
        {" "}
        <svg className="fq-scribble fq-scribble--a" viewBox="0 0 160 160" data-8b-motion="scribble" aria-hidden="true" style={{ '--scribble-delay': "0s" } as CSSProperties} data-8b-enter="85%">
          <path pathLength="1" filter="url(#brush)" d="M30 40C70 10 132 20 118 62C106 98 46 110 40 130C36 146 70 150 104 138C124 130 140 126 152 136" />
        </svg>
        {" "}
        <svg className="fq-scribble fq-scribble--b" viewBox="0 0 160 160" data-8b-motion="scribble" aria-hidden="true" style={{ '--scribble-delay': "0.08s" } as CSSProperties} data-8b-enter="85%">
          <path pathLength="1" filter="url(#brush)" d="M10 150C18 110 30 70 44 96C56 120 62 60 78 70C92 80 92 120 104 104C116 88 118 40 134 30C146 24 152 44 146 60" />
        </svg>
        {" "}
        <h2 className="m-text fq-title" data-8b-motion="rise" data-8b-enter="90%">Before you<br />roll up</h2>
        <div className="fq-list" data-8b-items=":scope > details">
          <details>
            <summary className="m-text-4">
              <span>Do I need to book a lane?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text-2">Walk-ins are welcome whenever a lane is free. Friday and Saturday nights fill up, so book ahead for those.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Do you have shoes in my size?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text-2">From kids' size 10 to adult 15, cleaned after every pair. Shoe hire is in the lane price.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Can small children bowl?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text-2">Yes. Bumpers pop up at the touch of a button and we have ball ramps for the smallest bowlers.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Is there an age limit at night?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text-2">Under-18s are welcome until 9pm with an adult. Glow Friday after nine is for over-18s.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Can I bring my own ball?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text-2">Of course. League bowlers can rent a locker for £30 a season.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Is the building step-free?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text-2">Yes, from the street to every lane, with an accessible toilet and two lanes kept clear for wheelchair ramps.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
