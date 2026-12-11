/** faq: heading and five questions as native details */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap fq-grid">
        <div className="fq-head">
          <h2 id="faq-title" className="m-text-3" data-8b-motion="brake">Before you call</h2>
          <p className="m-text-2">Short answers to what new clients ask first. Anything else, write to us.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > .fq-item">
          <details className="fq-item">
            <summary className="m-text-5">What is a motion system?<span className="fq-sign" aria-hidden="true" /></summary>
            <p className="m-text fq-answer">A short set of rules for how your brand moves: easing curves, timing, transitions, how type and logo enter and leave. It comes as a document, project files and sample animations your team or any agency can use.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-5">Do you work with brands outside the Netherlands?<span className="fq-sign" aria-hidden="true" /></summary>
            <p className="m-text fq-answer">Most of our clients are elsewhere in Europe and in North America. Workshops run in person or remotely; reviews are always remote.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-5">Can you work with our existing agency?<span className="fq-sign" aria-hidden="true" /></summary>
            <p className="m-text fq-answer">Yes. We often write the motion system and the launch film, then hand the rules to the agency that runs your campaigns.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-5">Who owns the files?<span className="fq-sign" aria-hidden="true" /></summary>
            <p className="m-text fq-answer">You do. Masters, project files and the motion rules are yours from the final invoice on.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-5">How soon can you start?<span className="fq-sign" aria-hidden="true" /></summary>
            <p className="m-text fq-answer">A sprint usually starts within three weeks of the first call, a season within six.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
