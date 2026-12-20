import type { CSSProperties } from 'react';

/** monitors: five monitor cards (websites, APIs, cron jobs, SSL and domains, ports and ping) with a type index that follows the reading (animation: scene:monitors) */
export default function Monitors() {
  return (
    <section className="monitors" id="monitors" data-8b-section="monitors" aria-labelledby="monitors-title">
      <div className="mn-grid u-wrap">
        <div className="mn-side">
          <h2 className="m-text-2 mn-title" id="monitors-title">Five things that break. <span className="m-text-2__dim">Usually at night.</span></h2>
          <p className="m-text-4 mn-lead">Websites, APIs, the cron job nobody remembers, the certificate that expires on a Sunday, the database port. One monitor each, one place to look.</p>
        </div>
        <div className="mn-cards" data-8b-items="">
          <ol className="mn-index" aria-hidden="true" data-8b-box="monitors-index@section">
            <li className="mn-index__rail">
              <span className="mn-index__fill" />
            </li>
          </ol>
          <article className="mn-card m-surface" data-8b-motion="mark" data-8b-enter="62% toggle" id="mon-websites" style={{ '--mn-color': "var(--color-9)" } as CSSProperties}>
            <header className="mn-card__head">
              <span className="mn-card__dot" aria-hidden="true" />
              <h3 className="m-text-5 mn-card__name" data-8b-copies="1">Websites</h3>
              <p className="m-text-3 mn-card__every">Every 30 s</p>
            </header>
            <p className="m-text-6 mn-card__req">GET ledgerly.example/pricing</p>
            <p className="mn-card__text">Status code, response time and a phrase that must be on the page. A CDN serving a blank 200 still counts as down.</p>
            <dl className="mn-read" data-8b-motion="scan">
              <div>
                <dt>Status</dt>
                <dd>200 OK</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Response</dt>
                <dd>412 ms</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Phrase “Start a trial”</dt>
                <dd>Found</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Regions</dt>
                <dd>16 of 16 agree</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
            </dl>
          </article>
          <article className="mn-card m-surface" data-8b-motion="mark" data-8b-enter="62% toggle" id="mon-apis" style={{ '--mn-color': "var(--color-12)" } as CSSProperties}>
            <header className="mn-card__head">
              <span className="mn-card__dot" aria-hidden="true" />
              <h3 className="m-text-5 mn-card__name" data-8b-copies="1">APIs</h3>
              <p className="m-text-3 mn-card__every">Every 30 s</p>
            </header>
            <p className="m-text-6 mn-card__req">POST /v2/invoices with a JSON body</p>
            <p className="mn-card__text">Send a real request with headers and a body, then assert on what comes back — not just that something did.</p>
            <dl className="mn-read" data-8b-motion="scan">
              <div>
                <dt>status == 201</dt>
                <dd>201 Created</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>body.id</dt>
                <dd>exists</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>latency &lt; 800 ms</dt>
                <dd>233 ms</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>content-type</dt>
                <dd>application/json</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
            </dl>
          </article>
          <article className="mn-card m-surface" data-8b-motion="mark" data-8b-enter="62% toggle" id="mon-cron" style={{ '--mn-color': "var(--color-13)" } as CSSProperties}>
            <header className="mn-card__head">
              <span className="mn-card__dot" aria-hidden="true" />
              <h3 className="m-text-5 mn-card__name" data-8b-copies="1">Cron jobs</h3>
              <p className="m-text-3 mn-card__every">Daily</p>
            </header>
            <p className="m-text-6 mn-card__req">nightly-backup pings when it finishes</p>
            <p className="mn-card__text">Your job calls a URL at the end of each run. A late, missing or failed ping pages someone before the backup is needed.</p>
            <dl className="mn-read" data-8b-motion="scan">
              <div>
                <dt>Last ping</dt>
                <dd>02:00:04</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Run time</dt>
                <dd>3 min 12 s</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Grace period</dt>
                <dd>15 minutes</dd>
                <dd className="m-text-3 mn-info">Set</dd>
              </div>
              <div>
                <dt>Next run</dt>
                <dd>02:00 tomorrow</dd>
                <dd className="m-text-3 mn-info">Due</dd>
              </div>
            </dl>
          </article>
          <article className="mn-card m-surface" data-8b-motion="mark" data-8b-enter="62% toggle" id="mon-ssl" style={{ '--mn-color': "var(--color-11)" } as CSSProperties}>
            <header className="mn-card__head">
              <span className="mn-card__dot" aria-hidden="true" />
              <h3 className="m-text-5 mn-card__name" data-8b-copies="1">SSL &amp; domains</h3>
              <p className="m-text-3 mn-card__every">Twice a day</p>
            </header>
            <p className="m-text-6 mn-card__req">ledgerly.example and app.ledgerly.example</p>
            <p className="mn-card__text">Certificates and domain registrations love to expire on weekends. You hear about it 30, 14 and 3 days ahead, not from a browser warning.</p>
            <dl className="mn-read" data-8b-motion="scan">
              <div>
                <dt>Certificate</dt>
                <dd>23 days left</dd>
                <dd className="m-text-3 mn-warn">Warn</dd>
              </div>
              <div>
                <dt>Chain</dt>
                <dd>Valid, TLS 1.3</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Domain</dt>
                <dd>Renews 14 Jan 2027</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>DNS</dt>
                <dd>4 records match</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
            </dl>
          </article>
          <article className="mn-card m-surface" data-8b-motion="mark" data-8b-enter="62% toggle" id="mon-ports" style={{ '--mn-color': "var(--color-15)" } as CSSProperties}>
            <header className="mn-card__head">
              <span className="mn-card__dot" aria-hidden="true" />
              <h3 className="m-text-5 mn-card__name" data-8b-copies="1">Ports &amp; ping</h3>
              <p className="m-text-3 mn-card__every">Every minute</p>
            </header>
            <p className="m-text-6 mn-card__req">db-primary.internal:5432</p>
            <p className="mn-card__text">TCP, ping and DNS for the parts of the stack that don’t speak HTTP — from our regions, or from a small probe inside your network.</p>
            <dl className="mn-read" data-8b-motion="scan">
              <div>
                <dt>TCP 5432</dt>
                <dd>Open</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Ping</dt>
                <dd>18 ms</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Packet loss</dt>
                <dd>0%</dd>
                <dd className="m-text-3 mn-pass">Pass</dd>
              </div>
              <div>
                <dt>Probe</dt>
                <dd>eu-private-1</dd>
                <dd className="m-text-3 mn-info">Live</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
