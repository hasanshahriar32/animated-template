import type { CSSProperties } from 'react';

/** hire: dark band with three numbered booking steps joined by a filling lime line (animation: scene:hire) */
export default function Hire() {
  return (
    <section id="hire" data-8b-section="hire" className="on-dark">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark-2" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Three steps to a ride</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Book online or walk up to any stand: we keep a few bikes back every morning for walk-ups.</p>
        </div>
      </header>
      <div className="hire__body l-wrap">
        <div className="hire__line" aria-hidden="true">
          <span className="hire__track" />
          <span className="hire__fill" />
        </div>
        <ol className="hire__steps" data-8b-items=":scope > li">
          <li className="hire__step">
            <span className="m-text-3 hire__num">1</span>
            <h3 className="m-text-6">Book a slot</h3>
            <p className="m-text">Choose a bike, a stand and a start time. You pay when you collect, and you can cancel free up to an hour before.</p>
          </li>
          <li className="hire__step">
            <span className="m-text-3 hire__num">2</span>
            <h3 className="m-text-6">Collect and set up</h3>
            <p className="m-text">Show your booking and a photo ID. We fit the helmet, set the saddle and walk you through the three assist levels in five minutes.</p>
          </li>
          <li className="hire__step">
            <span className="m-text-3 hire__num">3</span>
            <h3 className="m-text-6">Ride, return anywhere</h3>
            <p className="m-text">Leave the bike at any of the five stands before it closes. Battery getting low on the way? Swap it at whichever stand you pass.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
