import type { CSSProperties } from 'react';

/** fees: three plans and a note called The small print, at full size (animation: scene:fees) */
export default function Fees() {
  return (
    <section id="fees" data-8b-section="fees">
      <div className="l-wrap">
        <div className="fe__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Fees</span> <span className="m-heading__line m-heading__accent">with no small print</span></h2>
          <p className="m-lead">One price per term, books included. Your first lesson is free, whichever way you choose to learn.</p>
        </div>
        <ul className="fe__plans" data-8b-items=":scope > li">
          <li className="fe__plan">
            <h3 className="m-title">Group term</h3>
            <p className="fe__price" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "-6deg" } as CSSProperties}>$420 <small>a term</small></p>
            <p className="m-text">Ten weeks, two hours a week, eight people at most. Weekday evenings or Saturday mornings.</p>
          </li>
          <li className="fe__plan">
            <h3 className="m-title">Duo</h3>
            <p className="fe__price" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "6deg" } as CSSProperties}>$690 <small>a term</small></p>
            <p className="m-text">You and one other person, ten weeks of ninety minutes, at the pace the two of you set.</p>
          </li>
          <li className="fe__plan">
            <h3 className="m-title">One-to-one</h3>
            <p className="fe__price" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "-6deg" } as CSSProperties}>$68 <small>an hour</small></p>
            <p className="m-text">Your schedule and your situations: the wedding speech, the transfer to Lyon, the in-laws.</p>
          </li>
        </ul>
        <div className="fe__print-wrap">
          <div className="fe__print">
            <h3 className="m-title">The small print, at full size</h3>
            <p className="m-text">Books and audio are included. Miss a class and join another group that week. Pay in three instalments at no extra cost. Cancel before week two for a full refund. That is all of it.</p>
          </div>
        </div>
        <div className="fe__cta">
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a free trial</span>
          </a>
        </div>
      </div>
    </section>
  );
}
