/** opening: a heading, a paragraph and two actions beside a card showing an example agreement in principle (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div id="borrow" className="opening__second">
        <div className="container opening__grid">
          <div className="opening__copy">
            <h1 id="opening-title" className="m-text-3">Know your number before you fall for a house.</h1>
            <p className="m-text">One 20-minute call, a soft credit check that leaves no footprint, and a figure in writing that estate agents take seriously. Most people have theirs the same day.</p>
            <div className="opening__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free call</span>
              </a>
              <a className="m-link" href="#method">See how it works</a>
            </div>
          </div>
          <article className="aip m-surface" aria-label="Example agreement in principle">
            <div className="aip__head">
              <span className="m-text-5">Agreement in principle</span>
              {" "}
              <span className="m-badge">
                <span className="m-badge__icon" aria-hidden="true" />
                <span className="m-badge__label">Ready</span>
              </span>
            </div>
            <p className="m-text-6">You could borrow up to</p>
            <p className="aip__sum">
              <data value="312500">£312,500</data>
            </p>
            <dl className="aip__rows">
              <div className="aip__row">
                <dt>Deposit</dt>
                <dd>£35,000 · 10%</dd>
              </div>
              <div className="aip__row">
                <dt>Term</dt>
                <dd>30 years</dd>
              </div>
              <div className="aip__row">
                <dt>Monthly from</dt>
                <dd>£1,486 at 4.29% fixed</dd>
              </div>
              <div className="aip__row">
                <dt>Lenders who'd say yes</dt>
                <dd>41 of 94</dd>
              </div>
              <div className="aip__row">
                <dt>Valid until</dt>
                <dd>14 January 2027</dd>
              </div>
            </dl>
            <p className="m-text-6">Example for a couple earning £68,000 a year between them.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
