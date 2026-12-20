/** faq: heading with a short text and an Email us button beside five questions as native details */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap fq">
        <div className="fq-side">
          <h2 className="m-text-3" id="faq-title">Questions parents ask first</h2>
          <div className="fq-ask">
            <p className="m-text">Still unsure? A coordinator, not a bot, replies within one working day.</p>
            <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@tandem.example">
              <span className="m-btn__label">Email us</span>
            </a>
          </div>
        </div>
        <div className="fq-list" data-8b-items="" data-8b-motion="settle" data-8b-enter="90%">
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Do lessons happen at home or online?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Both. In Manchester, Stockport and Trafford the tutor comes to you; everywhere else we teach on a shared whiteboard with cameras on.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">What if my child doesn’t get on with the tutor?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Tell us and we rematch within a week, with a new taster lesson free of charge.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Can we start in the middle of the year?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. About a third of our students start after the January mocks, and the first call is the same.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Are your tutors DBS-checked?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Every tutor holds an enhanced DBS check, has two references and passed an interview that includes teaching one of us.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">How do we pay?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Monthly, by card or bank transfer, for the lessons booked that month. Pause any month with a week’s notice.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
