/** preflight: a four-point file checklist beside a sample sheet that gets its bleed, trim marks, safe area and colour bar as the checks tick (animation: scene:preflight) */
export default function Preflight() {
  return (
    <section id="preflight" data-8b-section="preflight" aria-labelledby="preflight-title">
      <div className="pf-stage">
        <div className="pf-list">
          <h2 className="m-text-3" id="preflight-title">Send it right, get it right.</h2>
          <p className="m-text-5">Four things we check on every file. Get them right and your job skips the fix-up queue.</p>
          <ol className="pf-checks" data-8b-items=":scope > li">
            <li className="pf-check">
              <span className="pf-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5 9.5 17 19 7.5" />
                </svg>
              </span>
              <div>
                <h3 className="m-text-6">3 mm bleed on every edge</h3>
                <p className="m-text">Let colour run past the trim, so no white hairline shows after the cut.</p>
              </div>
            </li>
            <li className="pf-check">
              <span className="pf-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5 9.5 17 19 7.5" />
                </svg>
              </span>
              <div>
                <h3 className="m-text-6">Crop marks, or none at all</h3>
                <p className="m-text">Put them outside the bleed, or leave them off and we add our own.</p>
              </div>
            </li>
            <li className="pf-check">
              <span className="pf-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5 9.5 17 19 7.5" />
                </svg>
              </span>
              <div>
                <h3 className="m-text-6">Words 5 mm inside the trim</h3>
                <p className="m-text">Keep text and logos clear of the blade.</p>
              </div>
            </li>
            <li className="pf-check">
              <span className="pf-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5 9.5 17 19 7.5" />
                </svg>
              </span>
              <div>
                <h3 className="m-text-6">Colour at 300 dpi</h3>
                <p className="m-text">CMYK is best; RGB is fine too, we convert it and show you a proof first.</p>
              </div>
            </li>
          </ol>
          <p className="pf-send m-text">Email files to <a data-8b-placeholder="email" className="m-link" href="mailto:files@shortrun.example">files@shortrun.example</a> or bring them in on a stick.</p>
        </div>
        <figure className="pf-art">
          <div className="pf-sheet">
            <i className="pf-bleed" aria-hidden="true" />
            {" "}
            <div className="pf-clip">
              <img src="https://images.unsplash.com/photo-1715154470884-1c2be0b0129f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvc3RlciUyMHByaW50aW5nfGVufDF8MXx8fDE3OTE1Njc2NjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A linen tester resting on a colour calibration chart" width="1000" height="1504" loading="lazy" />
            </div>
            {" "}
            <i className="pf-safe" aria-hidden="true" />
            {" "}
            <i className="pf-trim pf-trim--tl" aria-hidden="true" />
            <i className="pf-trim pf-trim--tr" aria-hidden="true" />
            <i className="pf-trim pf-trim--br" aria-hidden="true" />
            <i className="pf-trim pf-trim--bl" aria-hidden="true" />
          </div>
          <div className="pf-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <figcaption className="m-text-4">A proof sheet with its bleed, trim marks, safe area and colour bar</figcaption>
        </figure>
      </div>
    </section>
  );
}
