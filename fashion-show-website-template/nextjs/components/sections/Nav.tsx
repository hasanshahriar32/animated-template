/** navigation: logo with a turning orb, five anchor links, a Get a pass button and a Menu button on phones (animation: scene:nav) */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="128px">
      <div className="nav__bar">
        <a className="nav__logo" href="#opening">
          <span className="nav__orb" aria-hidden="true" />
          <span className="nav__name">Kade Week</span>
        </a>
        {" "}
        <nav className="nav__links" id="nav-menu" aria-label="Main" popover="">
          <ul className="nav__list" data-8b-items="">
            <li>
              <a className="m-link-2" href="#runway">Shows</a>
            </li>
            <li>
              <a className="m-link-2" href="#venues">Venues</a>
            </li>
            <li>
              <a className="m-link-2" href="#passes">Passes</a>
            </li>
            <li>
              <a className="m-link-2" href="#week">Programme</a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">Contact</a>
            </li>
          </ul>
          {" "}
          <button className="m-btn-3 nav__close" type="button" popoverTarget="nav-menu" popoverTargetAction="hide" autoFocus>
            <span className="m-btn__label">Close</span>
          </button>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#passes">
          <span className="m-btn__label">Get a pass</span>
        </a>
        {" "}
        <button className="m-btn-3 nav__menu" type="button" popoverTarget="nav-menu">
          <span className="m-btn__label">Menu</span>
        </button>
      </div>
    </header>
  );
}
