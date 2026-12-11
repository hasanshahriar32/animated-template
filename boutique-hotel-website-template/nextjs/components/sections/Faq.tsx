/** faq: seven questions in native details elements beside a heading and a phone note */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq">
      <div className="faq__intro">
        <h2 className="m-text-2 faq__title" data-8b-motion="tide" data-8b-split="lines">Before you come</h2>
        <p className="m-text faq__note">Anything not answered here, ask Davide at the desk or by telephone on <a data-8b-placeholder="phone" className="m-link" href="tel:+390830000000">+39 0833 000 000</a>, any day from eight to eight.</p>
      </div>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">When are check-in and check-out?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">Rooms are ready from two in the afternoon. Leave when the ferry or the train suits you; bags wait on the ground floor as long as you need.</p>
        </details>
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">Where do we leave the car?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">The old town is closed to cars. Leave yours at the station car park for €12 a day; we collect you and your bags with the hand cart, which is quicker than it sounds.</p>
        </details>
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">Can we bring children or a dog?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">Children are welcome in the harbour rooms and the tower. Well-mannered dogs stay in the harbour rooms for €20 a night.</p>
        </details>
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">Is the house step-free?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">One harbour room on the first floor is reached by lift and has a step-free shower. The roof terrace and the ladder are reached by stairs only.</p>
        </details>
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">When is the house open?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">From the middle of March to the start of November. In winter the kitchen closes and the masons come back.</p>
        </details>
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">Can we come for dinner without staying?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">Guests of the house have a table every night. Others can write to us after two in the afternoon for the tables left on the mole.</p>
        </details>
        <details className="faq__item">
          <summary className="m-btn-3">
            <span className="m-btn-3__label">What if our plans change?</span>
            <span className="m-btn-3__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__answer">Cancel free of charge until fourteen days before you arrive; after that we keep the first night.</p>
        </details>
      </div>
    </section>
  );
}
