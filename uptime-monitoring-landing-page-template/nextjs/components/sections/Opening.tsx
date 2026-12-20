/** opening: first screen with an incident replay panel, then a white sheet with three words (Down, Paged, Fixed) and a claim (animation: scene:opening) */
export default function Opening() {
  return (
    <section className="opening" id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-hold">
        <div className="op-depth">
          <div className="op-screen u-wrap">
            <div className="op-copy">
              <h1 className="m-text-2 op-title" id="opening-title"><span>Downtime found by you.</span> <span className="m-text-2__dim">Not by your users.</span></h1>
              <p className="m-text-4 op-lead">Quietpage checks your sites, APIs and cron jobs from 16 cities every 30 seconds, confirms each failure from a second region, then wakes the one person on call — and nobody else.</p>
              <p className="op-facts" data-loop=""><strong className="m-text-6">Set up in four minutes.</strong> <span className="m-text-6 op-facts__dim">Free for your first ten monitors.</span></p>
              <div className="op-actions">
                <a className="m-btn" href="#pricing">
                  <span className="m-btn__label">Start monitoring free</span>
                  <span className="m-btn__arrow" aria-hidden="true">→</span>
                </a>
                {" "}
                <a className="m-link" href="#regions">
                  <span className="m-link__label">See how a check works</span>
                  <span className="m-link__arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="op-visual">
              <div className="op-panel m-surface" role="group" aria-label="Replay of a resolved incident">
                <div className="op-bar">
                  <p className="m-text-3 op-bar__name">checkout-api<span className="op-bar__env">production</span></p>
                  <p className="op-bar__status">
                    <span className="m-badge is-down op-down"><span className="m-badge__dot" aria-hidden="true" />6 of 16 regions failing</span>
                    <span className="m-badge is-up op-up"><span className="m-badge__dot" aria-hidden="true" />All 16 regions up</span>
                  </p>
                </div>
                <ol className="op-steps" data-8b-items="" data-8b-fixed="5">
                  <li className="op-steps__rail" aria-hidden="true">
                    <span className="op-steps__fill" />
                  </li>
                  <li className="op-step is-done">
                    <span className="op-step__mark" aria-hidden="true" />
                    <span className="m-text-3">Detected</span>
                  </li>
                  <li className="op-step is-now">
                    <span className="op-step__mark" aria-hidden="true" />
                    <span className="m-text-3">Confirmed</span>
                  </li>
                  <li className="op-step">
                    <span className="op-step__mark" aria-hidden="true" />
                    <span className="m-text-3">Paged</span>
                  </li>
                  <li className="op-step">
                    <span className="op-step__mark" aria-hidden="true" />
                    <span className="m-text-3">Acked</span>
                  </li>
                  <li className="op-step">
                    <span className="op-step__mark" aria-hidden="true" />
                    <span className="m-text-3">Resolved</span>
                  </li>
                </ol>
                <div className="op-incident">
                  <p className="m-text-3 op-incident__tag">Replay · incident 214</p>
                  <p className="m-text-6 op-incident__title">POST /v2/checkout returns 502 in Frankfurt and Paris</p>
                </div>
                <div className="op-graph">
                  <p className="m-text-3 op-graph__label">Response time · last 30 min</p>
                  <div className="op-graph__view">
                    <svg className="op-strip" data-loop="" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
                      <path className="op-strip__line" d="M0 56.1L12 55.7L24 51.3L36 54.9L48 47.1L60 47.1L72 48.1L84 41L96 52.6L108 59.8L120 53.7L132 53.1L144 43.1L156 41.3L168 52.6L180 49L192 51.3L204 57.3L216 51.2L228 52.7L240 46.3L252 37.5L264 50.1L276 55.2L288 54.8L300 57.1L312 46L324 45.8L336 52.2M408 51.1L420 38.5L432 48.3L444 48.9L456 53L468 57.2L480 49L492 53L504 51.3L516 39.8L528 45.8L540 49.9L552 54.2L564 61.8L576 49.4L588 43.9L600 56.1M600 56.1L612 55.7L624 51.3L636 54.9L648 47.1L660 47.1L672 48.1L684 41L696 52.6L708 59.8L720 53.7L732 53.1L744 43.1L756 41.3L768 52.6L780 49L792 51.3L804 57.3L816 51.2L828 52.7L840 46.3L852 37.5L864 50.1L876 55.2L888 54.8L900 57.1L912 46L924 45.8L936 52.2M1008 51.1L1020 38.5L1032 48.3L1044 48.9L1056 53L1068 57.2L1080 49L1092 53L1104 51.3L1116 39.8L1128 45.8L1140 49.9L1152 54.2L1164 61.8L1176 49.4L1188 43.9L1200 56.1" />
                      <path className="op-strip__spike" d="M336 52.2L348 27.5L360 14.1L372 12.9L384 15.4L396 27L408 51.1M936 52.2L948 27.5L960 14.1L972 12.9L984 15.4L996 27L1008 51.1" />
                    </svg>
                  </div>
                </div>
                <ol className="op-log" data-8b-items="">
                  <li className="op-log__row is-past">
                    <time dateTime="02:14:06">02:14:06</time>
                    <span>Frankfurt and Paris fail with HTTP 502</span>
                  </li>
                  <li className="op-log__row is-past">
                    <time dateTime="02:14:21">02:14:21</time>
                    <span>Virginia confirms — paging on-call</span>
                  </li>
                  <li className="op-log__row">
                    <time dateTime="02:14:24">02:14:24</time>
                    <span>Priya Dalgaard paged by push, then SMS</span>
                  </li>
                  <li className="op-log__row">
                    <time dateTime="02:15:02">02:15:02</time>
                    <span>Acked · status page says “Investigating”</span>
                  </li>
                  <li className="op-log__row">
                    <time dateTime="02:17:18">02:17:18</time>
                    <span>Deploy rolled back · resolved in 3 min 12 s</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="op-sheet">
        <div className="op-sheet__bg" aria-hidden="true" />
        <div className="op-sheet__in u-wrap">
          <div className="op-words" data-8b-items="" data-8b-fixed="3">
            <article className="op-word">
              <h2 className="m-text-2 op-word__title">Down.</h2>
              <p>Your checkout breaks at 2:14 a.m. Two regions see the 502 within a minute, and a third confirms it before anything rings.</p>
            </article>
            <article className="op-word">
              <h2 className="m-text-2 op-word__title">Paged.</h2>
              <p>Quietpage wakes the person on call — push first, then SMS, then a phone call — and leaves the rest of the team asleep.</p>
            </article>
            <article className="op-word">
              <h2 className="m-text-2 op-word__title">Fixed.</h2>
              <p>The rollback happens from a phone. The status page has said “Investigating” since 2:15, so support wakes up to answers, not tickets.</p>
            </article>
          </div>
          <div className="op-claim">
            <p className="m-text-2 op-claim__title">Monitoring for teams with no night shift.</p>
            <p className="m-text-4 op-claim__text">You don’t need an operations centre or an enterprise incident suite. You need to know first, wake one person, and tell customers what’s going on.</p>
          </div>
        </div>
      </div>
      {" "}
      <span className="op-mark" data-op-stage="2" data-8b-motion="mark" data-8b-enter="85.48% toggle" aria-hidden="true" />
      {" "}
      <span className="op-mark" data-op-stage="3" data-8b-motion="mark" data-8b-enter="70.97% toggle" aria-hidden="true" />
      {" "}
      <span className="op-mark" data-op-stage="4" data-8b-motion="mark" data-8b-enter="56.45% toggle" aria-hidden="true" />
    </section>
  );
}
