/** relay: one row of eight city cells in midnight order that a coral line sweeps across, each turning dark (animation: scene:relay) */
export default function Relay() {
  return (
    <section id="relay" data-8b-section="relay" aria-labelledby="relay-title">
      <div className="rl-head">
        <div className="rl-head__aside">
          <p className="m-text-5">Around the world</p>
        </div>
        <div className="rl-head__main">
          <h2 className="m-text-4" id="relay-title" data-8b-motion="rise"><span className="m-text-4__ln">One film,</span> <span className="m-text-4__ln m-text-4__b">eight midnights</span></h2>
          <p className="m-text">On the last Friday of each month the same film starts at midnight in eight partner halls, one time zone after another, following the night west around the world.</p>
        </div>
      </div>
      <div className="rl-track">
        <ol className="rl-row" data-8b-items=":scope > .rl-city" data-8b-fixed="8">
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Auckland</span>
            <span className="m-text-5 rl-tz">UTC+13</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Tokyo</span>
            <span className="m-text-5 rl-tz">UTC+9</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Delhi</span>
            <span className="m-text-5 rl-tz">UTC+5:30</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Istanbul</span>
            <span className="m-text-5 rl-tz">UTC+3</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Rotterdam</span>
            <span className="m-text-5 rl-tz">UTC+1</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Lisbon</span>
            <span className="m-text-5 rl-tz">UTC+0</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">New York</span>
            <span className="m-text-5 rl-tz">UTC−4</span>
          </li>
          <li className="rl-city">
            <span className="rl-night" aria-hidden="true" />
            <span className="m-text-6 rl-name">Los Angeles</span>
            <span className="m-text-5 rl-tz">UTC−7</span>
          </li>
        </ol>
        {" "}
        <span className="rl-line" aria-hidden="true" />
      </div>
      <div className="rl-foot">
        <p className="m-text-2">Next relay: Friday 30 October, starting in Auckland at 11:00 Rotterdam time.</p>
      </div>
    </section>
  );
}
