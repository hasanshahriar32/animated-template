/** navigation: fixed bar: wordmark with a three-line mark, Book a car button and a Menu button; full-screen menu with seven links, opening hours and address (animation: scene:navigation) */
export default function Nav() {
  return (
    <header id="navigation" data-8b-section="navigation" popover="">
      <div className="nav__bar" data-8b-bar="hide" data-8b-bar-after="136px">
        <div className="nav__row">
          <a className="nav__brand" href="#opening" aria-label="Velmont, back to the top">
            {" "}
            <svg className="nav__mark" viewBox="0 0 26 20" aria-hidden="true">
              <rect x="0" y="2" width="18" height="3" rx="1.5" />
              <rect x="8" y="8.5" width="18" height="3" rx="1.5" />
              <rect x="3" y="15" width="12" height="3" rx="1.5" />
            </svg>
            {" "}
            <span>Velmont</span>
            {" "}
          </a>
          {" "}
          <div className="nav__actions">
            <a className="m-btn nav__book" href="#booking">
              <span className="m-btn__label">Book a car</span>
            </a>
            {" "}
            <button className="m-btn-2 nav__open" type="button" popoverTarget="navigation">
              <span className="m-btn-2__label">Menu</span>
              <span className="nav__burger" aria-hidden="true" />
            </button>
          </div>
        </div>
        {" "}
        <span className="mark navigation-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "40px" }} aria-hidden="true" hidden />
      </div>
      <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="menu__head">
          <p className="m-text-8">Velmont · Geneva</p>
          {" "}
          <button className="m-btn-2 menu__close" type="button" popoverTarget="navigation" popoverTargetAction="hide" autoFocus>
            <span className="m-btn-2__label">Close</span>
          </button>
        </div>
        <nav aria-label="Sections">
          <ul className="menu__list" data-8b-items="">
            <li>
              <a className="menu__link" href="#fleet">The fleet</a>
            </li>
            <li>
              <a className="menu__link" href="#handover">Handover</a>
            </li>
            <li>
              <a className="menu__link" href="#drives">Drives</a>
            </li>
            <li>
              <a className="menu__link" href="#seasons">Seasons</a>
            </li>
            <li>
              <a className="menu__link" href="#rates">Rates</a>
            </li>
            <li>
              <a className="menu__link" href="#desk">The desk</a>
            </li>
            <li>
              <a className="menu__link" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="menu__foot">
          <p className="m-text-7">Open every day, 06:00 to midnight</p>
          <p className="m-text-7">Example Street 1, Geneva</p>
        </div>
      </div>
    </header>
  );
}
