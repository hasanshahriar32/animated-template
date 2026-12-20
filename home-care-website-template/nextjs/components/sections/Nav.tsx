/** navigation: floating ink pill: wordmark, four section links, Call us button; hides on scroll down; full-screen phone menu with six links and office hours */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" className="on-dark" data-8b-bar="hide" data-8b-bar-after="160px">
      <nav className="nav-pill" aria-label="Main">
        <a className="nav-logo" href="#opening" aria-label="Linnet Home Care, back to the top">linnet<i aria-hidden="true">.</i></a>
        {" "}
        <ul className="nav-links">
          <li>
            <a href="#day">Visits</a>
          </li>
          <li>
            <a href="#faces">Carers</a>
          </li>
          <li>
            <a href="#smallprint">Prices</a>
          </li>
          <li>
            <a href="#faq">Questions</a>
          </li>
        </ul>
        {" "}
        <a data-8b-placeholder="phone" className="m-btn-3" href="tel:+441310000000">
          <span className="m-btn__label">Call us</span>
          <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
            <circle cx="2" cy="2" r="1.6" />
            <circle cx="8" cy="2" r="1.6" />
            <circle cx="2" cy="7" r="1.6" />
            <circle cx="8" cy="7" r="1.6" />
            <circle cx="2" cy="12" r="1.6" />
            <circle cx="8" cy="12" r="1.6" />
          </svg>
        </a>
        {" "}
        <button className="m-iconbtn nav-menu-btn" type="button" aria-label="Open the menu" data-label-close="Close the menu" popoverTarget="menu">
          <svg className="m-iconbtn__dots" viewBox="0 0 14 14" aria-hidden="true">
            <circle cx="2" cy="2" r="1.6" />
            <circle cx="7" cy="2" r="1.6" />
            <circle cx="12" cy="2" r="1.6" />
            <circle cx="2" cy="12" r="1.6" />
            <circle cx="7" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
          </svg>
        </button>
      </nav>
      <div id="menu" popover="">
        <button className="m-iconbtn menu-close" type="button" aria-label="Close the menu" popoverTarget="menu" popoverTargetAction="hide">
          <svg className="m-iconbtn__dots" viewBox="0 0 14 14" aria-hidden="true">
            <circle cx="2" cy="2" r="1.6" />
            <circle cx="7" cy="2" r="1.6" />
            <circle cx="12" cy="2" r="1.6" />
            <circle cx="2" cy="12" r="1.6" />
            <circle cx="7" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
          </svg>
        </button>
        {" "}
        <ul>
          <li>
            <a className="menu-link" href="#day" autoFocus>A day of visits</a>
          </li>
          <li>
            <a className="menu-link" href="#faces">Your carers</a>
          </li>
          <li>
            <a className="menu-link" href="#start">The first week</a>
          </li>
          <li>
            <a className="menu-link" href="#smallprint">Prices and terms</a>
          </li>
          <li>
            <a className="menu-link" href="#faq">Questions</a>
          </li>
          <li>
            <a className="menu-link" href="#contact">Contact</a>
          </li>
        </ul>
        <p className="m-text-4">Office open 8am to 6pm, every day</p>
      </div>
    </header>
  );
}
