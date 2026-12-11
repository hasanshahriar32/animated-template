/** faq: six parents' questions in native <details> */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="l-wrap fq-grid">
        <div className="l-head">
          <h2 id="faq-title" className="m-text-3">Questions parents ask</h2>
          <p className="m-text-6">And if yours isn't here, ask us at an open morning or call the house: someone always picks up.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > .fq-item">
          <details className="fq-item m-surface" data-8b-motion="press">
            <summary>
              <span className="m-text-4">What ages do you take?</span>
              <span className="fq-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="m-text">From twelve months until children start school, usually the September after they turn four.</p>
          </details>
          <details className="fq-item m-surface" data-8b-motion="press">
            <summary>
              <span className="m-text-4">Do you take funded hours?</span>
              <span className="fq-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="m-text">Yes, 15 and 30 funded hours for every age we care for, term-time or stretched across the year. We take them off your bill before we send it.</p>
          </details>
          <details className="fq-item m-surface" data-8b-motion="press">
            <summary>
              <span className="m-text-4">What should my child bring?</span>
              <span className="fq-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="m-text">Wellies, a spare set of clothes and a comforter if they have one. We provide nappies, wipes, sun cream and every meal and snack.</p>
          </details>
          <details className="fq-item m-surface" data-8b-motion="press">
            <summary>
              <span className="m-text-4">How do you handle allergies?</span>
              <span className="fq-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="m-text">Our kitchen is nut-free. Rosa sits down with you before the first day and plans every allergy and diet, and each room has the list on the wall.</p>
          </details>
          <details className="fq-item m-surface" data-8b-motion="press">
            <summary>
              <span className="m-text-4">Is there a waiting list?</span>
              <span className="fq-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="m-text">For Buds there often is. Register at an open morning and we will tell you honestly how long it is likely to be.</p>
          </details>
          <details className="fq-item m-surface" data-8b-motion="press">
            <summary>
              <span className="m-text-4">When are you open?</span>
              <span className="fq-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="m-text">Monday to Friday, 7:30 to 18:00, 51 weeks a year. We close between Christmas and New Year.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
