/** navigation: fixed top bar: a one-line delivery notice, wordmark with a two-bar mark, six section links and a Menu button on phones; hides on scroll down */
export default function Nav() {
  return (
    <header id="navigation" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="160px">
      <p className="nav__bar m-text-6">Boxes over £40 travel free across the UK</p>
      <div className="nav__row">
        <a className="nav__logo" href="#opening">
          <span className="nav__mark" aria-hidden="true" />
          <span>Merle</span>
        </a>
        {" "}
        <nav className="nav__links" id="site-links" aria-label="Main">
          <a className="m-link-2" href="#origins" autoFocus>Origins</a>
          {" "}
          <a className="m-link-2" href="#seasons">Seasons</a>
          {" "}
          <a className="m-link-2" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link-2" href="#counter">Counter</a>
          {" "}
          <a className="m-link-2" href="#classes">Classes</a>
          {" "}
          <a className="m-link-2" href="#visit">Visit</a>
        </nav>
        {" "}
        <button className="m-icon nav__toggle" type="button" data-close-label="Close" popoverTarget="navigation">
          <span className="m-icon__mark" aria-hidden="true" />
          <span className="m-icon__label">Menu</span>
        </button>
      </div>
      {" "}
      <span className="mark navigation-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "40px" }} aria-hidden="true" hidden />
    </header>
  );
}
