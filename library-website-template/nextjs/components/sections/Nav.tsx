/** navigation: wordmark and a status line on the left, three links and a Menu button; a full-screen menu with nine links (animation: scene:nav) */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" popover="">
      <div className="nav__bar" data-8b-bar="hide" data-8b-bar-after="480px">
        <a className="nav__logo" href="#opening" aria-label="Alder City Library, to the top">Alder<span className="nav__dot" aria-hidden="true" /></a>
        {" "}
        <p className="nav__status">
          <span className="nav__dot" aria-hidden="true" />
          <span>Central is open today, 9:00–21:00</span>
        </p>
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#week">What’s on</a>
          {" "}
          <a className="m-link" href="#things">Borrow</a>
          {" "}
          <a className="m-link" href="#visit">Visit</a>
        </nav>
        {" "}
        <button className="nav__toggle m-link" type="button" popoverTarget="nav">Menu</button>
        {" "}
        <span className="mark nav-mark-1" data-8b-motion="point" data-8b-enter="0% toggle" style={{ top: "40px" }} aria-hidden="true" hidden />
      </div>
      <div className="nav__menu" id="site-menu">
        <div className="nav__menu-head">
          <span className="nav__logo" aria-hidden="true">Alder</span>
          {" "}
          <button className="nav__close m-link" type="button" popoverTarget="nav" popoverTargetAction="hide" autoFocus>Close</button>
        </div>
        <nav className="nav__menu-list" aria-label="All sections">
          <a className="m-link" href="#spaces">Rooms</a>
          {" "}
          <a className="m-link" href="#things">Library of Things</a>
          {" "}
          <a className="m-link" href="#week">This week</a>
          {" "}
          <a className="m-link" href="#join">Get a card</a>
          {" "}
          <a className="m-link" href="#ask">Ask a librarian</a>
          {" "}
          <a className="m-link" href="#branches">Branches</a>
          {" "}
          <a className="m-link" href="#picks">Staff picks</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
          {" "}
          <a className="m-link" href="#visit">Find us</a>
        </nav>
        <p className="nav__menu-note m-text">Every branch lends, returns and answers questions for all the others.</p>
      </div>
    </header>
  );
}
