/** faq: five questions and answers (native <details>) with an email link */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <div className="fq-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Questions before a first fitting</h2>
        <p className="m-text">Anything else, ask us at the workroom or by email; a cutter answers.</p>
        {" "}
        <a data-8b-placeholder="email" className="m-link" href="mailto:fittings@haldane.example">fittings@haldane.example</a>
      </div>
      <div className="fq-list">
        <div className="m-rule fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
          <span className="m-rule__line" />
          <span className="m-spark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
            </svg>
          </span>
        </div>
        <div className="fq-items" data-8b-items=":scope > details">
          <details className="fq-item">
            <summary className="fq-q">
              <span className="m-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
                </svg>
              </span>
              <span className="fq-qtext">How long does a suit take?</span>
              <span className="fq-sign" aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p className="m-text">About twelve weeks from the first measure, with three fittings three to four weeks apart. A second suit from the same pattern takes around eight.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="m-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
                </svg>
              </span>
              <span className="fq-qtext">Do I need to come to Edinburgh?</span>
              <span className="fq-sign" aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p className="m-text">No. Our trunk shows bring the cloth and the fittings to London, Manchester, Copenhagen, New York and Glasgow twice a year.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="m-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
                </svg>
              </span>
              <span className="fq-qtext">What makes it bespoke rather than made to measure?</span>
              <span className="fq-sign" aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p className="m-text">Your pattern is drawn from nothing for you, not adjusted from a standard block, and the coat is basted and refitted on you before it is finished.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="m-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
                </svg>
              </span>
              <span className="fq-qtext">Can you copy a suit I already own?</span>
              <span className="fq-sign" aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p className="m-text">We can take its details as a starting point, but we always cut a new pattern for you rather than tracing the old one.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary className="fq-q">
              <span className="m-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
                </svg>
              </span>
              <span className="fq-qtext">Do you make for women?</span>
              <span className="fq-sign" aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p className="m-text">Yes. About a third of the cutting book is suits, coats and trousers for women, cut from the same house style.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
