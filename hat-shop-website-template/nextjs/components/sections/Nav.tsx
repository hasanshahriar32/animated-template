/** navigation: white top bar: lowercase wordmark, five section links, Book a fitting button; hides on scroll down; phone menu as a full-screen drawer */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="144px">
      <nav className="nav__bar l-wrap" aria-label="Main">
        <div id="menu" className="nav__drawer" popover="">
          <ul className="nav__links" data-8b-items="">
            <li>
              <a className="m-link" href="#shapes">Shapes</a>
            </li>
            <li>
              <a className="m-link" href="#process">Making</a>
            </li>
            <li>
              <a className="m-link" href="#txapela">Txapela</a>
            </li>
            <li>
              <a className="m-link" href="#restore">Repairs</a>
            </li>
            <li>
              <a className="m-link" href="#atelier">Workshop</a>
            </li>
          </ul>
        </div>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Buruko home">buruko</a>
        {" "}
        <div className="nav__end">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a fitting</span>
          </a>
          {" "}
          <button className="m-icon nav__menu" type="button" data-close-label="Close the menu" popoverTarget="menu">
            <span className="visually-hidden">Open the menu</span>
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M3 7h14M3 13h14" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
