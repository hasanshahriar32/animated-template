import type { CSSProperties } from 'react';

/** motivation: giant word Motivation with an asterisk, a boxed heading, text, three rules, a link, a footnote and a tall portrait (animation: scene:momentum) */
export default function Motivation() {
  return (
    <section id="motivation" className="mv" data-8b-section="motivation">
      <div className="mv-head">
        <p className="mv-word m-text-3" style={{ '--len': "10" } as CSSProperties} data-8b-split="chars">Motivation</p>
        {" "}
        <span className="mv-ast">
          <svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
            <path d="M-8-48h16v96h-16z" />
            <path d="M-8-48h16v96h-16z" transform="rotate(60)" />
            <path d="M-8-48h16v96h-16z" transform="rotate(-60)" />
          </svg>
        </span>
      </div>
      <div className="mv-body">
        <div className="mv-copy">
          <h2 className="m-text-2 mv-box">
            <span className="m-text-2__line">Make it a game!</span>
          </h2>
          <p className="m-text mv-text">Willpower runs out by Wednesday. Curiosity does not. Every class is built like play: short rounds, small wins and one good laugh before the hard part.</p>
          <ul className="mv-rules" data-8b-items=":scope > li">
            <li className="m-text">Twenty-minute rounds, then a real break</li>
            <li className="m-text">One feeling per class, never five</li>
            <li className="m-text">Small wins, written down the same night</li>
          </ul>
          <p className="mv-more">
            <a className="m-link" href="#course">See how a class runs</a>
          </p>
          <p className="m-text-5 mv-note">* Motivation: what is left when the mood is gone, if you made the practice fun.</p>
        </div>
        <figure className="m-frame mv-photo">
          <img src="https://images.unsplash.com/photo-1619896382906-4f4681290afc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBnbGFzc2VzJTIwcG9ydHJhaXQlMjBkYXJrfGVufDF8MXx8fDE3OTEzMjE4Mzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60" alt="A woman in round glasses and a denim jacket laughing, her chin on her hand" width="1600" height="2400" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
