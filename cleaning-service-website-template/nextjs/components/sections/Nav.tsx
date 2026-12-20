/** navigation: white top bar: logo with four colour squares, five links, Log in and Book a clean buttons; hides on scroll down; phone menu overlay */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="136px">
      <div className="wrap nav__bar" data-8b-box="nav@html">
        <a className="nav__logo" href="#opening" aria-label="Homefolk, back to top">
          <span className="nav__mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Homefolk</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link-2" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link-2" href="#visit">How a visit runs</a>
          {" "}
          <a className="m-link-2" href="#crew">Crew</a>
          {" "}
          <a className="m-link-2" href="#plans">Prices</a>
          {" "}
          <a className="m-link-2" href="#faq">FAQ</a>
        </nav>
        <div className="nav__actions">
          <a className="m-btn-2 nav__login" href="#app">
            <span className="m-btn__label">Log in</span>
          </a>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a clean</span>
          </a>
          {" "}
          <button className="m-iconbtn nav__menu" type="button" aria-label="Open menu" popoverTarget="nav-overlay">
            <svg className="m-iconbtn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>
      <div className="nav__overlay" id="nav-overlay" role="dialog" aria-modal="true" aria-label="Menu" popover="">
        <div className="nav__overlay-top">
          <a className="nav__logo" href="#opening">
            <span className="nav__mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span>Homefolk</span>
          </a>
          {" "}
          <button className="m-iconbtn nav__close" type="button" aria-label="Close menu" popoverTarget="nav-overlay" popoverTargetAction="hide" autoFocus>
            <svg className="m-iconbtn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          <a className="m-link-2" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link-2" href="#visit">How a visit runs</a>
          {" "}
          <a className="m-link-2" href="#crew">Crew</a>
          {" "}
          <a className="m-link-2" href="#plans">Prices</a>
          {" "}
          <a className="m-link-2" href="#faq">FAQ</a>
        </nav>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a clean</span>
        </a>
      </div>
      {" "}
      <span className="mark nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "8px" }} aria-hidden="true" hidden />
    </header>
  );
}
