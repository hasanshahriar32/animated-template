/** faq: six questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head">
        <h2 id="faq-title" className="m-text-2" data-8b-motion="slam" data-8b-enter="82%">Questions we hear a lot.</h2>
        <p className="m-text-3">Anything else, ring the bar on <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">0141 000 0000</a>.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Do you take bookings?</span>
            <span className="fq-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">For six or more, yes: use the form below or call. Smaller groups just walk in; the wait is rarely longer than a song or two.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Is there anything without meat?</span>
            <span className="fq-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">The Green Room is vegetarian, and any burger can swap to its patty for free. Ask for the vegan bun and cheese and it's vegan too.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Can you do gluten free?</span>
            <span className="fq-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">We keep gluten-free buns, but the griddle and the fryer are shared, so we can't promise there are no traces.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Where are the allergens?</span>
            <span className="fq-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">On a card at the counter, burger by burger. Tell us before you order and the cook will talk you through it.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Can I bring the dog?</span>
            <span className="fq-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Dogs are welcome in the booths at the back. There's a water bowl by the door.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Do you deliver?</span>
            <span className="fq-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">No. Call ahead and collect from the street window; it will be ready in ten minutes, still hot.</p>
        </details>
      </div>
    </section>
  );
}
