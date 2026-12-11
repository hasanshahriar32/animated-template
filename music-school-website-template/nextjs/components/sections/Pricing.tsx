/** pricing: three plan cards joined by two black bridges, the middle one beige with a discount badge (demo: Monthly, Term, Family) (animation: scene:pricing-bridges) */
export default function Pricing() {
  return (
    <section id="pricing" data-8b-section="pricing" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="pricing__head">
          <h2 id="pricing-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">One price a month, a lesson every week</h2>
          <p className="m-text">The first lesson is free. After that, pause or cancel any month; unused lessons move to the next one.</p>
        </div>
        <div className="plans" data-8b-items=":scope > .plan" data-8b-fixed="3">
          <article className="plan m-surface">
            <div className="plan__top">
              <h3 className="m-text-3">Monthly</h3>
            </div>
            <p className="plan__price">$120<small> / month</small></p>
            <p className="m-text-4">Four 45-minute lessons with your mentor.</p>
            <ul className="m-text-4">
              <li><span className="m-diamond" aria-hidden="true" />A practice plan after every lesson</li>
              <li><span className="m-diamond" aria-hidden="true" />Recordings of each lesson</li>
              <li><span className="m-diamond" aria-hidden="true" />Switch instrument any month</li>
            </ul>
            {" "}
            <a className="m-btn-3" href="#contact">Start monthly</a>
          </article>
          {" "}
          <svg className="plan-bridge" viewBox="0 0 72 92" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0C24 0 26 30 36 30S48 0 72 0V92C48 92 46 62 36 62S24 92 0 92Z" fill="currentColor" />
          </svg>
          {" "}
          <article className="plan plan--term m-surface-2">
            <div className="plan__top">
              <h3 className="m-text-3">Term</h3>
              <span className="m-badge">−15%</span>
            </div>
            <p className="plan__price">$102<small> / month, billed per term</small></p>
            <p className="m-text-4">Twelve lessons over three months.</p>
            <ul className="m-text-4">
              <li><span className="m-diamond" aria-hidden="true" />Everything in Monthly</li>
              <li><span className="m-diamond" aria-hidden="true" />One masterclass seat each term</li>
              <li><span className="m-diamond" aria-hidden="true" />A slot at the stage night</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start a term</span>
            </a>
          </article>
          {" "}
          <svg className="plan-bridge" viewBox="0 0 72 92" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0C24 0 26 30 36 30S48 0 72 0V92C48 92 46 62 36 62S24 92 0 92Z" fill="currentColor" />
          </svg>
          {" "}
          <article className="plan m-surface">
            <div className="plan__top">
              <h3 className="m-text-3">Family</h3>
            </div>
            <p className="plan__price">$190<small> / month</small></p>
            <p className="m-text-4">Two students, eight lessons between them.</p>
            <ul className="m-text-4">
              <li><span className="m-diamond" aria-hidden="true" />One mentor or two</li>
              <li><span className="m-diamond" aria-hidden="true" />Shared covers shop credit</li>
              <li><span className="m-diamond" aria-hidden="true" />A duet slot at the stage night</li>
            </ul>
            {" "}
            <a className="m-btn-3" href="#contact">Start family</a>
          </article>
        </div>
      </div>
    </section>
  );
}
