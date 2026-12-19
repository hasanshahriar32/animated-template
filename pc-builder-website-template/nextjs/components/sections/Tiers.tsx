/** tiers: three price tiers as cards, the middle one dark (demo: Starter, Main rig, Flagship) (animation: scene:tiers-fan) */
export default function Tiers() {
  return (
    <section id="tiers" data-8b-section="tiers">
      <div className="l-wrap">
        <div className="tr-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">Tiers</p>
            <p className="m-head__meta">Prices include the build, tests and warranty</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">Three places to start</h2>
            <p className="m-text tr-lead">Every price is a starting point: the spec call sets the final list, and you approve it before we order a single part.</p>
          </div>
        </div>
        <div className="tr-grid" data-8b-items="" data-8b-fixed="3">
          <article className="tr-card">
            <div className="tr-top">
              <h3 className="m-text-6">Starter</h3>
              <span className="m-badge">1440p</span>
            </div>
            <p className="tr-price"><small>From</small>$1,450</p>
            <p className="m-text-7 tr-sub">High frame rates at 1440p, air cooled and quiet.</p>
            <ul className="tr-list m-text-7" data-8b-items="">
              <li>Mid-range processor and graphics</li>
              <li>32 GB matched memory</li>
              <li>2 TB fast storage</li>
              <li>Tuned air cooling</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Start with Starter</span>
              <span className="m-btn-2__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
            {" "}
            <p className="m-text-4 tr-ship">Ships in about two weeks</p>
          </article>
          <article className="tr-card tr-card--main">
            <div className="tr-top">
              <h3 className="m-text-6">Main rig</h3>
              <span className="m-badge">4K ready</span>
            </div>
            <p className="tr-price"><small>From</small>$2,800</p>
            <p className="m-text-7 tr-sub">The one most people order: 4K, streaming, room to grow.</p>
            <ul className="tr-list m-text-7" data-8b-items="">
              <li>High-end graphics, undervolted</li>
              <li>64 GB matched memory</li>
              <li>4 TB across two drives</li>
              <li>All-in-one or premium air</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Spec a Main rig</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
            {" "}
            <p className="m-text-4 tr-ship">Ships in about three weeks</p>
          </article>
          <article className="tr-card">
            <div className="tr-top">
              <h3 className="m-text-6">Flagship</h3>
              <span className="m-badge">Custom loop</span>
            </div>
            <p className="tr-price"><small>From</small>$4,900</p>
            <p className="m-text-7 tr-sub">Hand-bent tubing, sleeved everything, no limits but yours.</p>
            <ul className="tr-list m-text-7" data-8b-items="">
              <li>Top processor and graphics</li>
              <li>Custom water loop</li>
              <li>Colour-matched sleeving</li>
              <li>Home setup within 60 miles</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Plan a Flagship</span>
              <span className="m-btn-2__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
            {" "}
            <p className="m-text-4 tr-ship">Ships in four to five weeks</p>
          </article>
        </div>
      </div>
    </section>
  );
}
