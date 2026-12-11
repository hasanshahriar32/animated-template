/** faq: heading with a short line beside six questions as native <details> */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head">
        <h2 className="m-text-3" id="faq-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Before you walk in</h2>
        <p className="m-text">Questions we hear from applicants and their parents. Anything else, call the studio.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details className="fq-item">
          <summary className="m-text-5">Do I need professional photos?</summary>
          <p className="m-text fq-answer">No. Phone photos in daylight are better: no filters, no make-up, hair off your face. We take the professional ones.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">Is there an age or height limit?</summary>
          <p className="m-text fq-answer">We meet people from 14 upwards. Height matters for runway, not for commercial and beauty work, so apply whatever your height.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">I'm under 18. What do my parents need to do?</summary>
          <p className="m-text fq-answer">A parent or guardian comes to the open call and signs any agreement with you. They are copied on every booking.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">What happens at the open call?</summary>
          <p className="m-text fq-answer">A short chat, a few digital photos against a plain wall and a walk across the studio. It takes about twenty minutes.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">How soon will I hear back?</summary>
          <p className="m-text fq-answer">Within ten working days, whether it is a yes or a no. We reply to every application.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">Can I be with another agency too?</summary>
          <p className="m-text fq-answer">If you already have a mother agency, tell us. We can still place you abroad through them.</p>
        </details>
      </div>
    </section>
  );
}
