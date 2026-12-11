import type { CSSProperties } from 'react';

/** faq: five questions and answers (native <details>) with a thin stack and two loose paper bits */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__head">
        <h2 id="faq-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">Before you ask</h2>
        <p className="m-text-3 faq__stack" aria-hidden="true">Five<br />straight<br />answers</p>
      </div>
      <div className="faq__list" data-8b-items=":scope > .faq__item">
        <div className="faq__item">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <details>
            <summary className="faq__q">
              <span className="m-text-5">Is the forecast really free?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </summary>
            <div className="faq__a">
              <p className="m-text">Yes. Leave a work email and the PDF arrives within a minute. We write once more when the next edition is out, and that is all.</p>
            </div>
          </details>
        </div>
        <div className="faq__item">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <details>
            <summary className="faq__q">
              <span className="m-text-5">Can I attend a session in person?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </summary>
            <div className="faq__a">
              <p className="m-text">Each evening has sixty seats in our Bristol studio, given out in the order requests arrive. Everyone else watches the free broadcast.</p>
            </div>
          </details>
        </div>
        <div className="faq__item">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <details>
            <summary className="faq__q">
              <span className="m-text-5">Will the sessions be recorded?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </summary>
            <div className="faq__a">
              <p className="m-text">Yes. Recordings go up within two days, with chapters, so you can jump straight to the argument you care about.</p>
            </div>
          </details>
        </div>
        <div className="faq__item">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <details>
            <summary className="faq__q">
              <span className="m-text-5">How is the research done?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </summary>
            <div className="faq__a">
              <p className="m-text">A panel of 3,200 people in nine markets, interviewed twice a year, plus 41,000 hours of viewing diaries and screen recordings people chose to share. The method chapter lists every source.</p>
            </div>
          </details>
        </div>
        <div className="faq__item">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <details>
            <summary className="faq__q">
              <span className="m-text-5">Can you present it to my team?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </summary>
            <div className="faq__a">
              <p className="m-text">We run a ninety-minute working session for up to forty people, in person or online, built around the two signals that matter most to your brand.</p>
            </div>
          </details>
        </div>
      </div>
      {" "}
      <i className="m-bit faq__bit" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "90px", '--drift-translate-y-to': "-90px", '--drift-rotate-from': "-8deg", '--drift-rotate-to': "8deg" } as CSSProperties} />
      {" "}
      <i className="m-bit faq__bit" data-paper="ink" data-depth="1.6" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "144px", '--drift-translate-y-to': "-144px", '--drift-rotate-from': "-12.8deg", '--drift-rotate-to': "12.8deg" } as CSSProperties} />
    </section>
  );
}
