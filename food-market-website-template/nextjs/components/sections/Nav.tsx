/** navigation: fixed top bar: moon logo and wordmark, four section links, Menu button that opens a full-screen list of eight links */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="152px">
      <nav className="nav__bar" aria-label="Main">
        <div className="nav__box">
          <a className="nav__logo" href="#opening" aria-label="Moonbite, back to the top">
            <svg aria-hidden="true" viewBox="0 0 40 40">
              <path fill="currentColor" d="M20 2a18 18 0 1 0 17.3 23A10 10 0 0 1 25.4 13 10 10 0 0 1 28 4 18 18 0 0 0 20 2Z" />
            </svg>
            <span>Moonbite</span>
          </a>
          {" "}
          <ul className="nav__links">
            <li>
              <a className="m-link" href="#lineup">Stalls</a>
            </li>
            <li>
              <a className="m-link" href="#zones">Zones</a>
            </li>
            <li>
              <a className="m-link" href="#passes">Passes</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Visit</a>
            </li>
          </ul>
        </div>
        {" "}
        <button className="nav__menu" type="button" popoverTarget="menu">
          <span>Menu</span>
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="M2 7h16M2 13h16" />
          </svg>
        </button>
      </nav>
      <div id="menu" role="dialog" aria-modal="true" aria-label="Site menu" popover="">
        <div className="menu__top">
          <p className="menu__brand">Moonbite</p>
          {" "}
          <button className="m-iconbtn menu__close" type="button" aria-label="Close the menu" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <ul className="menu__list">
          <li>
            <a className="m-link" href="#lineup">This weekend's stalls</a>
          </li>
          <li>
            <a className="m-link" href="#table">The long table</a>
          </li>
          <li>
            <a className="m-link" href="#zones">Four corners of the lot</a>
          </li>
          <li>
            <a className="m-link" href="#passes">Tickets and tokens</a>
          </li>
          <li>
            <a className="m-link" href="#graduates">Started on Lot 9</a>
          </li>
          <li>
            <a className="m-link" href="#code">House rules</a>
          </li>
          <li>
            <a className="m-link" href="#faq">Questions</a>
          </li>
          <li>
            <a className="m-link" href="#visit">Find us</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
