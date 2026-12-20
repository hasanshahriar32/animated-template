import type { CSSProperties } from 'react';

/** setup: headline with a photo, a book button and four numbered steps hanging from a tilted rule (demo: home setup) (animation: scene:setup) */
export default function Setup() {
  return (
    <section id="setup" className="section" data-8b-section="setup" aria-labelledby="setup-title">
      <div className="wrap">
        <div className="su-top">
          <div className="su-copy">
            <h2 className="m-text-3" id="setup-title">Set up in your room, not ours.</h2>
            <p className="m-text-6">A system that sounds right in a shop can sound wrong at home. So one of us comes with it, and stays until it doesn't.</p>
            <p>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a home setup</span>
                <span className="m-btn__disc" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
            </p>
          </div>
          <div data-8b-motion="rise">
            <div className="su-photo m-panel">
              <img className="m-photo" src="https://images.unsplash.com/photo-1693254565193-1037abeb9204?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cGxhY2luZyUyMG5lZWRsZSUyMG9uJTIwcmVjb3JkfGVufDF8MHx8fDE3OTE0NDU4Njh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="A hand lifts a turntable's tonearm by its finger lift over a spinning record" width="1600" height="1067" loading="lazy" />
            </div>
          </div>
        </div>
        <div className="su-level">
          <div className="su-rule" aria-hidden="true">
            <span className="su-bubble" />
          </div>
          <ol className="su-steps" data-8b-items="" data-8b-fixed="4">
            <li className="su-step m-surface" style={{ '--setup-li-su-step-translate-from-2': "54px" } as CSSProperties}>
              <p className="m-text-4">Step 1</p>
              <h3 className="m-text-5">Walk the room</h3>
              <p className="m-text">We listen to your walls, floor and furniture before anything comes out of a box.</p>
            </li>
            <li className="su-step m-surface" style={{ '--setup-li-su-step-translate-from-2': "-18px" } as CSSProperties}>
              <p className="m-text-4">Step 2</p>
              <h3 className="m-text-5">Place the speakers</h3>
              <p className="m-text">Distance, height and toe-in set by ear and tape measure, not by guesswork.</p>
            </li>
            <li className="su-step m-surface" style={{ '--setup-li-su-step-translate-from-2': "76px" } as CSSProperties}>
              <p className="m-text-4">Step 3</p>
              <h3 className="m-text-5">Level and align</h3>
              <p className="m-text">Deck levelled, cartridge aligned, tracking force and bias set to the gram.</p>
            </li>
            <li className="su-step m-surface" style={{ '--setup-li-su-step-translate-from-2': "12px" } as CSSProperties}>
              <p className="m-text-4">Step 4</p>
              <h3 className="m-text-5">Play your record</h3>
              <p className="m-text">We finish on a record you chose, at the volume you'll actually use.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
