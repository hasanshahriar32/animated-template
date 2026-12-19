/** process: heading, paragraph and survey button on the left, a tower of five stage tiles on the right (survey, design, erect, inspect, strike) (animation: scene:erect) */
export default function Process() {
  return (
    <section id="process" className="m-surface" data-8b-section="process" aria-labelledby="process-title">
      <div className="pr-head" data-8b-box="pr-head@section">
        <h2 className="m-text-3" id="process-title"><span className="is-muted">From survey</span> to strike.</h2>
        <p className="m-text">Five stages, one contact, and the same chargehand from the first lift to the last wherever we can. Read it the way we build it: from the ground up.</p>
        {" "}
        <a className="m-btn-2" href="#contact">
          <span className="m-btn-2__label">Book the survey</span>
          <span className="m-btn-2__icon" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path d="M4 4l6 6-6 6M10 4l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
      <div className="pr-stage" data-8b-box="pr-stage@section">
        <ol className="pr-tower" data-8b-items="" data-8b-fixed="5">
          <li className="pr-lift" data-8b-box="pr-lift">
            <span className="pr-fill" aria-hidden="true" />
            <span className="pr-num m-text-6">Stage 1</span>
            <h3 className="m-text-5">Survey</h3>
            <p className="m-text-7">We walk the site, measure the elevations and check the ground, the access and the neighbours.</p>
          </li>
          <li className="pr-lift" data-8b-box="pr-lift">
            <span className="pr-fill" aria-hidden="true" />
            <span className="pr-num m-text-6">Stage 2</span>
            <h3 className="m-text-5">Design</h3>
            <p className="m-text-7">A TG20 sheet for standard work; an engineer's drawing for anything loaded, cantilevered or tall.</p>
          </li>
          <li className="pr-lift" data-8b-box="pr-lift">
            <span className="pr-fill" aria-hidden="true" />
            <span className="pr-num m-text-6">Stage 3</span>
            <h3 className="m-text-5">Erect</h3>
            <p className="m-text-7">A carded gang boards it out lift by lift, ties it in and fits every guardrail and toe board.</p>
          </li>
          <li className="pr-lift" data-8b-box="pr-lift">
            <span className="pr-fill" aria-hidden="true" />
            <span className="pr-num m-text-6">Stage 4</span>
            <h3 className="m-text-5">Inspect</h3>
            <p className="m-text-7">A handover certificate on day one, then an inspection every seven days and after every storm.</p>
          </li>
          <li className="pr-lift" data-8b-box="pr-lift">
            <span className="pr-fill" aria-hidden="true" />
            <span className="pr-num m-text-6">Stage 5</span>
            <h3 className="m-text-5">Strike</h3>
            <p className="m-text-7">We take it down top lift first, load it out and leave the pavement as clean as we found it.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
