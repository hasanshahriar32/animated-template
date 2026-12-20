/** navigation: fixed paper bar: edition line, centred wordmark, four section links, Register to bid button; hides on scroll down; phone menu overlay on ink */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation">
      <div className="nav__bar" data-8b-bar="hide" data-8b-bar-after="3h">
        <div className="nav__inner page-wrap">
          <p className="nav__date m-text-4">Norwich, Thursday edition</p>
          {" "}
          <a className="nav__logo m-text-3" href="#opening" aria-label="Pellbridge Rooms, back to the front page">Pellbridge Rooms</a>
          {" "}
          <div className="nav__right">
            <nav aria-label="Main">
              <ul className="nav__links">
                <li>
                  <a className="m-link m-text-3" href="#sales">Sales</a>
                </li>
                <li>
                  <a className="m-link m-text-3" href="#lots">Lots</a>
                </li>
                <li>
                  <a className="m-link m-text-3" href="#valuation">Valuations</a>
                </li>
                <li>
                  <a className="m-link m-text-3" href="#contact">Visit</a>
                </li>
              </ul>
            </nav>
            {" "}
            <a className="m-btn-2 nav__cta" href="#hammer">
              <span className="m-btn-2__label">Register to bid</span>
            </a>
            {" "}
            <button className="m-icon nav__menu-button" type="button" aria-label="Open the menu" popoverTarget="menu">
              <span className="m-icon__bar" />
              <span className="m-icon__bar" />
            </button>
          </div>
        </div>
      </div>
      <div className="menu" id="menu" popover="">
        <div className="menu__top">
          <span className="m-text-3">Pellbridge Rooms</span>
          {" "}
          <button className="menu__close m-link-2 m-text-3" type="button" popoverTarget="menu" popoverTargetAction="hide">Close</button>
        </div>
        <ul className="menu__list">
          <li>
            <a className="m-link-2 m-text-2" href="#sales" autoFocus>Sales</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#lots">Lots</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#valuation">Valuations</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#hammer">How to bid</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#contact">Visit</a>
          </li>
        </ul>
        <p className="m-text-4">The Corn Hall, Norwich · Sales every Thursday from ten</p>
      </div>
    </header>
  );
}
