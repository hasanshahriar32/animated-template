import type { CSSProperties } from 'react';

/** opening: two screens in a dark panel: headline with two buttons, six service pills and location lines, then the wordmark, a closing paragraph and a four row list of what each rig gets (animation: scene:opening-drum) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" data-8b-box="opening">
      <div className="op-panel" aria-hidden="true">
        <div className="op-light">
          <span className="op-light__glow" />
          <span className="op-light__arc" />
          <span className="op-light__veil" />
        </div>
      </div>
      <div className="op-ring-track">
        <div className="op-ring-stage">
          <div className="op-ring-move">
            <div className="op-ring-intro">
              <div className="op-ring-tilt">
                <div className="op-ring-turn">
                  <ul className="op-ring" data-8b-items="" data-8b-fixed="8">
                    <li className="op-card" style={{ '--i': "0", '--lean': "-14deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img src="https://images.unsplash.com/photo-1632749042303-7f7a18ed6ff0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2FtaW5nJTIwcGMlMjBidWlsZHxlbnwxfDB8fHwxNzkxNDYyNDYwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Motherboard lit in teal inside a dark case" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "1", '--lean': "9deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img src="https://images.unsplash.com/photo-1651864757108-761b6af2a469?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cmdiJTIwcGMlMjBpbnRlcmlvcnxlbnwxfDF8fHwxNzkxNDYyNDc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Pink and blue fan rings glowing behind a graphics card" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "2", '--lean': "-6deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img src="https://images.unsplash.com/photo-1672395352215-85fa06e3d4df?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z3JhcGhpY3MlMjBjYXJkJTIwY2xvc2V1cHxlbnwxfDB8fHwxNzkxNDYyNDc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="Two white fans mounted on a brushed metal panel" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "3", '--lean': "12deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img src="https://images.unsplash.com/photo-1624138122932-09c1e7c91968?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGMlMjBmYW4lMjByZ2J8ZW58MXwyfHx8MTc5MTQ2MjUwMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="Memory modules glowing red and blue in the dark" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "4", '--lean': "-10deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img srcSet="https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmFtJTIwbWVtb3J5JTIwc3RpY2tzfGVufDF8MHx8fDE3OTE0NjI1MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60 230w, https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmFtJTIwbWVtb3J5JTIwc3RpY2tzfGVufDF8MHx8fDE3OTE0NjI1MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60 290w" sizes="(max-width: 767px) 76px, 23vw" src="https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmFtJTIwbWVtb3J5JTIwc3RpY2tzfGVufDF8MHx8fDE3OTE0NjI1MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Macro shot of a memory module's chips" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "5", '--lean': "7deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1680598810612-f2e434a9fc45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNwdSUyMHByb2Nlc3NvciUyMGNoaXB8ZW58MXwwfHx8MTc5MTQ2MjUyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60 300w, https://images.unsplash.com/photo-1680598810612-f2e434a9fc45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNwdSUyMHByb2Nlc3NvciUyMGNoaXB8ZW58MXwwfHx8MTc5MTQ2MjUyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60 380w" sizes="(max-width: 767px) 100px, 30vw" src="https://images.unsplash.com/photo-1680598810612-f2e434a9fc45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNwdSUyMHByb2Nlc3NvciUyMGNoaXB8ZW58MXwwfHx8MTc5MTQ2MjUyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="A processor standing on its edge on a dark table" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "6", '--lean': "-12deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img srcSet="https://images.unsplash.com/photo-1760708826212-2830909b45f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60 180w, https://images.unsplash.com/photo-1760708826212-2830909b45f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60 230w" sizes="(max-width: 767px) 60px, 18vw" src="https://images.unsplash.com/photo-1760708826212-2830909b45f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="A black fan and a white fan side by side" width="400" height="500" />
                      </div>
                    </li>
                    <li className="op-card" style={{ '--i': "7", '--lean': "10deg" } as CSSProperties}>
                      <div className="op-card__face">
                        <img src="https://images.unsplash.com/photo-1736457833735-a24989a1270f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cmdiJTIwcGMlMjBpbnRlcmlvcnxlbnwxfDF8fHwxNzkxNDYyNDc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="Blue-lit power cables routed through a case" width="400" height="500" />
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="op-first">
        <div className="op-copy">
          <h1 className="m-text-5">Hand-built gaming PCs, tuned to the games you actually play.</h1>
          <div className="op-actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Spec my rig</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
            {" "}
            <a className="m-btn-3" href="#builds">
              <span className="m-btn-3__label">See recent builds</span>
              <span className="m-btn-3__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <ul className="op-pills" data-8b-items="" aria-label="What we build">
          <li className="m-badge">Custom water loops</li>
          <li className="m-badge">Hand-sleeved cables</li>
          <li className="m-badge">Silent tuning</li>
          <li className="m-badge">Small form factor</li>
          <li className="m-badge">Streaming rigs</li>
          <li className="m-badge">48-hour burn-in</li>
        </ul>
        <div className="op-meta">
          <p className="m-text-4">East Austin, Texas</p>
          <p className="m-text-4">Building since 2019</p>
        </div>
      </div>
      <div className="op-second">
        <h2 className="op-mark m-text-2" style={{ '--len': "9" } as CSSProperties}>Caldera<sup>®</sup></h2>
        <div className="op-bay" aria-hidden="true" data-8b-box="opening-bay@section" />
        <div className="op-foot">
          <div className="op-say">
            <p className="m-text-5">Six builders, one bench. Every rig starts with a call about your games and your room, and leaves only after two days of stress tests.</p>
            {" "}
            <a className="m-btn-3" href="#bench">
              <span className="m-btn-3__label">Meet the bench</span>
              <span className="m-btn-3__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
          </div>
          <ul className="op-gets m-text-7" data-8b-items="">
            <li>
              <span>Cables</span>
              <span>Cut to length, hand-sleeved</span>
            </li>
            <li>
              <span>Testing</span>
              <span>48 hours, printed report</span>
            </li>
            <li>
              <span>Warranty</span>
              <span>Three years, parts and labour</span>
            </li>
            <li>
              <span>Support</span>
              <span>The builder's own number</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
