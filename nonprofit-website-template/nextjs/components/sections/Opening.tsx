/** opening: yellow screen: "An hour is the whole ask.", a paragraph, a button and three numbered step cards (animation: scene:opening-how) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="opening__second" id="how">
        <div className="wrap how__grid">
          <div className="how__head">
            <h1 className="m-text-2 how__title">An hour is the whole ask.</h1>
            <p className="m-text-7 how__lead">No rota to sign and no minimum term. Pick a slot that suits your week, turn up, and go home knowing exactly what your hour did.</p>
            {" "}
            <a className="m-btn-3" href="#hours">
              <span className="m-btn-3__label">See this week's hours</span>
              <svg className="m-btn-3__icon" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 9 9 3M4 3h5v5" />
              </svg>
            </a>
          </div>
          <ol className="how__steps" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="m-tab how__step">
              <span className="m-text-5">01</span>
              <h3 className="m-text-3">Pick an hour</h3>
              <p className="m-text">Browse what groups near you need this week by street, day and how long you have got.</p>
            </li>
            <li className="m-tab-2 how__step">
              <span className="m-text-5">02</span>
              <h3 className="m-text-3">Meet your crew</h3>
              <p className="m-text">Your group lead texts the door code, what to wear and who puts the kettle on.</p>
            </li>
            <li className="m-tab how__step">
              <span className="m-text-5">03</span>
              <h3 className="m-text-3">Show up</h3>
              <p className="m-text">Do the hour. Stay longer if you like, or skip a week without anyone chasing you.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
