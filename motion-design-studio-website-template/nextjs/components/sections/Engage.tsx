/** engage: three engagement plans as hairline rows, each with a pace line and an orange runner (animation: scene:engage-pace) */
export default function Engage() {
  return (
    <section id="engage" data-8b-section="engage" aria-labelledby="engage-title">
      <div className="wrap">
        <div className="en-head">
          <h2 id="engage-title" className="m-text-3" data-8b-motion="brake">Three ways to start moving</h2>
          <p className="m-text">Every engagement starts with the tempo workshop. After that, pick the pace that fits the work.</p>
        </div>
        <ol className="en-plans" data-8b-items=":scope > .en-plan" data-8b-fixed="3">
          <li className="en-plan" data-pace="sprint">
            <div className="en-name">
              <span className="m-dot" aria-hidden="true" />
              <h3 className="m-text-3" data-8b-motion="brake">Sprint</h3>
              <p className="m-text-2">Two weeks</p>
            </div>
            <div className="en-what">
              <p className="m-text">One focused piece: a launch loop set, a motion audit of what you already have, or a teaser for the film to come.</p>
            </div>
            <div className="en-price">
              <p className="m-text-5">From €12,000</p>
              <a className="m-link" href="#contact">Book a sprint</a>
            </div>
            <div className="en-line" aria-hidden="true">
              <span className="en-runner" />
            </div>
          </li>
          <li className="en-plan" data-pace="season">
            <div className="en-name">
              <span className="m-dot" aria-hidden="true" />
              <h3 className="m-text-3" data-8b-motion="brake">Season</h3>
              <p className="m-text-2">Twelve weeks</p>
            </div>
            <div className="en-what">
              <p className="m-text">A motion system and the launch it was built for: film, cutdowns and the rules, handed over to your team at the end.</p>
            </div>
            <div className="en-price">
              <p className="m-text-5">From €48,000</p>
              <a className="m-link" href="#contact">Plan a season</a>
            </div>
            <div className="en-line" aria-hidden="true">
              <span className="en-runner" />
            </div>
          </li>
          <li className="en-plan" data-pace="laps">
            <div className="en-name">
              <span className="m-dot" aria-hidden="true" />
              <h3 className="m-text-3" data-8b-motion="brake">Always on</h3>
              <p className="m-text-2">Month by month</p>
            </div>
            <div className="en-what">
              <p className="m-text">A standing crew for your channels: weekly posts, monthly films and a review every Friday.</p>
            </div>
            <div className="en-price">
              <p className="m-text-5">From €9,500 a month</p>
              <a className="m-link" href="#contact">Start a retainer</a>
            </div>
            <div className="en-line" aria-hidden="true">
              <span className="en-runner" />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
