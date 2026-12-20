/** report: pale panel with the guarantee copy and a Book a sweep button, beside a dark report card with four priced rows, three checks and a torn stub with a stamp (animation: scene:certificate) */
export default function Report() {
  return (
    <section id="report" className="report" data-8b-section="report">
      <div className="m-surface inset report__panel">
        <div className="wrap report__grid">
          <div className="report__copy">
            <h2 className="m-text-3 report__title" data-8b-motion="rise" data-8b-enter="90%">If it still smokes, we come back</h2>
            <p className="m-text-6 report__lead" data-8b-motion="rise" data-8b-enter="90%">Every sweep ends with a signed report and a promise: if the fire smokes into the room within 60 days, we return and fix the cause at no charge. No call-out fee, no argument.</p>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book a sweep</span>
            </a>
          </div>
          <div className="report__cert">
            <div className="report__card">
              <div className="report__card-head">
                <h3 className="m-text-4 report__card-title">Sweep and inspection report</h3>
                {" "}
                <span className="m-text-5 report__brand">Updraft</span>
              </div>
              <dl className="report__rows" data-8b-items="">
                <div className="report__row">
                  <dt className="m-text report__item">Chimney sweep, one flue</dt>
                  <dd className="report__price">$189</dd>
                </div>
                <div className="report__row">
                  <dt className="m-text report__item">Camera inspection, level 2</dt>
                  <dd className="report__price">$95</dd>
                </div>
                <div className="report__row">
                  <dt className="m-text report__item">Stove or insert service</dt>
                  <dd className="report__price">$149</dd>
                </div>
                <div className="report__row">
                  <dt className="m-text report__item">Return visit if it smokes</dt>
                  <dd className="report__price">$0</dd>
                </div>
              </dl>
              <ul className="report__checks" data-8b-items="">
                <li className="m-text-5 report__check"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d="M2.5 8.5l3.5 3.5 7.5-8" /></svg>A CSIA-certified sweep on site</li>
                <li className="m-text-5 report__check"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d="M2.5 8.5l3.5 3.5 7.5-8" /></svg>Photos of every liner joint</li>
                <li className="m-text-5 report__check"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d="M2.5 8.5l3.5 3.5 7.5-8" /></svg>Your next sweep date in writing</li>
              </ul>
            </div>
            <div className="report__stub">
              <p className="m-text-5 report__no">No. 4127 · Kingston, NY</p>
              {" "}
              <svg className="report__stamp" viewBox="0 0 140 140" aria-hidden="true">
                {" "}
                <defs>
                  <path id="report-ring" d="M70 70m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" />
                </defs>
                {" "}
                <circle cx="70" cy="70" r="66" fill="none" stroke="currentColor" strokeWidth="2.5" />
                {" "}
                <circle cx="70" cy="70" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                {" "}
                <text fontSize="13" fontWeight="600" letterSpacing="2.4" fill="currentColor">
                  <textPath href="#report-ring">SWEPT CLEAN · CERTIFIED SWEEP ·</textPath>
                </text>
                {" "}
                <path d="M54 71l11 11 22-24" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                {" "}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
