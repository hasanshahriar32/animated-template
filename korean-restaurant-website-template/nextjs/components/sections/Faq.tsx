/** faq: six questions and answers (native <details>) beside a heading with a phone link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" className="l-rules" aria-labelledby="faq-title">
      <div className="l-wrap fq-grid">
        <div className="fq-side">
          <h2 id="faq-title" className="m-text-2" data-8b-motion="drift">Good to know <span className="m-ko" lang="ko">안내</span></h2>
          <p className="m-text">Anything else, ring the restaurant from 15:00. Someone at the counter always picks up.</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text-4" href="tel:+441610000000">Call +44 161 000 0000</a>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item">
            <summary className="m-text-3">Do I need to book?</summary>
            <p className="m-text">For a table, yes; we hold it for fifteen minutes. The soju bar and the ageing counter are walk-in only, and there is usually a seat after ten.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-3">Will I go home smelling of smoke?</summary>
            <p className="m-text">Less than you think. Every grill has its own hood that pulls the smoke straight up, and we hand out a coat bag at the door. Your hair is another matter.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-3">Someone in our group does not eat meat</summary>
            <p className="m-text">Ask for the garden set: king oyster mushrooms, tofu, rice cakes and every banchan, cooked on a grill that never sees meat.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-3">What about allergens?</summary>
            <p className="m-text">Soy, sesame, wheat and fish sauce run through most marinades. Tell us when you book and the kitchen will mark every plate that comes to your table.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-3">Can we bring children?</summary>
            <p className="m-text">Until eight, yes. We bring a high chair and keep the grill nearest small hands for the cooks to work.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-3">How does a group of twelve work?</summary>
            <p className="m-text">The back room seats twenty. Book the long table set and we take a £10 deposit a head, taken off the bill on the night.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
