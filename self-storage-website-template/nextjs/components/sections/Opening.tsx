import type { CSSProperties } from 'react';

/** opening: two screens: a paper poster with the headline, an oval word, address, actions and three keep/clear/breathe lines, then a second poster with a justified manifesto (animation: scene:opening-roll) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" data-loops="">
      <div className="op__screen op__screen--1">
        <p className="op__intro">Elbowroom is self storage for homes and shops that ran out of corners. We keep what you are not using yet, dry and lit and alarmed, a few minutes from the M602, so the rooms you live and work in can breathe again.</p>
        <div className="op__bars" aria-hidden="true">
          <span className="op__bar">
            <span className="op__glint" />
          </span>
          {" "}
          <span className="op__bar">
            <span className="op__glint" />
          </span>
          {" "}
          <span className="op__bar">
            <span className="op__glint" />
          </span>
          {" "}
          <span className="op__bar">
            <span className="op__glint" />
          </span>
        </div>
        <article className="op__poster op__poster--1 m-surface m-surface--paper">
          <div className="op__face">
            <p className="op__cap m-text-2">Elbowroom Storage<br />We keep<br />Your extra</p>
            <p className="op__addr m-text-2">Example Wharf, Unit 4<br />Example Road<br />Salford M5 0AA</p>
            <p className="op__note m-text-2">Open every hour of every day.<br />Staffed 7:00–21:00.</p>
            <div className="op__main">
              <h1 className="op__title m-text-4"><span>Make room.</span> <span>Keep it all.</span></h1>
              <p className="op__brand">
                <span className="m-oval">Elbowroom<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>
              </p>
            </div>
            <div className="op__foot">
              <p className="op__lede m-text">612 dry, lit and alarmed units, from a locker to a garage. Book in four minutes, move in tomorrow, leave whenever you like.</p>
              <div className="op__actions">
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Book a unit</span>
                </a>
                {" "}
                <a className="m-btn-2" href="#units">
                  <span className="m-btn__label">See the sizes</span>
                </a>
              </div>
            </div>
            <div className="op__stack">
              <p>
                <span className="m-text-3">Keep.</span>
                <span className="m-text-7">Twenty boxes or a whole flat</span>
              </p>
              <p>
                <span className="m-text-3">Clear.</span>
                <span className="m-text-7">Get the spare room back</span>
              </p>
              <p>
                <span className="m-text-3">Breathe.</span>
                <span className="m-text-7">No contract, no deposit</span>
              </p>
            </div>
          </div>
        </article>
      </div>
      <div className="op__screen op__screen--2">
        <div className="op__poster op__poster--2 m-surface m-surface--paper">
          <h2 className="op__manifesto m-text-4" data-8b-items=":scope > .op__mline">
            <span className="op__mline" style={{ '--len': "16" } as CSSProperties}>We keep what you</span>
            {" "}
            <span className="op__mline" style={{ '--len': "17" } as CSSProperties}>are not using yet</span>
            {" "}
            <span className="op__mline" style={{ '--len': "16" } as CSSProperties}>so the rooms you</span>
            {" "}
            <span className="op__mline" style={{ '--len': "16" } as CSSProperties}>live in <span className="m-oval">breathe<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>.</span>
            {" "}
            <span className="op__mline" style={{ '--len': "18" } as CSSProperties}>the bike, the cot,</span>
            {" "}
            <span className="op__mline" style={{ '--len': "18" } as CSSProperties}>the boxed letters,</span>
            {" "}
            <span className="op__mline" style={{ '--len': "17" } as CSSProperties}>the sofa for your</span>
            {" "}
            <span className="op__mline" style={{ '--len': "18" } as CSSProperties}>new flat, kept dry</span>
            {" "}
            <span className="op__mline" style={{ '--len': "16" } as CSSProperties}>and lit till you</span>
            {" "}
            <span className="op__mline" style={{ '--len': "17" } as CSSProperties}>want it all <span className="op__mark">back.</span></span>
          </h2>
          <div className="op__after">
            <p className="m-text">Elbowroom works by the month: no contract, no deposit, no admin fee, and fourteen days' notice when you are done. Change size whenever life changes and we move your things across for free.</p>
            <p className="m-text-5">Still unsure? Come and stand in one before you book.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
