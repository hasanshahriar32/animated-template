/** faq: six questions and answers as native <details> rows with a plus icon (demo: listed buildings, travel, matching stone, memorial timing, cement, site visit cost) */
export default function Faq() {
  return (
    <section id="faq" className="l-panel" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid l-wrap">
        <div className="fq-head">
          <h2 className="m-text-2" id="faq-title" data-8b-motion="lines" data-8b-split="lines">Asked on site</h2>
          <p className="m-text">The questions we hear most from the bottom of a ladder. Anything else, ask the yard.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item" data-8b-motion="set">
            <summary className="m-text-3">Do you work on listed buildings?<svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8V40M8 24H40" /></svg></summary>
            <p className="m-text">Most of our work is listed. We prepare method statements and drawings for consent and work to the conservation officer's conditions.</p>
          </details>
          <details className="fq-item" data-8b-motion="set">
            <summary className="m-text-3">How far do you travel?<svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8V40M8 24H40" /></svg></summary>
            <p className="m-text">Our fixing teams cover Wiltshire, Bath, Somerset and Gloucestershire. We cut stone for jobs anywhere and send it with fixing drawings.</p>
          </details>
          <details className="fq-item" data-8b-motion="set">
            <summary className="m-text-3">Can you match my stone?<svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8V40M8 24H40" /></svg></summary>
            <p className="m-text">Usually. We bring samples to site, and if the original quarry has closed we find the nearest bed in colour, grain and the way it weathers.</p>
          </details>
          <details className="fq-item" data-8b-motion="set">
            <summary className="m-text-3">How long does a memorial take?<svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8V40M8 24H40" /></svg></summary>
            <p className="m-text">Allow eight to twelve weeks from an approved drawing. Churchyard rules can add time; we make the application for you.</p>
          </details>
          <details className="fq-item" data-8b-motion="set">
            <summary className="m-text-3">Will you repoint in cement?<svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8V40M8 24H40" /></svg></summary>
            <p className="m-text">No. We rake out cement where it is doing harm and repoint in a lime mortar mixed to match the original.</p>
          </details>
          <details className="fq-item" data-8b-motion="set">
            <summary className="m-text-3">What does a site visit cost?<svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8V40M8 24H40" /></svg></summary>
            <p className="m-text">The first visit and a written quote are free within thirty miles of Corsham. Further afield we charge travel only.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
