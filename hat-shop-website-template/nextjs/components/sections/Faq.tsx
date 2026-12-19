/** faq: five questions in native details elements beside a heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="l-wrap fq-grid">
        <h2 className="m-weave fq-title" data-8b-motion="weave" data-8b-enter="86%">
          <span className="m-weave__line"><span className="m-weave__big">questions</span> <span className="m-weave__small">we hear at the counter</span></span>
          {" "}
          <span className="m-weave__line"><span className="m-weave__small">almost every</span> <span className="m-weave__big">week</span></span>
        </h2>
        <div className="fq-list" data-8b-items="">
          <details className="fq-item">
            <summary className="fq-q">
              <span className="fq-q__text">How long does a made-to-measure hat take?</span>
              <span className="fq-q__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Two to seven weeks depending on the shape and the material, most of it spent waiting for felt to dry on its block. Occasion pieces need about two months.</p>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="fq-q__text">Can you make one without a visit?</span>
              <span className="fq-q__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">The first hat needs one fitting in person so we can draw your card. After that we can make the next one from the card, by phone or by email.</p>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="fq-q__text">What does a fitting cost?</span>
              <span className="fq-q__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Nothing. If you order, we ask for a €50 deposit, which comes off the price of the hat.</p>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="fq-q__text">Do you ship?</span>
              <span className="fq-q__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes, in a hat box and insured, across Spain and the rest of the EU. Delivery within Spain is included.</p>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="fq-q__text">How do I look after felt in the rain?</span>
              <span className="fq-q__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Shake the water off, rest the hat upside down on its crown away from radiators and let it dry overnight. Never hang it on a hook while it is wet.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
