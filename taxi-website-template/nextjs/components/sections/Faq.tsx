/** faq: six questions and answers (native details) (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq-head">
        <h2 className="m-text-2">Before You Book</h2>
        <p className="m-text-3">Six things people ask on the phone, answered here.</p>
      </div>
      <div className="fq-list" data-8b-items="">
        <details className="fq-item">
          <summary>
            <span className="m-text-5">What if my flight is late, or early?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text">We track the flight number you give us and move the pickup to match. A delay costs nothing, and the first sixty minutes after landing are free.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-5">How long will the driver wait?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Sixty minutes from the time your flight reaches the gate, ten minutes at any other pickup. After that waiting is $1.20 a minute, and we text before it starts.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-5">Do you have child seats?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes, at no charge: rear-facing, forward-facing and boosters. Tell us the children's ages and the seats are fitted before the car leaves the depot.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-5">How much luggage fits?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text">A sedan takes three large cases and two cabin bags. A people mover takes six large cases, or skis, a surfboard in a bag, golf clubs or a pram.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-5">Can I cancel?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Free up to two hours before pickup. Later than that we charge half the fare, unless the airline cancelled your flight.</p>
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-5">How do I pay?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text">By card in the car, by phone wallet or on account. The receipt reaches your inbox before you reach the door.</p>
        </details>
      </div>
    </section>
  );
}
