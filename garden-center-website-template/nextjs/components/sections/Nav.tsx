/** navigation: announcement bar, logo mark with the Larchmoor word, six links, a Plan a visit button and a full-screen menu on small screens */
export default function Nav() {
  return (
    <header id="site-nav" className="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="#site-nav .nav__frame">
      <span className="nav__scrolled" data-8b-motion="scrolled" data-8b-enter="0% toggle" aria-hidden="true" />
      {" "}
      <div className="nav__frame" data-8b-box="head@html">
        <div className="nav__bar" data-8b-box="bar@html">
          <p>Spring Plant Fair · Saturday 17 April · free entry <a className="m-link" href="#seasons">See what's on</a></p>
        </div>
        <nav className="nav__main" aria-label="Main" data-8b-box="nav@html">
          <a className="nav__logo" href="#opening" aria-label="Larchmoor Garden Centre, back to the top">
            {" "}
            <span className="nav__mark">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21v-9" />
                <path d="M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z" />
                <path d="M12 14.5c0-3-2.4-5-5.6-5 0 3 2.4 5 5.6 5Z" />
              </svg>
            </span>
            {" "}
            <span className="nav__word">Larchmoor</span>
            {" "}
          </a>
          {" "}
          <ul className="nav__links">
            <li>
              <a className="m-link" href="#departments">Departments</a>
            </li>
            <li>
              <a className="m-link" href="#grown">Grown here</a>
            </li>
            <li>
              <a className="m-link" href="#seasons">Seasons</a>
            </li>
            <li>
              <a className="m-link" href="#workshops">Workshops</a>
            </li>
            <li>
              <a className="m-link" href="#delivery">Delivery</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Visit</a>
            </li>
          </ul>
          {" "}
          <a className="m-btn-3 nav__cta" href="#visit">
            <span className="m-btn-3__label">Plan a visit</span>
            <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
          {" "}
          <button className="m-icon-btn nav__toggle" type="button" aria-label="Open the menu" popoverTarget="site-menu">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </nav>
      </div>
      <div id="site-menu" className="menu" popover="">
        <div className="menu__top">
          <span className="nav__word">Larchmoor</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close the menu" popoverTarget="site-menu" popoverTargetAction="hide" autoFocus>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <ul className="menu__links">
          <li>
            <a className="m-link" href="#departments">Departments</a>
          </li>
          <li>
            <a className="m-link" href="#grown">Grown here</a>
          </li>
          <li>
            <a className="m-link" href="#seasons">Seasons</a>
          </li>
          <li>
            <a className="m-link" href="#workshops">Workshops</a>
          </li>
          <li>
            <a className="m-link" href="#delivery">Delivery</a>
          </li>
          <li>
            <a className="m-link" href="#visit">Visit</a>
          </li>
        </ul>
        <p className="m-text menu__note">Old Mill Lane, Larchmoor · open daily from 9</p>
      </div>
    </header>
  );
}
