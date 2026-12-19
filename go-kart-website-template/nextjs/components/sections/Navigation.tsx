/** navigation: fixed dark bar: stadium logo mark and wordmark, six section links, Book button; hides on scroll down; popover menu on phones */
export default function Navigation() {
  return (
    <header id="navigation" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="168px">
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="CHICANE, back to the top">
          <span className="nav__mark" aria-hidden="true" />
          <span>Chicane</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#corners">Corners</a>
          {" "}
          <a className="m-link" href="#fleet">Karts</a>
          {" "}
          <a className="m-link" href="#racenight">Race night</a>
          {" "}
          <a className="m-link" href="#events">Events</a>
          {" "}
          <a className="m-link" href="#prices">Prices</a>
          {" "}
          <a className="m-link" href="#contact">Find us</a>
        </nav>
        <div className="nav__actions">
          <a className="m-btn nav__book" href="#contact">
            <span className="m-btn__label">Book</span>
          </a>
          {" "}
          <button className="m-icon-btn nav__toggle" type="button" aria-label="Open menu" popoverTarget="nav-menu">
            <span className="m-icon-btn__bars" />
          </button>
        </div>
      </div>
      <div className="nav__menu" id="nav-menu" popover="">
        <button className="m-icon-btn nav__menu-close" type="button" aria-label="Close menu" aria-expanded="true" popoverTarget="nav-menu" popoverTargetAction="hide" autoFocus>
          <span className="m-icon-btn__bars" />
        </button>
        {" "}
        <nav className="nav__menu-links" aria-label="Menu">
          <a className="m-link" href="#corners">Corners</a>
          {" "}
          <a className="m-link" href="#fleet">Karts</a>
          {" "}
          <a className="m-link" href="#racenight">Race night</a>
          {" "}
          <a className="m-link" href="#events">Events</a>
          {" "}
          <a className="m-link" href="#academy">Academy</a>
          {" "}
          <a className="m-link" href="#leaderboard">Leaderboard</a>
          {" "}
          <a className="m-link" href="#prices">Prices</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
          {" "}
          <a className="m-link" href="#contact">Find us</a>
        </nav>
      </div>
    </header>
  );
}
