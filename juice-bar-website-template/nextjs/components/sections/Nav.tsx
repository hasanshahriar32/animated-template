/** navigation: wordmark with a drop, four links and a round menu button; full-screen orange menu on phones */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="112px">
      <a className="nav__logo" href="#opening" aria-label="brix, back to the top">brix<span className="m-drop" aria-hidden="true" /></a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links">
          <li>
            <a href="#board">The board</a>
          </li>
          <li>
            <a href="#growers">Growers</a>
          </li>
          <li>
            <a href="#case">Weekly case</a>
          </li>
          <li>
            <a href="#visit">Visit</a>
          </li>
        </ul>
      </nav>
      {" "}
      <button className="m-btn-2 nav__menu" type="button" aria-label="Open the menu" popoverTarget="nav-sheet">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 9h14M5 15h14" />
        </svg>
      </button>
      {" "}
      <div className="nav__sheet" id="nav-sheet" role="dialog" aria-modal="true" aria-label="Menu" popover="">
        <button className="m-btn-2 nav__close" type="button" aria-label="Close the menu" popoverTarget="nav-sheet" popoverTargetAction="hide" autoFocus>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {" "}
        <a href="#board">The board</a>
        {" "}
        <a href="#growers">Growers</a>
        {" "}
        <a href="#case">Weekly case</a>
        {" "}
        <a href="#visit">Visit</a>
      </div>
      {" "}
      <span className="mark nav-mark-2" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "1271px" }} aria-hidden="true" hidden />
      <span className="mark nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "40px" }} aria-hidden="true" hidden />
    </header>
  );
}
