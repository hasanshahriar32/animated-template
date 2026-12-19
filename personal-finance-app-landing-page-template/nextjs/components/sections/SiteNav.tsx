/** navigation: fixed top bar in three tabs: logo, five section links, Get the app link; hides on scroll down; phone menu overlay */
export default function SiteNav() {
  return (
    <header id="site-nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="96px">
      <a className="nav-tab nav-tab--logo" href="#opening" aria-label="Allot, back to the top">
        {" "}
        <svg viewBox="0 0 26 26" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M3 21 L12 4" />
            <path d="M8 22 L17 5" />
            <path d="M13 23 L21 8" />
            <path className="nav-mark__accent" d="M18 23 L23 14" />
          </g>
        </svg>
        {" "}
        <span>allot</span>
        {" "}
      </a>
      {" "}
      <nav className="nav-tab nav-tab--links" aria-label="Main">
        <ul className="nav-list" data-8b-items="">
          <li>
            <a className="m-link-2" href="#lanes">Lanes</a>
          </li>
          <li>
            <a className="m-link-2" href="#rules">Rules</a>
          </li>
          <li>
            <a className="m-link-2" href="#sweep">Sweep</a>
          </li>
          <li>
            <a className="m-link-2" href="#goals">Goals</a>
          </li>
          <li>
            <a className="m-link-2" href="#faq">Questions</a>
          </li>
        </ul>
      </nav>
      <div className="nav-tab nav-tab--action">
        <a className="m-link-2" href="#contact">Get the app <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></a>
        {" "}
        <button className="m-icon-btn nav-menu-btn" type="button" aria-label="Open menu" popoverTarget="nav-overlay">
          <span className="m-icon-btn__icon">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h9" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
        </button>
      </div>
      <div className="nav-overlay" id="nav-overlay" popover="">
        <button className="m-icon-btn nav-overlay__close" type="button" aria-label="Close menu" popoverTarget="nav-overlay" popoverTargetAction="hide" autoFocus>
          <span className="m-icon-btn__icon">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
        </button>
        {" "}
        <ul className="nav-overlay__list">
          <li>
            <a href="#lanes">Lanes</a>
          </li>
          <li>
            <a href="#rules">Rules</a>
          </li>
          <li>
            <a href="#sweep">Sweep</a>
          </li>
          <li>
            <a href="#goals">Goals</a>
          </li>
          <li>
            <a href="#faq">Questions</a>
          </li>
          <li>
            <a href="#contact">Get the app</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
