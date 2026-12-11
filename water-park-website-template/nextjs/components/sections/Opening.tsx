import type { CSSProperties } from 'react';
import AwaySection from '@/components/ui/AwaySection';

/** opening: two screens: a full-bleed underwater photo with headline, lead, buttons and a serif tagline over a giant orange wordmark strap, then a black screen with a framed photo, a statement and five floating photo cards (four on phones) (animation: scene:opening) */
export default function Opening() {
  return (
    <AwaySection id="opening" data-8b-section="opening">
      <div className="opening__first">
        <div className="opening__photo">
          <div className="opening__photo-intro">
            <img className="opening__img" src="https://images.unsplash.com/photo-1627207534894-badea2f0d1a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3dpbW1pbmclMjBnb2dnbGVzJTIwdW5kZXJ3YXRlcnxlbnwxfDB8fHwxNzkxNDcxMzc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A girl in a purple dive mask underwater, her hair floating and bubbles rising past her face" width="1600" height="1200" fetchPriority="high" />
          </div>
        </div>
        <div className="opening__copy">
          <h1 className="m-text-3 opening__title">One wristband, unlimited drops.</h1>
          <p className="opening__lead">
            <span className="opening__ring" aria-hidden="true" />
            <span>Twenty-two slides, a wave pool and a lazy river under one roof, warm all year.</span>
          </p>
          <div className="opening__actions">
            <a className="m-btn" href="#passes">
              <span className="m-btn__label">Get a wristband</span>
            </a>
            {" "}
            <a className="m-link" href="#visit">Plan your visit</a>
          </div>
        </div>
        <p className="m-text-4 opening__serif">The Water<br />Park—</p>
      </div>
      <div className="opening__mark">
        <div className="opening__mark-pin">
          <p className="opening__word" style={{ '--len': "11" } as CSSProperties}>
            <span className="opening__float">
              <span className="opening__word-text">Cannonball<sup>®</sup></span>
            </span>
          </p>
        </div>
      </div>
      <div className="opening__second">
        <div className="opening__window">
          <img src="https://images.unsplash.com/photo-1601142398465-a22358129044?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9vbCUyMGp1bXAlMjBzcGxhc2h8ZW58MXwwfHx8MTc5MTQ3MTM3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Seen from underwater, a swimmer in red shorts hits the pool in a cannonball, wrapped in white bubbles" width="1600" height="1067" />
        </div>
        <h2 className="m-text-2 opening__statement">Scream on the way down, float all the way home.</h2>
        <ul className="opening__cards" data-8b-items=":scope > li">
          <li className="opening__card" style={{ '--opening-li-opening-card-translate-from-2': "62vh", '--opening-figure-opening-card-in-translate-to-2': "-34vh" } as CSSProperties}>
            <figure className="opening__card-in">
              <img src="https://images.unsplash.com/photo-1778557403328-24ccdcc2a820?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvb2wlMjBmbG9hdCUyMHN1bW1lcnxlbnwxfDF8fHwxNzkxNDcxNTY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="An orange-slice float drifting on bright blue water" width="1600" height="2400" loading="lazy" />
            </figure>
          </li>
          <li className="opening__card" style={{ '--opening-li-opening-card-translate-from-2': "92vh", '--opening-figure-opening-card-in-translate-to-2': "-20vh" } as CSSProperties}>
            <figure className="opening__card-in">
              <img src="https://images.unsplash.com/photo-1597552816368-19555394e9b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hpbGQlMjBqdW1waW5nJTIwaW50byUyMHBvb2x8ZW58MXwwfHx8MTc5MTQ3MTM3Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A boy flipping upside down above the pool" width="1600" height="1247" loading="lazy" />
            </figure>
          </li>
          <li className="opening__card" style={{ '--opening-li-opening-card-translate-from-2': "50vh", '--opening-figure-opening-card-in-translate-to-2': "-44vh" } as CSSProperties}>
            <figure className="opening__card-in">
              <img src="https://images.unsplash.com/photo-1660873124561-96bab816549d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNoaWxkJTIwanVtcGluZyUyMGludG8lMjBwb29sfGVufDF8MHx8fDE3OTE0NzEzNzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="A swimmer in a red costume diving head first into blue water" width="1600" height="1115" loading="lazy" />
            </figure>
          </li>
          <li className="opening__card" style={{ '--opening-li-opening-card-translate-from-2': "106vh", '--opening-figure-opening-card-in-translate-to-2': "-14vh" } as CSSProperties}>
            <figure className="opening__card-in">
              <img src="https://images.unsplash.com/photo-1762590796637-42a73cc558e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fHBvb2wlMjBmbG9hdCUyMHN1bW1lcnxlbnwxfDF8fHwxNzkxNDcxNTY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Two people stretched out on striped floats" width="1600" height="2844" loading="lazy" />
            </figure>
          </li>
          <li className="opening__card" style={{ '--opening-li-opening-card-translate-from-2': "78vh", '--opening-figure-opening-card-in-translate-to-2': "-28vh" } as CSSProperties}>
            <figure className="opening__card-in">
              <img src="https://images.unsplash.com/photo-1626313680130-d18000ed7303?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNoaWxkJTIwanVtcGluZyUyMGludG8lMjBwb29sfGVufDF8MHx8fDE3OTE0NzEzNzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="A girl holding a pink ring and reaching for a beach ball" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
        </ul>
      </div>
    </AwaySection>
  );
}
