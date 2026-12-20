/** navigation: black bar with a logo mark and word, six section links, a Start free button and, on phones, a full-screen menu */
export default function Nav() {
  return (
    <header className="nav" id="nav" data-8b-section="navigation">
      <div className="nav__bar">
        <button className="m-icon-btn nav__burger" type="button" aria-label="Open menu" popoverTarget="menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 7h18M3 12h18M3 17h18" />
          </svg>
        </button>
        {" "}
        <a className="nav__logo" href="#opening">
          <svg className="nav__mark" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
            <path d="M16 4a12 12 0 1 1-11.3 8" />
            <circle cx="16" cy="16" r="3.5" fill="currentColor" stroke="none" />
          </svg>
          <span className="nav__word">Quietpage</span>
        </a>
        {" "}
        <div className="nav__panel" id="menu" popover="">
          <button className="m-icon-btn nav__close" type="button" aria-label="Close menu" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          {" "}
          <nav aria-label="Main">
            <ul className="nav__list" data-8b-items="">
              <li>
                <a href="#monitors">Monitors</a>
              </li>
              <li>
                <a href="#regions">Regions</a>
              </li>
              <li>
                <a href="#oncall">On-call</a>
              </li>
              <li>
                <a href="#status">Status pages</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>
        </div>
        {" "}
        <a className="m-btn-3 nav__cta" href="#pricing">Start free</a>
      </div>
    </header>
  );
}
