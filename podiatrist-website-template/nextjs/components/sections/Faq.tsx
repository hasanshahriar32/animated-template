export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head cell cell--green">
        <div className="fq-head__inner">
          <h2 className="m-text-2" id="faq-title">Questions we hear at the door</h2>
          <p className="m-text">Something else on your mind? Call the front desk and ask; that's what it's for.</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text-4" href="tel:+441150000000">0115 000 0000</a>
        </div>
      </div>
      <div className="fq-list" data-8b-items=":scope > details" data-8b-fixed="6">
        <details className="fq-item cell cell--pale">
          <summary>
            <span className="m-text-3">Do I need a referral from my GP?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">No. You can book directly with us. If something needs your GP or a scan, we write to them with what we found.</p>
        </details>
        <details className="fq-item cell cell--pale">
          <summary>
            <span className="m-text-3">Will nail surgery hurt?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">The injection stings for a few seconds; after that the toe is numb for the whole procedure. Most people take paracetamol that evening and nothing after.</p>
        </details>
        <details className="fq-item cell cell--pale">
          <summary>
            <span className="m-text-3">What should I bring to my first visit?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Your usual shoes, including the pair that hurts, a list of any medication and shorts or loose trousers for the gait track.</p>
        </details>
        <details className="fq-item cell cell--pale">
          <summary>
            <span className="m-text-3">How long do custom insoles last?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Two to four years for everyday shoes, less for heavy running. A yearly check and re-cover are included for the first two years.</p>
        </details>
        <details className="fq-item cell cell--pale">
          <summary>
            <span className="m-text-3">Do you see children?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes, from first steps upwards. Children's appointments are longer, and a parent stays in the room throughout.</p>
        </details>
        <details className="fq-item cell cell--pale">
          <summary>
            <span className="m-text-3">Can I claim on my health insurance?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Most insurers cover podiatry. Bring your policy and authorisation numbers and we invoice them directly, so you pay only any excess.</p>
        </details>
      </div>
    </section>
  );
}
