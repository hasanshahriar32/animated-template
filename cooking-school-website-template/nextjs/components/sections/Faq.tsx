/** faq: five questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="faq__grid wrap">
        <h2 className="faq__label m-label">Before you come</h2>
        <div className="faq__list" data-8b-items=":scope > .faq__item" data-8b-motion="rule" data-8b-enter="90%">
          <details className="faq__item">
            <summary className="m-title">Do I need any experience?</summary>
            <p className="faq__answer m-text">None for the evening classes and most day classes. Where a course follows another one, the catalogue says so.</p>
          </details>
          <details className="faq__item">
            <summary className="m-title">What should I bring?</summary>
            <p className="faq__answer m-text">Nothing at all. Aprons, knives and ingredients are laid out at your place, and you take home what you cook in the boxes we give you.</p>
          </details>
          <details className="faq__item">
            <summary className="m-title">Can you cook for my diet?</summary>
            <p className="faq__answer m-text">Tell us when you book. Every class can be cooked without meat and most without gluten or dairy; nuts stay out of the Pastry Room.</p>
          </details>
          <details className="faq__item">
            <summary className="m-title">What if I cannot come?</summary>
            <p className="faq__answer m-text">Move your place to another date up to seven days before the class, or pass it to a friend at any time.</p>
          </details>
          <details className="faq__item">
            <summary className="m-title">Do you sell gift vouchers?</summary>
            <p className="faq__answer m-text">Yes, for any amount or any course, printed on card in the shop or sent by email the same day.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
