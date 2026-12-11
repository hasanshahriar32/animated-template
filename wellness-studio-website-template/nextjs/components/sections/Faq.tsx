/** faq: heading with a note and five questions as native details elements */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <div className="fq-side">
        <h2 className="m-text-2 fq-h2" data-8b-motion="step"><span className="m-text-2__line">Fair</span> <span className="m-text-2__line">questions</span></h2>
        <p className="m-text-5 fq-note">
          <svg className="m-ast" data-8b-motion="tick" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false" data-8b-enter="92%">
            <path d="M-8-48h16v96h-16z" />
            <path d="M-8-48h16v96h-16z" transform="rotate(60)" />
            <path d="M-8-48h16v96h-16z" transform="rotate(-60)" />
          </svg>
          <span>Anything else? Ask it on Thursday Live; the best questions become episodes.</span>
        </p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details className="fq-item">
          <summary className="fq-q">
            <span className="m-text-4">Is this therapy?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-a">No. It is training for everyday feelings, led by certified coaches. If you are struggling, we will help you find a therapist, and you are welcome in class alongside it.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q">
            <span className="m-text-4">Do I have to talk in class?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-a">Never. You can listen, write in the chat or keep your journal page to yourself. Most people speak up by week three, on their own terms.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q">
            <span className="m-text-4">What if I miss a week?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-a">Each session is recorded for your group, and the drill for the week arrives by email, so you can catch up before the next evening.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q">
            <span className="m-text-4">Can my company pay?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-a">Yes. We invoice in your company's name, and many members use their learning budget for the course.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q">
            <span className="m-text-4">Is the live show really free?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-a">Yes, every Thursday, with no sign-up. Recordings stay online for a month.</p>
        </details>
      </div>
    </section>
  );
}
