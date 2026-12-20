/** faq: six questions and answers in native details elements beside a heading and a call card */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid">
        <aside className="fq-side">
          <h2 className="m-text-3" id="faq-title">Questions we hear at every survey</h2>
          <div className="m-surface fq-note">
            <p className="m-text-6">Still unsure?</p>
            <p className="m-text-7">Ring Jo in the office. She has booked our surveys since 2011 and knows every frame we make.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">
              <span className="m-link__label">Call 0114 000 0000</span>
            </a>
          </div>
        </aside>
        <div className="fq-list" data-8b-items="">
          <div className="fq-item">
            <span className="fq-rule" data-8b-motion="rule" aria-hidden="true" />
            <details>
              <summary className="fq-q">
                <span className="m-text-6">Does the survey cost anything?</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">No. The survey and the written quote are free, and there is no follow-up call unless you ask for one.</p>
            </details>
          </div>
          <div className="fq-item">
            <span className="fq-rule" data-8b-motion="rule" aria-hidden="true" />
            <details>
              <summary className="fq-q">
                <span className="m-text-6">How long from survey to fitting?</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">Usually six to eight weeks: a week for drawings, four to seven in the workshop depending on the frame, then a fitting date that suits you.</p>
            </details>
          </div>
          <div className="fq-item">
            <span className="fq-rule" data-8b-motion="rule" aria-hidden="true" />
            <details>
              <summary className="fq-q">
                <span className="m-text-6">Will the fitting damage my plaster or decor?</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">We cut old frames out rather than prising them, so plaster usually survives. Where it does not, we make good and leave it ready to paint.</p>
            </details>
          </div>
          <div className="fq-item">
            <span className="fq-rule" data-8b-motion="rule" aria-hidden="true" />
            <details>
              <summary className="fq-q">
                <span className="m-text-6">Can you replace windows in a conservation area?</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">Yes. We copy the original sections and glazing bars, and we prepare the drawings your council's conservation officer will ask for.</p>
            </details>
          </div>
          <div className="fq-item">
            <span className="fq-rule" data-8b-motion="rule" aria-hidden="true" />
            <details>
              <summary className="fq-q">
                <span className="m-text-6">Do I need to be home on fitting day?</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">Only at the start and the end. The crew walks you through each opening before they leave and shows you how to adjust it.</p>
            </details>
          </div>
          <div className="fq-item">
            <span className="fq-rule" data-8b-motion="rule" aria-hidden="true" />
            <details>
              <summary className="fq-q">
                <span className="m-text-6">What does the guarantee cover?</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">Ten years on frames, sealed glass units, hardware and our workmanship. It transfers to the next owner if you sell the house.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
