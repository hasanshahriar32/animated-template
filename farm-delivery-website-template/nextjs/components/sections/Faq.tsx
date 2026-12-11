/** faq: six questions and answers (native <details>) with an email link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head">
        <h2 className="m-text-3" id="faq-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">Questions, answered plainly</h2>
        <p className="m-text">Anything else, write to <a data-8b-placeholder="email" className="m-link" href="mailto:hello@furrow.example">hello@furrow.example</a></p>
      </div>
      <div className="fq-list" data-8b-items=":scope > .fq-item">
        <div className="fq-item">
          <span className="fq-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
          <details>
            <summary>
              <span className="m-text-6">When does my box arrive?</span>
              <svg className="fq-mark" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-14" width="200" height="28" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(60)" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(120)" />
                </g>
              </svg>
            </summary>
            <p className="m-text fq-answer">Each area has one delivery day a week, Tuesday to Friday. Check your postcode below; vans usually reach you between three and seven in the evening.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
          <details>
            <summary>
              <span className="m-text-6">What if I'm out?</span>
              <svg className="fq-mark" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-14" width="200" height="28" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(60)" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(120)" />
                </g>
              </svg>
            </summary>
            <p className="m-text fq-answer">Tell us a safe place when you sign up: a porch, a neighbour, behind the bins. Boxes are packed to sit outside for an evening, even in summer.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
          <details>
            <summary>
              <span className="m-text-6">Can I choose what goes in?</span>
              <svg className="fq-mark" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-14" width="200" height="28" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(60)" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(120)" />
                </g>
              </svg>
            </summary>
            <p className="m-text fq-answer">The box follows what is ready, but you can swap up to three things a week and keep a list of what you never want sent.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
          <details>
            <summary>
              <span className="m-text-6">How do returns work?</span>
              <svg className="fq-mark" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-14" width="200" height="28" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(60)" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(120)" />
                </g>
              </svg>
            </summary>
            <p className="m-text fq-answer">Leave last week's crate on the step; the driver folds it and takes it back. If one goes missing nothing happens, we would just like it back.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
          <details>
            <summary>
              <span className="m-text-6">Is everything certified organic?</span>
              <svg className="fq-mark" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-14" width="200" height="28" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(60)" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(120)" />
                </g>
              </svg>
            </summary>
            <p className="m-text fq-answer">Yes. Every farm we buy from is certified, and each grower's licence number is printed on the recipe card with their name.</p>
          </details>
        </div>
        <div className="fq-item">
          <span className="fq-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
          <details>
            <summary>
              <span className="m-text-6">How do I pause or cancel?</span>
              <svg className="fq-mark" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-14" width="200" height="28" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(60)" />
                  <rect x="-100" y="-14" width="200" height="28" transform="rotate(120)" />
                </g>
              </svg>
            </summary>
            <p className="m-text fq-answer">From your account, any time up to Sunday midnight for the next week. No calls and no forms.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
