/** navigation: pill with a lowercase wordmark, five section links, a Book a test button and a menu button on small screens */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="120px">
      <div className="nav__pill">
        <a className="nav__logo" href="#opening" aria-label="Ferrin, back to the top">
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__word">ferrin</span>
        </a>
        {" "}
        <nav className="nav__menu" id="nav-menu" aria-label="Main">
          <ul className="nav__list" data-8b-items="">
            <li>
              <a href="#panels">Panels</a>
            </li>
            <li>
              <a href="#systems">Systems</a>
            </li>
            <li>
              <a href="#report">Report</a>
            </li>
            <li>
              <a href="#clinic">Clinic</a>
            </li>
            <li>
              <a href="#faq">Questions</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="nav__right">
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__tile" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path d="M4 5l5 5-5 5M10 5l5 5-5 5" />
            </svg>
          </span>
          <span className="m-btn__label">Book a test</span>
        </a>
        {" "}
        <button className="m-icon-btn nav__toggle" type="button" popoverTarget="nav">
          <span className="m-icon-btn__bars" aria-hidden="true" />
          <span className="sr-only">Menu</span>
        </button>
      </div>
    </header>
  );
}
