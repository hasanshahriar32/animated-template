import type { CSSProperties } from 'react';

/** opening: two screens: giant wordmark, a torn portrait sticker with a bubble, a term tape and intro with two buttons; then a statement surrounded by eight greeting bubbles (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__first">
        <h1 className="op__mark m-display" style={{ '--len': "10" } as CSSProperties}>
          <span className="op__mark-in">Small Talk</span>
        </h1>
        <div className="op__grid">
          <div className="op__side">
            <div className="op__tape">
              <span className="m-badge">Spring term</span>
              {" "}
              <p className="op__tape-text">Starts March 9 · evenings and Saturdays</p>
            </div>
            <figure className="m-card op__card">
              <img loading="lazy" className="m-card__img" src="https://images.unsplash.com/photo-1713942590288-1468a2d88ee4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c21hbGwlMjBncm91cCUyMGNvbnZlcnNhdGlvbiUyMGFyb3VuZCUyMHRhYmxlfGVufDF8MHx8fDE3OTEzNjU1ODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="Two people talking over coffee at a white table" width="1600" height="1067" />
              <span className="m-card__peel" aria-hidden="true" />
            </figure>
          </div>
          <div className="op__head">
            <div className="op__head-in" data-loop="">
              <figure className="m-sticker op__base" style={{ '--sticker-tear': "url(#tear-base-clip)" } as CSSProperties}>
                <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <use href="#tear-base" />
                </svg>
                {" "}
                <img className="m-sticker__img" src="https://images.unsplash.com/photo-1644587590591-aa9ed5f83782?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjB0YWxraW5nJTIwZ2VzdHVyaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTM2NTUwOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="A student with curly hair and glasses, mouth open in surprise, hand raised mid-sentence" width="1600" height="2400" fetchPriority="high" />
              </figure>
              <div className="op__lid-wrap">
                <div className="op__lid m-sticker" style={{ '--sticker-tear': "url(#tear-lid-clip)" } as CSSProperties}>
                  <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <use href="#tear-lid" />
                  </svg>
                  {" "}
                  <img className="m-sticker__img" src="https://images.unsplash.com/photo-1644587590591-aa9ed5f83782?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjB0YWxraW5nJTIwZ2VzdHVyaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTM2NTUwOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="" width="1600" height="2400" />
                </div>
              </div>
              <p className="m-bubble op__ask">
                <span className="m-bubble__text">Wait, how do you say that?</span>
              </p>
            </div>
          </div>
          <div className="op__intro">
            <p className="m-lead">A language school for curious grown-ups. Six languages, evening groups of eight, and lessons built from the conversations you actually have.</p>
            <div className="op__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free trial</span>
              </a>
              {" "}
              <a className="m-btn-2" href="#languages">
                <span className="m-btn-2__label">See the courses</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="op__second">
        <p className="op__statement m-statement" data-8b-split="words">Every big conversation starts with <span className="m-statement__accent">small talk</span>. The weather, the train, the coffee, the barber. We teach the ordinary, so the <span className="m-statement__accent">extraordinary</span> has somewhere to go.</p>
        <ul className="op__bubbles" data-8b-items=":scope > li">
          <li className="op__bubble">
            <span className="m-bubble">
              <span className="m-bubble__text" lang="es">¿Qué tal?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble-2">
              <span className="m-bubble-2__text">Lovely weather, huh?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble">
              <span className="m-bubble__text" lang="fr">Ça va&nbsp;?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble-2">
              <span className="m-bubble-2__text" lang="it">Come va?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble-2">
              <span className="m-bubble-2__text" lang="pt">Tudo bem?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble">
              <span className="m-bubble__text" lang="de">Wie geht's?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble-2">
              <span className="m-bubble-2__text">Is this seat taken?</span>
            </span>
          </li>
          <li className="op__bubble">
            <span className="m-bubble">
              <span className="m-bubble__text" lang="ja-Latn">O-genki desu ka?</span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
