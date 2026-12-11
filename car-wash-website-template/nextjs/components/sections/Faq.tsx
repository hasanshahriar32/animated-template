/** faq: five questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="l-foam" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="l-wrap faq__inner">
        <div className="faq__head" data-8b-motion="lather" data-8b-enter="90%">
          <h2 className="m-text-3" id="faq-title">Before you come</h2>
          <p className="m-text-6">Rather ask a person? Call the bay on <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item" data-8b-motion="lather" data-8b-enter="90%">
            <summary>
              <span className="m-text-5">Do I need to book?</span>
            </summary>
            <p className="m-text">Washes take walk-ins until 4pm when a bay is free, but booked cars go first. Valets and protection are by booking only.</p>
          </details>
          <details className="faq__item" data-8b-motion="lather" data-8b-enter="90%">
            <summary>
              <span className="m-text-5">Can I wait while you wash?</span>
            </summary>
            <p className="m-text">Yes. There's a warm room with coffee and Wi-Fi. For anything longer than a mini valet we'll text you when the car is ready.</p>
          </details>
          <details className="faq__item" data-8b-motion="lather" data-8b-enter="90%">
            <summary>
              <span className="m-text-5">Do you pressure-wash the paint?</span>
            </summary>
            <p className="m-text">Only for the pre-rinse, at low pressure and a safe distance. Anything that touches the paint is a mitt or a towel.</p>
          </details>
          <details className="faq__item" data-8b-motion="lather" data-8b-enter="90%">
            <summary>
              <span className="m-text-5">Can you do vans and campers?</span>
            </summary>
            <p className="m-text">Anything up to 2.9 metres tall fits the covered bay. Taller than that, call us and we'll wash it in the yard.</p>
          </details>
          <details className="faq__item" data-8b-motion="lather" data-8b-enter="90%">
            <summary>
              <span className="m-text-5">What if it rains on the way home?</span>
            </summary>
            <p className="m-text">Rain beads off a clean, sealed car. If something we missed shows up in daylight, bring it back within 48 hours and we'll redo it free.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
