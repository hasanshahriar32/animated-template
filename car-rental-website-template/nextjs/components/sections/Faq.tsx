/** faq: six questions as native details elements beside a heading and a mail card (demo: age, borders, late flights, deposit, one-way, hourly) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__side">
        <h2 className="m-text-4" id="faq-title" data-8b-motion="light" data-8b-split="words">Before you book</h2>
        <div className="m-surface faq__card">
          <p className="m-text-6">Something else on your mind?</p>
          {" "}
          <a data-8b-placeholder="email" className="m-btn-2" href="mailto:desk@velmont.example">
            <span className="m-btn-2__label">Ask the desk</span>
          </a>
        </div>
      </div>
      <div className="faq__list" data-8b-items="">
        <div className="faq__item">
          <span className="faq__rule" data-8b-motion="trail" aria-hidden="true" />
          <details>
            <summary className="m-text-6">How old do I need to be, and for how long a licence?</summary>
            <p className="m-text">Twenty-five, with a licence held for three years. For the grand tourers we ask for thirty and five years.</p>
          </details>
        </div>
        <div className="faq__item">
          <span className="faq__rule" data-8b-motion="trail" aria-hidden="true" />
          <details>
            <summary className="m-text-6">Can I take the car into France or Italy?</summary>
            <p className="m-text">Yes. Every car carries the papers for France, Italy, Austria and Germany; tell us when you book and we add the right vignettes.</p>
          </details>
        </div>
        <div className="faq__item">
          <span className="faq__rule" data-8b-motion="trail" aria-hidden="true" />
          <details>
            <summary className="m-text-6">What happens if my flight is late?</summary>
            <p className="m-text">Nothing. We follow the flight number and the driver waits, with no charge for the delay.</p>
          </details>
        </div>
        <div className="faq__item">
          <span className="faq__rule" data-8b-motion="trail" aria-hidden="true" />
          <details>
            <summary className="m-text-6">Is there a deposit?</summary>
            <p className="m-text">We hold CHF 2,000 on a card at handover and release it on the day the car comes back, unless a fine arrives later.</p>
          </details>
        </div>
        <div className="faq__item">
          <span className="faq__rule" data-8b-motion="trail" aria-hidden="true" />
          <details>
            <summary className="m-text-6">Can I return the car somewhere else?</summary>
            <p className="m-text">Anywhere we deliver, at no charge. Beyond Geneva, Vaud, the Valais and Haute-Savoie we quote the collection first.</p>
          </details>
        </div>
        <div className="faq__item">
          <span className="faq__rule" data-8b-motion="trail" aria-hidden="true" />
          <details>
            <summary className="m-text-6">Do you rent by the hour?</summary>
            <p className="m-text">No. The shortest rental is a day, which is also how we price a car with a driver for one evening.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
