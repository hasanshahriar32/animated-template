import type { CSSProperties } from 'react';

/** steps: pale pink panel: heading "Pre-order tonight, collect it warm", a Start a box button and four step cards in a tilted fan (animation: scene:deal) */
export default function Steps() {
  return (
    <section id="steps" data-8b-section="steps">
      <div className="m-surface st">
        <div className="st__head">
          <div>
            <h2 className="m-text-2" data-8b-motion="pop" data-8b-split="chars">Pre-order tonight, collect it warm</h2>
            <p className="m-text-4 st__note" data-8b-motion="scribble">Consider us your 4&nbsp;am alarm clock.</p>
          </div>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Start a box</span>
            <span className="m-btn__lid" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </span>
          </a>
        </div>
        <ol className="st__fan" data-8b-items=":scope > .st__card" data-8b-fixed="4">
          <li className="m-card st__card" style={{ '--steps-li-m-card-rotate-4-from': "-1.5deg", '--steps-li-m-card-rotate-4-to': "-4deg" } as CSSProperties}>
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1640122438487-e5ad5f4b4fe4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGFzdHJ5JTIwYm94fGVufDF8MXx8fDE3OTEzNjU2NjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="An open box of assorted cookies" width="800" height="600" loading="lazy" />
            </div>
            {" "}
            <span className="m-text-4 st__step">Step 1</span>
            {" "}
            <h3 className="m-text-3">Pick your six</h3>
            <p className="m-text m-card__copy">Choose any six from this month’s counter online, by 8&nbsp;pm the night before.</p>
          </li>
          <li className="m-card st__card" style={{ '--steps-li-m-card-rotate-4-from': "1deg", '--steps-li-m-card-rotate-4-to': "2.5deg" } as CSSProperties}>
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1595437034774-4df383d9b7cd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGJha2VyeSUyMG92ZW4lMjBicmVhZHxlbnwxfDB8fHwxNzkxMzY1NjYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="Fresh loaves and rolls behind a bakery counter" width="800" height="600" loading="lazy" />
            </div>
            {" "}
            <span className="m-text-4 st__step">Step 2</span>
            {" "}
            <h3 className="m-text-3">We bake at 4</h3>
            <p className="m-text m-card__copy">The crew shapes, proofs and bakes your box while the street is still asleep.</p>
          </li>
          <li className="m-card st__card" style={{ '--steps-li-m-card-rotate-4-from': "-0.5deg", '--steps-li-m-card-rotate-4-to': "-2deg" } as CSSProperties}>
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1761210719318-3c2164dfa980?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29mZmVlJTIwYW5kJTIwcGFzdHJ5JTIwdGFibGV8ZW58MXwxfHx8MTc5MTM2NTY2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A latte to go beside a croissant on a wooden table" width="800" height="600" loading="lazy" />
            </div>
            {" "}
            <span className="m-text-4 st__step">Step 3</span>
            {" "}
            <h3 className="m-text-3">Collect from 7</h3>
            <p className="m-text m-card__copy">Your name is on the lid. Skip the line, grab a coffee, out in a minute.</p>
          </li>
          <li className="m-card st__card" style={{ '--steps-li-m-card-rotate-4-from': "1.5deg", '--steps-li-m-card-rotate-4-to': "3.5deg" } as CSSProperties}>
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1726720343295-05c8c290fa4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGFzdHJpZXMlMjBvbiUyMHBsYXR0ZXJ8ZW58MXwwfHx8MTc5MTM2NTY2NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="Danish pastries shared on a wooden board" width="800" height="600" loading="lazy" />
            </div>
            {" "}
            <span className="m-text-4 st__step">Step 4</span>
            {" "}
            <h3 className="m-text-3">Share the box</h3>
            <p className="m-text m-card__copy">Office, park, kitchen table. Tell us which bake won; next month’s list listens.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
