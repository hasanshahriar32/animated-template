/** sessions: red paper sheet with four live session strips: date, title, guest and a Save a seat button (animation: scene:sessions) */
export default function Sessions() {
  return (
    <section id="sessions" className="sessions" data-8b-section="sessions" aria-labelledby="sessions-title">
      <div className="sessions__sheet" aria-hidden="true" />
      <div className="sessions__head">
        <h2 id="sessions-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">Halyard Ahead: four evenings, argued live</h2>
        <p className="m-text-6 sessions__lead">Each evening takes one signal from the forecast and puts it in front of the people it describes. The broadcast is free; the Bristol studio has sixty seats.</p>
      </div>
      <ol className="sessions__list" data-8b-items=":scope > li">
        <li className="sessions__strip">
          <div className="sessions__when">
            <span className="m-badge">Next live</span>
            <p className="m-text-4">
              <time dateTime="2026-10-21T18:00+01:00">Wed 21 Oct · 18:00 BST</time>
            </p>
          </div>
          <h3 className="m-text-5 sessions__title">Smaller rooms: influence after the feed</h3>
          <p className="m-text sessions__copy">Mara Ilves with three group-chat admins who reach more people than most magazines.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Save a seat</span>
            <svg className="m-btn-2__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
        </li>
        <li className="sessions__strip">
          <div className="sessions__when">
            <p className="m-text-4">
              <time dateTime="2026-10-28T18:00+00:00">Wed 28 Oct · 18:00 GMT</time>
            </p>
          </div>
          <h3 className="m-text-5 sessions__title">Slow proof: why day 400 beats launch day</h3>
          <p className="m-text sessions__copy">Jonah Achebe with a repair channel that reviews products a year late, on purpose.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Save a seat</span>
            <svg className="m-btn-2__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
        </li>
        <li className="sessions__strip">
          <div className="sessions__when">
            <p className="m-text-4">
              <time dateTime="2026-11-04T18:00+00:00">Wed 4 Nov · 18:00 GMT</time>
            </p>
          </div>
          <h3 className="m-text-5 sessions__title">Unpolished, on purpose</h3>
          <p className="m-text sessions__copy">Inès Duarte on one-take answers, kept mistakes and the end of the perfect post.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Save a seat</span>
            <svg className="m-btn-2__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
        </li>
        <li className="sessions__strip">
          <div className="sessions__when">
            <p className="m-text-4">
              <time dateTime="2026-11-18T18:00+00:00">Wed 18 Nov · 18:00 GMT</time>
            </p>
          </div>
          <h3 className="m-text-5 sessions__title">The forecast, argued</h3>
          <p className="m-text sessions__copy">The whole team takes questions — and the strongest objections — from the studio floor.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Save a seat</span>
            <svg className="m-btn-2__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
        </li>
      </ol>
    </section>
  );
}
