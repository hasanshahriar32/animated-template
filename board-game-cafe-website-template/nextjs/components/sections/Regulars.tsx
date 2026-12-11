import type { CSSProperties } from 'react';

/** regulars: loyalty card: label, heading, price, four perks and a button beside a card of ten cells (animation: scene:regulars) */
export default function Regulars() {
  return (
    <section id="regulars" data-8b-section="regulars" aria-labelledby="regulars-title">
      <div className="rg-copy">
        <p className="m-echo" style={{ '--len': "14" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">Regulars' card</p>
        <h2 className="m-text-4" id="regulars-title">Every tenth visit is on us</h2>
        <p className="m-text-6">£35 a year, paid once at the counter. The card lives on the board by the door, so you never have to remember it.</p>
        <ul className="rg-terms" data-8b-items=":scope > li">
          <li className="m-text">Half-price table fee every Tuesday</li>
          <li className="m-text">10% off the kitchen and the bar</li>
          <li className="m-text">First go at new games before they're shelved</li>
          <li className="m-text">Two guest passes for your birthday month</li>
        </ul>
        {" "}
        <a className="m-btn" href="#visit">
          <span className="m-btn__label">Ask at the counter</span>
        </a>
      </div>
      <div className="rg-card" role="img" aria-label="A regulars' card of ten cells: nine visits stamped, the tenth on the house">
        <div className="rg-card__top">
          <span className="m-text-5">Quarter Turn</span>
          <span className="m-text-2">Regular</span>
        </div>
        <ol className="rg-cells" data-8b-items=":scope > li" data-8b-fixed="10">
          <li className="rg-cell">
            <span className="m-shape" data-corner="tl" />
          </li>
          <li className="rg-cell">
            <span className="m-shape-2" />
          </li>
          <li className="rg-cell">
            <span className="m-shape" data-corner="br" />
          </li>
          <li className="rg-cell">
            <span className="m-shape-3" />
          </li>
          <li className="rg-cell">
            <span className="m-shape" data-corner="tr" />
          </li>
          <li className="rg-cell">
            <span className="m-shape" data-corner="bl" />
          </li>
          <li className="rg-cell">
            <span className="m-shape-2" />
          </li>
          <li className="rg-cell">
            <span className="m-shape" data-corner="tl" />
          </li>
          <li className="rg-cell">
            <span className="m-shape-3" />
          </li>
          <li className="rg-cell rg-cell--free">
            <span className="m-shape rg-free" data-corner="tl" />
            <span className="m-text-5 rg-free__label">On us</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
