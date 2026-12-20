import type { CSSProperties } from 'react';

/** setup: three stacked step cards: paste a URL, choose who wakes up, go to sleep (animation: scene:setup) */
export default function Setup() {
  return (
    <section className="setup" id="setup" data-8b-section="setup" aria-labelledby="setup-title">
      <div className="u-wrap">
        <h2 className="m-text-2 su-title" id="setup-title">Four minutes <span className="m-text-2__dim">to your first check.</span></h2>
        <ol className="su-steps" data-8b-items="" data-8b-fixed="3">
          <li className="su-step" style={{ '--su-i': "0" } as CSSProperties}>
            <div className="su-card su-card--ink">
              <div className="su-copy">
                <p className="m-text-5 su-num">01</p>
                <h3 className="m-text-2 su-name">Paste a URL.</h3>
                <p className="m-text-4 su-text">A page, an endpoint or a heartbeat URL. We suggest sensible checks; keep them or change them.</p>
              </div>
              <div className="su-ui m-surface">
                <p className="m-text-3 su-ui__label">New monitor</p>
                <p className="m-text-6 su-field">https://ledgerly.example/api/health</p>
                <ul className="su-chips" data-8b-items="">
                  <li className="su-chip">Expect 200</li>
                  <li className="su-chip">Under 800 ms</li>
                  <li className="su-chip">Every 30 s</li>
                  <li className="su-chip">All regions</li>
                </ul>
              </div>
            </div>
          </li>
          <li className="su-step" style={{ '--su-i': "1" } as CSSProperties}>
            <div className="su-card su-card--accent">
              <div className="su-copy">
                <p className="m-text-5 su-num">02</p>
                <h3 className="m-text-2 su-name">Choose who wakes up.</h3>
                <p className="m-text-4 su-text">Import a calendar rota or draw one in a minute. Escalation to the backup is set to five minutes until you change it.</p>
              </div>
              <div className="su-ui m-surface">
                <p className="m-text-3 su-ui__label">On call this week</p>
                <ul className="su-people" data-8b-items="">
                  <li className="su-person is-now">
                    <abbr title="Priya Dalgaard">PD</abbr>
                  </li>
                  <li className="su-person">
                    <abbr title="Ana Sørensen">AS</abbr>
                  </li>
                  <li className="su-person">
                    <abbr title="Jonas Lindahl">JL</abbr>
                  </li>
                </ul>
                <p className="su-line">Priya first, then Ana after five quiet minutes.</p>
              </div>
            </div>
          </li>
          <li className="su-step" style={{ '--su-i': "2" } as CSSProperties}>
            <div className="su-card su-card--quiet">
              <div className="su-copy">
                <p className="m-text-5 su-num">03</p>
                <h3 className="m-text-2 su-name">Go to sleep.</h3>
                <p className="m-text-4 su-text">If something breaks, you hear about it before the first customer email. If nothing does, you won’t hear from us at all.</p>
              </div>
              <div className="su-ui m-surface">
                <p>
                  <span className="m-badge is-up"><span className="m-badge__dot" aria-hidden="true" />Watching 3 monitors</span>
                </p>
                <dl className="su-list">
                  <div>
                    <dt>ledgerly.example</dt>
                    <dd>Up for 41 days</dd>
                  </div>
                  <div>
                    <dt>POST /v2/invoices</dt>
                    <dd>Up for 12 days</dd>
                  </div>
                  <div>
                    <dt>nightly-backup</dt>
                    <dd>Ran at 02:00</dd>
                  </div>
                </dl>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
