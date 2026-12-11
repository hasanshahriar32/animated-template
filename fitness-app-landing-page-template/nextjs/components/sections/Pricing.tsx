/** pricing: three plans side by side with the same five rows: a free one, the recommended one in lime, and one for two people (animation: scene:pricing) */
export default function Pricing() {
  return (
    <section id="pricing" className="l-panel m-surface-2" data-8b-section="pricing">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Pick your<br />plan</h2>
      </div>
      <div className="l-panel__body">
        <p className="pr-lead m-text-5">Start free for 30 days on any plan. Switch or cancel from the app whenever you like.</p>
        <ul className="pr-plans" id="get-app" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="pr-plan">
            <div className="pr-head">
              <h3 className="m-text-3">Starter</h3>
            </div>
            <p className="pr-price">
              <strong>$0</strong>
              <span className="m-text">forever</span>
            </p>
            <ul className="pr-feats m-text">
              <li>Adaptive weekly plan</li>
              <li>Six classes a week</li>
              <li>Sunday clubs</li>
              <li className="is-off">Coach chat</li>
              <li className="is-off">Wearable sync</li>
            </ul>
            {" "}
            <a className="m-btn" href="#get-app">
              <span className="m-btn__label">Start free</span>
            </a>
          </li>
          <li className="pr-plan pr-plan--pick">
            <div className="pr-head">
              <h3 className="m-text-3">Pro</h3>
              <span className="m-badge-2">Most chosen</span>
            </div>
            <p className="pr-price">
              <strong>$12</strong>
              <span className="m-text">per month</span>
            </p>
            <ul className="pr-feats m-text">
              <li>Adaptive weekly plan</li>
              <li>Every class, all five disciplines</li>
              <li>Sunday clubs and challenges</li>
              <li>Coach chat</li>
              <li>Wearable sync</li>
            </ul>
            {" "}
            <a className="m-btn" href="#get-app">
              <span className="m-btn__label">Try Pro free</span>
            </a>
          </li>
          <li className="pr-plan pr-plan--dark">
            <div className="pr-head">
              <h3 className="m-text-3">Duo</h3>
            </div>
            <p className="pr-price">
              <strong>$19</strong>
              <span className="m-text">per month, two people</span>
            </p>
            <ul className="pr-feats m-text">
              <li>Everything in Pro, twice</li>
              <li>Shared weekly plan</li>
              <li>Couple and partner workouts</li>
              <li>One coach for both</li>
              <li>Wearable sync</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#get-app">
              <span className="m-btn__label">Try Duo free</span>
            </a>
          </li>
        </ul>
        <p className="pr-note m-text-4">Prices in US dollars, taxes included where required.</p>
      </div>
    </section>
  );
}
