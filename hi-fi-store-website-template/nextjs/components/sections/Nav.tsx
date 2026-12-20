/** navigation: top bar: search icon, five section links, wordmark, Contact pill, phone icon and a Book a listen button; hides on scroll down; phone menu sheet */
export default function Nav() {
  return (
    <header id="navigation" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="96px">
      <nav className="nav-bar" aria-label="Main">
        <div className="nav-left">
          <a className="m-icon nav-search" href="#shelf" aria-label="Browse the shelf">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20" />
            </svg>
          </a>
          {" "}
          <button className="m-icon nav-menu" type="button" aria-label="Open menu" popoverTarget="nav-sheet">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 9h14M5 15h14" />
            </svg>
          </button>
          {" "}
          <ul className="nav-links" data-8b-items="">
            <li>
              <a href="#shelf">Shelf</a>
            </li>
            <li>
              <a href="#setup">Setup</a>
            </li>
            <li>
              <a href="#room">Listening room</a>
            </li>
            <li>
              <a href="#bench">Bench</a>
            </li>
            <li>
              <a href="#evenings">Evenings</a>
            </li>
          </ul>
        </div>
        {" "}
        <a className="nav-logo" href="#opening" aria-label="Spindle, back to the top">
          <svg className="nav-mark" viewBox="0 0 34 34" aria-hidden="true">
            <rect width="34" height="34" rx="10" />
            <path d="M8 26V17a9 9 0 0 1 9-9h9v5h-9a4 4 0 0 0-4 4v9Z" />
          </svg>
          <span>Spindle.</span>
        </a>
        {" "}
        <div className="nav-right">
          <a className="nav-pill" href="#contact">Contact</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-icon-3" href="tel:+441130000000" aria-label="Call the shop">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 4h3l1.5 4-2 1.3a10 10 0 0 0 5.6 5.6l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 6.2 2 2 0 0 1 6.6 4Z" />
            </svg>
          </a>
          {" "}
          <a className="m-btn nav-book" href="#room">
            <span className="m-btn__label">Book a listen</span>
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </div>
      </nav>
      <div className="nav-sheet" id="nav-sheet" popover="">
        <button className="m-icon nav-close" type="button" aria-label="Close menu" popoverTarget="nav-sheet" popoverTargetAction="hide" autoFocus>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {" "}
        <a href="#shelf">Shelf</a>
        {" "}
        <a href="#setup">Setup</a>
        {" "}
        <a href="#room">Listening room</a>
        {" "}
        <a href="#bench">Bench</a>
        {" "}
        <a href="#evenings">Evenings</a>
        {" "}
        <a href="#contact">Contact</a>
      </div>
      {" "}
      <span className="mark navigation-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "40px" }} aria-hidden="true" hidden />
    </header>
  );
}
