/** navigation: fixed pale bar: menu button, four section links, the lowercase wordmark, Book a day button; hides on scroll down; phone menu as a full-screen popover */
export default function Navigation() {
  return (
    <header id="navigation" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="112px" data-8b-box="navigation@html">
      <div className="nav__bar m-surface">
        <button className="nav__menu m-icon" type="button" popoverTarget="nav-overlay">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 8h18M3 16h12" />
          </svg>
          <span>Menu</span>
        </button>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link" href="#floors">Floors</a>
          {" "}
          <a className="m-link" href="#membership">Membership</a>
          {" "}
          <a className="m-link" href="#programme">Programme</a>
        </nav>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Mezzo, back to the top">mezzo<sup>™</sup></a>
        {" "}
        <a className="m-btn nav__cta" href="#visit">
          <span className="m-btn__label">Book a day</span>
        </a>
      </div>
      <div className="nav__overlay" id="nav-overlay" popover="">
        <div className="nav__overlay-top">
          <span className="nav__overlay-note m-text-3">Ancoats, Manchester</span>
          {" "}
          <button className="nav__close m-icon" type="button" popoverTarget="nav-overlay" popoverTargetAction="hide" autoFocus>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
            <span>Close</span>
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          <a href="#rooms">Rooms</a>
          {" "}
          <a href="#floors">Floors</a>
          {" "}
          <a href="#membership">Membership</a>
          {" "}
          <a href="#members">Members</a>
          {" "}
          <a href="#programme">Programme</a>
          {" "}
          <a href="#visit">Visit</a>
        </nav>
        <p className="nav__overlay-note m-text">Open every day, 7am to 11pm.</p>
      </div>
    </header>
  );
}
