/** faq: six questions in native details elements beside a heading */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq">
      <div className="faq__grid">
        <div className="faq__head">
          <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">Questions</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <h2 className="m-text-2">What owners ask before booking.</h2>
        </div>
        <div className="faq__list" data-8b-items=":scope > .faq__item">
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">How long will you have my car?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Five working days for a full treatment, one to three for a single one. We agree the dates at the inspection and keep them.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Will every scratch come out?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">We remove what the clear coat allows. A scratch through to the colour can be made much less visible, not erased — we show you which is which under the lamps before we start.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">How long does a ceramic coating last?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Ours carries a five-year warranty with a free yearly check. How long it really lasts depends on washing, so we show you how at handover.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Can I still use a car wash?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Please avoid brushes. A touchless jet wash is fine in a pinch; a two-bucket hand wash, or our maintenance wash, is better.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Do you collect the car?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Yes, on a covered trailer, within thirty miles of Manchester. It is free with any five-day treatment.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">What does an inspection cost?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Nothing. It takes about forty minutes, and you leave with your paint readings whether you book or not.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
