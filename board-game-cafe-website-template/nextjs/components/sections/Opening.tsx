import type { CSSProperties } from 'react';

/** opening: first screen: sliced label, headline, paragraph, a button and a link beside three navy pill bars with the main offers (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-s2">
        <div className="op-s2-copy">
          <p className="m-echo" data-8b-motion="slice" style={{ '--len': "15" } as CSSProperties} data-8b-enter="85%">Board game café</p>
          <h1 className="m-text-4" id="opening-title">Pull up a chair. We'll teach you the rest.</h1>
          <p className="m-text-6">Nobody here has to read a rulebook. Tell a guide who is at the table and how long you have, and you'll be playing in ten minutes — whether it's your first game since Monopoly or your fortieth campaign night.</p>
          <div className="op-s2-actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a table</span>
            </a>
            <a className="m-link" href="#guides">How the guides teach</a>
          </div>
        </div>
        <ul className="op-bars" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="op-bar">
            <div className="op-bar__in">
              <strong className="m-text-5">£6 a head, all day</strong>
              <span className="m-text-2">One table fee and no clock. Under-12s pay £3.</span>
            </div>
          </li>
          <li className="op-bar">
            <div className="op-bar__in">
              <strong className="m-text-5">Any game, taught</strong>
              <span className="m-text-2">A guide plays your first round with you.</span>
            </div>
          </li>
          <li className="op-bar">
            <div className="op-bar__in">
              <strong className="m-text-5">Plates to the table</strong>
              <span className="m-text-2">Kitchen open until 22:00, built for one hand.</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
