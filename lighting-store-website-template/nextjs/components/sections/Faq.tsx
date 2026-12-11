/** faq: heading with a link to the contact form beside five questions as native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head" data-8b-motion="rise" data-8b-items=":scope > *">
        <h2 id="faq-title" className="m-text-2">Before the lamps arrive</h2>
        <p className="m-text">Short answers to what people ask at the counter. Anything else, <a className="m-link" href="#contact">write to us</a>.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details className="fq-item" data-8b-motion="rule">
          <summary className="m-text-4">Do you deliver, and how fast?</summary>
          <p className="m-text">Across the UK in three to five working days, packed in paper and card. Glasgow orders over £150 come in our own van, often the next day.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary className="m-text-4">Can you fit the lamps as well?</summary>
          <p className="m-text">Yes. Our electrician fits pendants and wall lights across Glasgow from £65 a visit. Plug-in lamps need nobody.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary className="m-text-4">What does a lighting plan cost?</summary>
          <p className="m-text">Nothing with an order over £600. Otherwise it is £90, and the £90 comes off any lamps you buy from the plan within a year.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary className="m-text-4">Which bulb should I buy?</summary>
          <p className="m-text">For living rooms and bedrooms, warm white and dimmable. Bring the old bulb in or send a photo of the fitting, and we will match the base and the light.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary className="m-text-4">Can I return a lamp?</summary>
          <p className="m-text">Within thirty days, unused and in its box. Made-to-order shades and repaired lamps cannot come back, and we say so before you pay.</p>
        </details>
      </div>
    </section>
  );
}
