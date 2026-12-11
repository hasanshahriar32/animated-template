/** thesis: first screen: a tall collage arrow on the left, the h1 "Attention doesn't drift. It turns.", a lead, a facts line and two buttons (animation: scene:thesis) */
export default function Thesis() {
  return (
    <section id="thesis" className="thesis" data-8b-section="thesis" aria-labelledby="thesis-title">
      <div className="thesis__dock" aria-hidden="true">
        <div className="m-arrow thesis__arrow" aria-hidden="true">
          <span className="m-arrow__part m-arrow__shaft">
            <span className="m-arrow__flow">
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
          </span>
          <span className="m-arrow__part m-arrow__upper">
            <i />
            <i />
            <i />
          </span>
          <span className="m-arrow__part m-arrow__lower">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="thesis__body">
        <h1 id="thesis-title" className="m-text-2 thesis__title">Attention doesn’t drift. It turns.</h1>
        <p className="m-text-6 thesis__lead">Every year we sit with thousands of people and watch what they actually choose to look at — not what they say they like. The 2027 Forecast maps six turns in that attention, and where a brand should be standing when it arrives.</p>
        <p className="m-text-4 thesis__facts">3,200 conversations · nine markets · 41,000 hours of viewing diaries</p>
        <div className="thesis__actions">
          <a className="m-btn" href="#report">
            <span className="m-btn__label">Get the forecast</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
          {" "}
          <a className="m-btn-2" href="#sessions">
            <span className="m-btn-2__label">Watch live</span>
            <svg className="m-btn-2__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
