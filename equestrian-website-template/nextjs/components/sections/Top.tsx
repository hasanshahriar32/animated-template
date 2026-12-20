/** navigation: top bar: wordmark, six section links, a menu button; on wide screens the bar hides while scrolling down and returns on scroll up */
export default function Top() {
  return (
    <header id="top" data-8b-section="navigation" data-hidden="false" popover="" data-8b-bar="hide" data-8b-bar-after="80px">
      <div className="nav__bar">
        <a className="nav__brand" href="#opening">
          {" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2" />
          </svg>
          {" "}
          <span>Marram</span>
          {" "}
        </a>
        {" "}
        <nav className="nav__panel" id="nav-panel" aria-label="Main" data-open="false">
          <ul className="nav__links">
            <li>
              <a className="m-link-2" href="#grounds" autoFocus>
                <span className="m-link-2__label">Grounds</span>
              </a>
            </li>
            <li>
              <a className="m-link-2" href="#method">
                <span className="m-link-2__label">Method</span>
              </a>
            </li>
            <li>
              <a className="m-link-2" href="#herd">
                <span className="m-link-2__label">Herd</span>
              </a>
            </li>
            <li>
              <a className="m-link-2" href="#rides">
                <span className="m-link-2__label">Rides</span>
              </a>
            </li>
            <li>
              <a className="m-link-2" href="#livery">
                <span className="m-link-2__label">Livery</span>
              </a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">
                <span className="m-link-2__label">Visit</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="nav__dock">
        <a className="nav__mark" href="#opening" aria-label="Back to the top">
          {" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2" />
          </svg>
          {" "}
        </a>
        {" "}
        <button className="m-icon-btn nav__toggle" type="button" popoverTarget="top">
          <span className="sr-only">Menu</span>
          <span className="m-icon-btn__lines" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>
    </header>
  );
}
