import type { CSSProperties } from 'react';

/** status: a customer status page shown in a frame that zooms out from one red day to ninety days (animation: scene:status) */
export default function Status() {
  return (
    <section className="status" id="status" data-8b-section="status" aria-labelledby="status-title">
      <div className="u-wrap">
        <div className="st-head">
          <h2 className="m-text-2 st-title" id="status-title">A status page <span className="m-text-2__dim">your customers believe.</span></h2>
          <p className="m-text-4">Hosted on your own domain and updated by the same incident that paged you. Customers subscribe, support stops guessing, and ninety days of history speak for themselves.</p>
        </div>
        <div className="st-frame" data-8b-box="status-frame@section">
          <div className="st-zoom" data-8b-box="status-zoom@section">
            <div className="st-page__head">
              <p className="m-text-5 st-brand">Ledgerly</p>
              <p className="m-text-3 st-url">status.ledgerly.example</p>
            </div>
            <p className="st-overall">
              <span className="st-overall__dot" aria-hidden="true" />
              <span className="m-text-5">All systems operational</span>
            </p>
            <ul className="st-rows" data-8b-items="">
              <li className="st-row">
                <div className="st-row__top">
                  <span className="m-text-6">Web app</span>
                  <data className="m-text-6 st-row__up" value="99.99">99.99%</data>
                </div>
                <div className="st-strip" role="img" aria-label="Web app: no incidents in 90 days" />
              </li>
              <li className="st-row st-row--note">
                <div className="st-row__top">
                  <span className="m-text-6">Public API</span>
                  <data className="m-text-6 st-row__up" value="99.97">99.97%</data>
                </div>
                <div className="st-strip" role="img" aria-label="Public API: one partial outage in 90 days">
                  <span className="st-mark is-down" style={{ '--day': "61" } as CSSProperties} data-8b-box="status-mark@section" />
                  <span className="st-note" style={{ '--day': "61" } as CSSProperties}>14 Mar · partial outage, 11 min</span>
                </div>
              </li>
              <li className="st-row">
                <div className="st-row__top">
                  <span className="m-text-6">Webhooks</span>
                  <data className="m-text-6 st-row__up" value="99.98">99.98%</data>
                </div>
                <div className="st-strip" role="img" aria-label="Webhooks: one degraded day in 90 days">
                  <span className="st-mark is-warn" style={{ '--day': "23" } as CSSProperties} />
                </div>
              </li>
              <li className="st-row">
                <div className="st-row__top">
                  <span className="m-text-6">Dashboard</span>
                  <data className="m-text-6 st-row__up" value="100">100%</data>
                </div>
                <div className="st-strip" role="img" aria-label="Dashboard: fully available for 90 days" />
              </li>
            </ul>
            <p className="m-text-3 st-legend">
              <span>90 days ago</span>
              <span>Today</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
