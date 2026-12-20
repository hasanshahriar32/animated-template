/** navigation: fixed bar: wordmark, four section links, a clock with the city and open status, Get a quote button; hides on scroll down; phone menu overlay */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="200px">
      <div className="nav__bar">
        <a className="nav__logo" href="#opening">
          <span className="nav__mark" aria-hidden="true" />
          <span>Here/There™</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#moves">Moves</a>
          {" "}
          <a className="m-link" href="#process">How it works</a>
          {" "}
          <a className="m-link" href="#storage">Storage</a>
          {" "}
          <a className="m-link" href="#areas">Areas</a>
        </nav>
        <p className="nav__clock m-text-4">
          <time data-clock="" dateTime="08:00">08:00</time>
          <span className="nav__city">Edinburgh ·</span>
          <span data-status="" data-open="Vans out" data-closed="Office closed">Vans out</span>
        </p>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label">Get a quote</span>
        </a>
        {" "}
        <button className="m-btn nav__menu-btn" type="button" popoverTarget="menu">
          <span className="m-btn__label">Menu</span>
        </button>
      </div>
      <div className="nav__overlay" id="menu" popover="">
        <button className="m-icon-btn nav__close" type="button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Close the menu" autoFocus>
          <svg className="m-icon-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" />
          </svg>
        </button>
        {" "}
        <nav className="nav__overlay-links m-text-3" aria-label="Menu">
          <a href="#moves">Moves</a>
          {" "}
          <a href="#process">How it works</a>
          {" "}
          <a href="#storage">Storage</a>
          {" "}
          <a href="#areas">Areas</a>
          {" "}
          <a href="#contact">Get a quote</a>
        </nav>
        <p className="m-text-5">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
        </p>
      </div>
    </header>
  );
}
