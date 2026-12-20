/** faq: five questions for writers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__head">
        <h2 className="m-text-2" id="faq-title" data-8b-motion="rise" data-8b-split="lines">Questions writers ask</h2>
        <p className="m-text-5">Anything else, write to the editors: every letter gets an answer.</p>
      </div>
      <div className="faq__list" data-8b-items="">
        <details className="faq__item">
          <summary>
            <span className="faq__q m-text-6">Do I need an agent to send you my book?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 14 14">
                <path d="M7 1v12M1 7h12" />
              </svg>
            </span>
          </summary>
          <p className="faq__answer">No. Most of our authors came to us directly, by post or email. Agents are welcome too.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="faq__q m-text-6">When can I submit?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 14 14">
                <path d="M7 1v12M1 7h12" />
              </svg>
            </span>
          </summary>
          <p className="faq__answer">Our windows open on 1 March and 1 September for four weeks each. Send the first fifty pages and a short letter about the book.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="faq__q m-text-6">How long until I hear back?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 14 14">
                <path d="M7 1v12M1 7h12" />
              </svg>
            </span>
          </summary>
          <p className="faq__answer">Within twelve weeks of the window closing. We answer every submission, even when the answer is no.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="faq__q m-text-6">Do you pay advances?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 14 14">
                <path d="M7 1v12M1 7h12" />
              </svg>
            </span>
          </summary>
          <p className="faq__answer">Yes, modest ones, with royalties from the first copy sold. Translators are paid a fee and a share of royalties, and their name goes on the cover.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="faq__q m-text-6">Do you publish first books?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 14 14">
                <path d="M7 1v12M1 7h12" />
              </svg>
            </span>
          </summary>
          <p className="faq__answer">Often. Half of our list are debuts, and two of them have won prizes.</p>
        </details>
      </div>
    </section>
  );
}
