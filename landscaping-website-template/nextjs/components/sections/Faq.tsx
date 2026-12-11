/** faq: five questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__head">
        <h2 className="m-text-3" id="faq-title" data-8b-motion="rise" data-8b-split="lines">Questions we are asked</h2>
        <p className="m-text">Anything else, ask us on the walk round. The first visit is free within twenty miles of Lewes.</p>
      </div>
      <div className="fq__list" data-8b-items=":scope > .fq__item">
        <details className="fq__item">
          <summary>
            <span className="m-text-6">How much does a new garden cost?</span>
            <span className="fq__mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Most of our builds fall between £18,000 and £90,000. Design on its own starts at £1,400 for a small garden, and the fee comes off the build if we make it.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-6">Where do you work?</span>
            <span className="fq__mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Within about forty minutes of our yard in Lewes: Brighton and Hove, Seaford, Uckfield and the edge of the Weald. Aftercare keeps us close, so we do not travel further.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-6">How long until it looks established?</span>
            <span className="fq__mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Borders fill out in their second summer; hedges and trees take three to five years. We plan the first year so the garden never looks bare.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-6">Can you take over a garden someone else made?</span>
            <span className="fq__mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes. We look after it as it is for a full season first, then suggest changes once we know what thrives there.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-6">Will you reuse what is already there?</span>
            <span className="fq__mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Always, if it is healthy. Soil, stone, paving and plants on site are used before anything new is bought.</p>
        </details>
      </div>
    </section>
  );
}
