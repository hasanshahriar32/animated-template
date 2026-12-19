/** inspections: heading, paragraph and a six-item checklist beside a status card that turns from Do not use to Safe to use (animation: scene:tag) */
export default function Inspections() {
  return (
    <section id="inspections" className="m-surface" data-8b-section="inspections" aria-labelledby="inspections-title">
      <div className="ins-copy">
        <h2 className="m-text-3" id="inspections-title"><span className="is-muted">Tagged, and inspected</span> every seven days.</h2>
        <p className="m-text">A scaffold is only as safe as its last inspection. Ours get a handover certificate on the first day, a written inspection every seven days and another after high winds or any alteration — and the tag at the ladder always says which.</p>
        <ul className="ins-list" data-8b-items="" data-8b-motion="lift">
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span className="m-text">Base plates and sole boards sound, nothing undermined</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span className="m-text">Every tie and anchor in place and tested</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span className="m-text">Boards complete: no gaps, trips or overhangs</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span className="m-text">Guardrails and toe boards on every working lift</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span className="m-text">Ladder or stair access secured and gated</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span className="m-text">Loading within the scaffold's design class</span>
          </li>
        </ul>
      </div>
      <div className="ins-turn">
        <div className="ins-card">
          <div className="ins-face ins-face--safe">
            <p className="m-text-6">After the inspection</p>
            <p className="ins-status">Safe to use</p>
            <dl className="ins-meta">
              <div>
                <dt className="m-text-6">Inspected by</dt>
                <dd className="m-text-7">Baylift chargehand</dd>
              </div>
              <div>
                <dt className="m-text-6">Next inspection</dt>
                <dd className="m-text-7">Within seven days</dd>
              </div>
              <div>
                <dt className="m-text-6">Duty</dt>
                <dd className="m-text-7">General purpose, load class 3</dd>
              </div>
            </dl>
          </div>
          <div className="ins-face ins-face--stop is-dark">
            <p className="m-text-6">Before the inspection</p>
            <p className="ins-status">Do not use</p>
            <p className="m-text-7">Incomplete, altered or waiting for its check. Nobody climbs until the tag is turned.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
