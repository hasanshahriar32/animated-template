/** faq: pale panel with a heading and six questions as native details elements */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq">
      <div className="m-surface inset faq__panel">
        <div className="wrap faq__grid">
          <div className="faq__head">
            <h2 className="m-text-3 faq__title" data-8b-motion="rise" data-8b-enter="90%">Questions we hear at the door</h2>
            <p className="m-text-6 faq__lead" data-8b-motion="rise" data-8b-enter="90%">Something else? Call or text and a sweep, not a call centre, will answer.</p>
          </div>
          <div className="faq__list" data-8b-items="" data-8b-motion="rise" data-8b-enter="90%">
            <details className="faq__item">
              <summary className="faq__q">
                <span className="m-text-4 faq__label">How often should a chimney be swept?</span>
                <svg className="faq__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="m-text faq__answer">Once a year for a fire you use regularly, or every two cords of wood, whichever comes first. Gas and oil flues need a yearly inspection even when they rarely need brushing.</p>
            </details>
            <details className="faq__item">
              <summary className="faq__q">
                <span className="m-text-4 faq__label">Will there be soot in the house?</span>
                <svg className="faq__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="m-text faq__answer">No. The firebox is sealed behind plastic, a HEPA vacuum runs under negative pressure the whole time and drop cloths cover the path to the door.</p>
            </details>
            <details className="faq__item">
              <summary className="faq__q">
                <span className="m-text-4 faq__label">How long does a visit take?</span>
                <svg className="faq__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="m-text faq__answer">About an hour for one flue with a camera check. A stove or an insert adds thirty to forty-five minutes.</p>
            </details>
            <details className="faq__item">
              <summary className="faq__q">
                <span className="m-text-4 faq__label">Does the fire need to be out?</span>
                <svg className="faq__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="m-text faq__answer">Yes, for a full day before we arrive, so the flue is cool enough to brush and film safely.</p>
            </details>
            <details className="faq__item">
              <summary className="faq__q">
                <span className="m-text-4 faq__label">What does a level 2 inspection add?</span>
                <svg className="faq__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="m-text faq__answer">A camera through the full length of the flue. Fire codes call for it when a house is sold, after a chimney fire or when the appliance changes.</p>
            </details>
            <details className="faq__item">
              <summary className="faq__q">
                <span className="m-text-4 faq__label">Do you work on gas and pellet stoves?</span>
                <svg className="faq__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="m-text faq__answer">Yes: wood, pellet, oil and gas. We also reline a flue when a new appliance needs a different size.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
