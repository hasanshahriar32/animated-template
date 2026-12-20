/** navigation: round-dot logo with the farm name, a ticket with today's status and three tabs, and a menu stub that opens a full-screen list of nine links (animation: scene:nav) */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation">
      <div className="nav__bar" data-8b-bar="hide" data-8b-bar-after="72px">
        <div className="nav__in">
          <a className="nav__logo" href="#opening">
            <span className="nav__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="nav__name">Pippin Row</span>
            <span className="sr">, back to the top</span>
          </a>
          {" "}
          <div className="nav__tickets">
            <div className="nav__ticket m-ticket">
              <p className="nav__status m-text-2">Gate open today, 9am to 6pm</p>
              <nav className="nav__tabs" aria-label="Main">
                <a className="nav__tab" href="#ripe">Ripe</a>
                {" "}
                <a className="nav__tab" href="#pass">Prices</a>
                {" "}
                <a className="nav__tab" href="#visit">Book</a>
              </nav>
            </div>
            <div className="nav__stub m-ticket">
              <button className="m-icon" type="button" data-menu-open="" popoverTarget="menu">
                <span className="m-icon__bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="sr">Open the menu</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="nav__menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" popover="">
        <div className="menu__top">
          <p className="m-text-2">Pippin Row Farm</p>
          {" "}
          <button className="m-icon menu__close" type="button" data-menu-close="" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <span className="m-icon__bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="sr">Close the menu</span>
          </button>
        </div>
        <ul className="menu__list">
          <li>
            <a href="#ripe">What's ripe</a>
          </li>
          <li>
            <a href="#picking">How picking works</a>
          </li>
          <li>
            <a href="#grown">Picked red</a>
          </li>
          <li>
            <a href="#snapshots">Seen in the rows</a>
          </li>
          <li>
            <a href="#kitchen">The farm kitchen</a>
          </li>
          <li>
            <a href="#pass">Prices</a>
          </li>
          <li>
            <a href="#evenings">Evenings</a>
          </li>
          <li>
            <a href="#faq">Questions</a>
          </li>
          <li>
            <a href="#visit">Find the gate</a>
          </li>
        </ul>
        <p className="menu__foot m-text-4">see you in the rows</p>
      </div>
    </header>
  );
}
