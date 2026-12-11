/** open-hours: "This week's open hours": six folder cards in a drawer, each with neighbourhood tab, cause, title, day and time, length, places left and a Book link (animation: scene:hours-drawer) */
export default function Hours() {
  return (
    <section id="hours" data-8b-section="open-hours">
      <div className="wrap hours__grid">
        <div className="hours__intro">
          <h2 className="m-text-2">This week's open hours</h2>
          <p className="m-text-7">214 hours are waiting across 38 groups this week. Here are six that still need hands; the full list filters by street, day and how long you have.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">See all 214 hours</span>
            <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </a>
        </div>
        <div className="hours__track">
          <ul className="hours__drawer" data-8b-items=":scope > .folder" data-8b-fixed="6">
            <li className="m-tab-4 folder folder--food">
              <span className="m-text-4 folder__tab">Govan</span>
              {" "}
              <span className="m-badge">Food</span>
              {" "}
              <h3 className="m-text-3 folder__title">Pack Saturday bags at the larder</h3>
              <dl className="folder__facts">
                <div>
                  <dt className="m-text-4">When</dt>
                  <dd>Sat 10:00</dd>
                </div>
                <div>
                  <dt className="m-text-4">Length</dt>
                  <dd>1 hour</dd>
                </div>
                <div>
                  <dt className="m-text-4">Places</dt>
                  <dd>6 left</dd>
                </div>
              </dl>
              {" "}
              <a className="m-link" href="#contact">Book this hour</a>
            </li>
            <li className="m-tab-4 folder folder--reading">
              <span className="m-text-4 folder__tab">Partick</span>
              {" "}
              <span className="m-badge">Reading</span>
              {" "}
              <h3 className="m-text-3 folder__title">Read with a P3 pupil after school</h3>
              <dl className="folder__facts">
                <div>
                  <dt className="m-text-4">When</dt>
                  <dd>Tue 15:30</dd>
                </div>
                <div>
                  <dt className="m-text-4">Length</dt>
                  <dd>1 hour</dd>
                </div>
                <div>
                  <dt className="m-text-4">Places</dt>
                  <dd>3 left</dd>
                </div>
              </dl>
              {" "}
              <a className="m-link" href="#contact">Book this hour</a>
            </li>
            <li className="m-tab-4 folder folder--river">
              <span className="m-text-4 folder__tab">Kelvinbridge</span>
              {" "}
              <span className="m-badge">River</span>
              {" "}
              <h3 className="m-text-3 folder__title">Litter pick the Kelvin walkway</h3>
              <dl className="folder__facts">
                <div>
                  <dt className="m-text-4">When</dt>
                  <dd>Sun 09:00</dd>
                </div>
                <div>
                  <dt className="m-text-4">Length</dt>
                  <dd>1.5 hours</dd>
                </div>
                <div>
                  <dt className="m-text-4">Places</dt>
                  <dd>12 left</dd>
                </div>
              </dl>
              {" "}
              <a className="m-link" href="#contact">Book this hour</a>
            </li>
            <li className="m-tab-4 folder folder--repairs">
              <span className="m-text-4 folder__tab">Dennistoun</span>
              {" "}
              <span className="m-badge">Repairs</span>
              {" "}
              <h3 className="m-text-3 folder__title">Fix bikes and kettles at repair night</h3>
              <dl className="folder__facts">
                <div>
                  <dt className="m-text-4">When</dt>
                  <dd>Thu 18:30</dd>
                </div>
                <div>
                  <dt className="m-text-4">Length</dt>
                  <dd>2 hours</dd>
                </div>
                <div>
                  <dt className="m-text-4">Places</dt>
                  <dd>4 left</dd>
                </div>
              </dl>
              {" "}
              <a className="m-link" href="#contact">Book this hour</a>
            </li>
            <li className="m-tab-4 folder folder--company">
              <span className="m-text-4 folder__tab">Shawlands</span>
              {" "}
              <span className="m-badge">Company</span>
              {" "}
              <h3 className="m-text-3 folder__title">Pour tea for older neighbours</h3>
              <dl className="folder__facts">
                <div>
                  <dt className="m-text-4">When</dt>
                  <dd>Wed 14:00</dd>
                </div>
                <div>
                  <dt className="m-text-4">Length</dt>
                  <dd>1 hour</dd>
                </div>
                <div>
                  <dt className="m-text-4">Places</dt>
                  <dd>5 left</dd>
                </div>
              </dl>
              {" "}
              <a className="m-link" href="#contact">Book this hour</a>
            </li>
            <li className="m-tab-4 folder folder--gardens">
              <span className="m-text-4 folder__tab">Springburn</span>
              {" "}
              <span className="m-badge">Gardens</span>
              {" "}
              <h3 className="m-text-3 folder__title">Weed the raised beds before the frost</h3>
              <dl className="folder__facts">
                <div>
                  <dt className="m-text-4">When</dt>
                  <dd>Sat 11:00</dd>
                </div>
                <div>
                  <dt className="m-text-4">Length</dt>
                  <dd>1 hour</dd>
                </div>
                <div>
                  <dt className="m-text-4">Places</dt>
                  <dd>8 left</dd>
                </div>
              </dl>
              {" "}
              <a className="m-link" href="#contact">Book this hour</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
