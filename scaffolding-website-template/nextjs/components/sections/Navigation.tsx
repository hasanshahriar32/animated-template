/** navigation: white quote button and black menu button at the top right; menu opens a full-screen black overlay with six links, phone, email and yard hours */
export default function Navigation() {
  return (
    <nav id="navigation" data-8b-section="navigation" aria-label="Main">
      <div className="nav-bar" data-8b-bar="hide" data-8b-bar-after="160px">
        <a className="m-btn nav-quote" href="#contact">
          <span className="m-btn__label">Get a quote</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path d="M4 4l6 6-6 6M10 4l6 6-6 6" />
            </svg>
          </span>
        </a>
        {" "}
        <button className="m-iconbtn nav-menu" type="button" popoverTarget="menu">
          <span className="m-iconbtn__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="sr">Open the menu</span>
        </button>
      </div>
      <div className="nav-overlay is-dark" id="menu" popover="">
        <div className="nav-overlay__top">
          <a className="nav-overlay__mark" href="#opening">Baylift<span /></a>
          {" "}
          <button className="m-iconbtn-2 nav-close" type="button" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <span className="m-iconbtn-2__bars" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="sr">Close the menu</span>
          </button>
        </div>
        <ul className="nav-overlay__links" data-8b-items="">
          <li>
            <a href="#services">What we put up</a>
          </li>
          <li>
            <a href="#process">Survey to strike</a>
          </li>
          <li>
            <a href="#projects">Recent jobs</a>
          </li>
          <li>
            <a href="#inspections">Inspections</a>
          </li>
          <li>
            <a href="#crew">Our crews</a>
          </li>
          <li>
            <a href="#contact">Book a survey</a>
          </li>
        </ul>
        <div className="nav-overlay__foot m-text-7">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:survey@baylift.example">survey@baylift.example</a>
          {" "}
          <span>Yard open Mon–Fri 7:00–17:00</span>
        </div>
      </div>
    </nav>
  );
}
