import type { CSSProperties } from 'react';

/** faq: a giant question mark beside five questions (native details) (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" className="faq">
      <div className="faq__layout">
        <div className="faq__mark" aria-hidden="true">
          <svg className="xword faq__svg" viewBox="0 60 600 720" focusable="false">
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "8" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "7" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "6" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "5" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "4" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "3" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "2" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#faq-word" style={{ '--i': "1" } as CSSProperties} />
            {" "}
            <g className="xword__face">
              <text className="xword__text" id="faq-word" x="300" y="640" textAnchor="middle" style={{ '--xword-size': "720px" } as CSSProperties}>?</text>
            </g>
            {" "}
            <use className="xword__contour faq__contour" href="#faq-word" />
            {" "}
          </svg>
        </div>
        <div className="faq__body">
          <h2 className="m-text-2" data-8b-motion="register">questions we get a lot</h2>
          <div className="faq__list" data-8b-items=":scope > .faq__item">
            <details className="faq__item">
              <summary>
                <span className="m-text-6">how long does an identity take?</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p className="m-text">Eight to twelve weeks from the first coffee to the guidelines. If you want it printed by us, add a week for proofs and the run.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-6">do you only design for print?</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p className="m-text">No. Most identities live on screens first. We design for print because it keeps the work honest, then build the digital kit from the same rules.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-6">can we print a job you did not design?</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p className="m-text">Yes. The print room is open to anyone with a file. Book a slot, bring a PDF with one layer per ink, and we will set up the drums with you.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-6">what does a project cost?</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p className="m-text">Posters start around a week of work, identities around two months. After the first conversation you get a fixed quote on one page, no hourly surprises.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-6">do you work with clients abroad?</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p className="m-text">Often. We meet on video, post the proofs and ship the final run. Only the coffee for the brief is harder to share.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
