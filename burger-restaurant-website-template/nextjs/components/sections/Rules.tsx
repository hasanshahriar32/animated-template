/** rules: five house rules in huge type that a black band re-colours as they pass through the middle of the screen (animation: scene:rules) */
export default function Rules() {
  return (
    <section id="rules" className="ru" data-8b-section="rules" aria-labelledby="rules-title">
      <h2 id="rules-title" className="m-text-2 ru-title">House rules.</h2>
      <div className="ru-wrap">
        <ol className="ru-list" data-8b-items=":scope > li">
          <li className="ru-rule">
            <p className="m-text-9 ru-rule__text">Order at the counter.</p>
            <p className="m-text ru-rule__note">We shout your name when it's ready. Loudly.</p>
          </li>
          <li className="ru-rule">
            <p className="m-text-9 ru-rule__text">Hands, not cutlery.</p>
            <p className="m-text ru-rule__note">Napkins are free and endless.</p>
          </li>
          <li className="ru-rule">
            <p className="m-text-9 ru-rule__text">The pickle jar is shared.</p>
            <p className="m-text ru-rule__note">Use the tongs. Everyone is watching.</p>
          </li>
          <li className="ru-rule">
            <p className="m-text-9 ru-rule__text">Booths seat six. Squeeze.</p>
            <p className="m-text ru-rule__note">Seven or more? Book a booth below.</p>
          </li>
          <li className="ru-rule">
            <p className="m-text-9 ru-rule__text">Extra brine is fine.</p>
            <p className="m-text ru-rule__note">Nobody judges. We do it too.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
