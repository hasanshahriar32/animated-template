/** faq: six questions and answers (native details) beside a heading and a link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="faq__grid">
        <div className="faq__head">
          <h2 className="m-text-3">Questions, answered plainly</h2>
          <p className="m-text-6">Still unsure? <a className="m-link" href="#contact">Write to us</a> and a person answers within a day.</p>
        </div>
        <div className="faq__list" data-8b-items="">
          <details className="faq__item" data-8b-motion="laneIn">
            <summary>
              <span className="m-text-4">Is Allot a bank?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">No. Your money stays in your own bank accounts. Allot reads balances and moves money between your accounts only when you approve it.</p>
            {" "}
            <span className="faq__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          </details>
          <details className="faq__item" data-8b-motion="laneIn">
            <summary>
              <span className="m-text-4">My bank has one checking account. Where do lanes live?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Inside Allot. Your bank still shows one balance; Allot knows how much of it belongs to each lane and keeps the four in step as money comes and goes.</p>
            {" "}
            <span className="faq__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          </details>
          <details className="faq__item" data-8b-motion="laneIn">
            <summary>
              <span className="m-text-4">What does Plus add?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Steady pay for uneven income, the subscription sweep, shared lanes for two and unlimited goals. It costs $4 a month or $36 a year; lanes and rules stay free.</p>
            {" "}
            <span className="faq__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          </details>
          <details className="faq__item" data-8b-motion="laneIn">
            <summary>
              <span className="m-text-4">Which banks can I connect?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">More than 11,000 banks and credit unions in the US, through a read-only connection you can switch off at any time.</p>
            {" "}
            <span className="faq__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          </details>
          <details className="faq__item" data-8b-motion="laneIn">
            <summary>
              <span className="m-text-4">What happens when a lane runs low?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Allot warns you a few days ahead, then follows your safety rule. By default it borrows from your free money and never touches bills or goals.</p>
            {" "}
            <span className="faq__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          </details>
          <details className="faq__item" data-8b-motion="laneIn">
            <summary>
              <span className="m-text-4">Can I budget with someone who banks elsewhere?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. Each of you connects your own accounts, and the lanes you share draw from both.</p>
            {" "}
            <span className="faq__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          </details>
        </div>
      </div>
    </section>
  );
}
