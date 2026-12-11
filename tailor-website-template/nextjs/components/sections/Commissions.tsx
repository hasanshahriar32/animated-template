/** commissions: price list of five garments in hairline rows, with weeks and fittings */
export default function Commissions() {
  return (
    <section id="commissions" className="cm" data-8b-section="commissions">
      <div className="u-head cm-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Commissions</h2>
        <div>
          <p className="m-text">Prices include cloth from the house bunches, every fitting and a year of free alterations. Rarer cloths are quoted at the first fitting.</p>
        </div>
      </div>
      <ul className="cm-rows" data-8b-items=":scope > .cm-row">
        <li className="cm-row">
          <div className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
            <span className="m-rule__line" />
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
          </div>
          <h3 className="m-text-5 cm-name">Two-piece suit</h3>
          <p className="m-text-7 cm-terms">Twelve weeks · three fittings</p>
          <p className="cm-price">from £3,400</p>
        </li>
        <li className="cm-row">
          <div className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
            <span className="m-rule__line" />
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
          </div>
          <h3 className="m-text-5 cm-name">Three-piece suit</h3>
          <p className="m-text-7 cm-terms">Twelve weeks · three fittings</p>
          <p className="cm-price">from £3,950</p>
        </li>
        <li className="cm-row">
          <div className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
            <span className="m-rule__line" />
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
          </div>
          <h3 className="m-text-5 cm-name">Sports coat</h3>
          <p className="m-text-7 cm-terms">Ten weeks · two or three fittings</p>
          <p className="cm-price">from £2,450</p>
        </li>
        <li className="cm-row">
          <div className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
            <span className="m-rule__line" />
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
          </div>
          <h3 className="m-text-5 cm-name">Overcoat</h3>
          <p className="m-text-7 cm-terms">Fourteen weeks · three fittings</p>
          <p className="cm-price">from £3,800</p>
        </li>
        <li className="cm-row">
          <div className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%">
            <span className="m-rule__line" />
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
          </div>
          <h3 className="m-text-5 cm-name">Trousers</h3>
          <p className="m-text-7 cm-terms">Six weeks · two fittings</p>
          <p className="cm-price">from £980</p>
        </li>
      </ul>
      <div className="cm-foot">
        <p className="m-text-7">A deposit of half secures your place in the cutting book.</p>
        {" "}
        <a className="m-link" href="#contact">Ask about rarer cloths</a>
      </div>
    </section>
  );
}
