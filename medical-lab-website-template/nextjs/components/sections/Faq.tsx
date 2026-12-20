/** faq: questions with a Call a nurse button and six native accordions */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="slab fq__slab">
        <div className="fq__grid">
          <div className="fq__side">
            <h2 className="m-text-2 fq__title" data-8b-motion="ink" data-8b-split="words">Questions before the needle.</h2>
            <p className="m-text">The six we hear most at the front desk. Anything else, a nurse will answer on the phone.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-btn" href="tel:+442000000000">
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M4 5l5 5-5 5M10 5l5 5-5 5" />
                </svg>
              </span>
              <span className="m-btn__label">Call a nurse</span>
            </a>
          </div>
          <div className="fq__list" data-8b-items="">
            <details className="fq__item">
              <summary>
                <span className="m-text-5">Do I need to fast?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq__answer">Only for glucose, insulin and triglycerides: water only for eight hours before. Every other panel can be drawn at any time of day.</p>
            </details>
            <details className="fq__item">
              <summary>
                <span className="m-text-5">How soon will I get results?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq__answer">Most panels are reported by the next morning. Hormone and vitamin panels can take up to three working days.</p>
            </details>
            <details className="fq__item">
              <summary>
                <span className="m-text-5">Is a finger-prick as accurate as a draw?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq__answer">For the markers we offer by kit, yes: each is validated on capillary blood. Panels that need a full draw are never sent by post.</p>
            </details>
            <details className="fq__item">
              <summary>
                <span className="m-text-5">Will my own GP see the results?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq__answer">Only if you ask us to share them. The report is yours, and we can send it on with one click.</p>
            </details>
            <details className="fq__item">
              <summary>
                <span className="m-text-5">Can I claim on my insurance?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq__answer">Many private policies cover diagnostic tests with a referral. We send an itemised invoice for your claim.</p>
            </details>
            <details className="fq__item">
              <summary>
                <span className="m-text-5">What if something is seriously wrong?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq__answer">The GP who read your results calls you the same day and arranges the next step with you, including a referral if you need one.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
