/** navigation: fixed bar: wordmark with an ear mark, five section links, phone number and Book a test button; hides on scroll down; popover menu on phones */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="160px">
      <a className="nav__brand" href="#opening" aria-label="Earshot, back to the top">
        {" "}
        <svg className="nav__mark" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="14" cy="14" r="3.2" />
          <path d="M8.3 19.7a8 8 0 0 1 0-11.4M19.7 8.3a8 8 0 0 1 0 11.4" />
          <path d="M4.1 23.9a14 14 0 0 1 0-19.8M23.9 4.1a14 14 0 0 1 0 19.8" />
        </svg>
        {" "}
        <span>Earshot</span>
        {" "}
      </a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <a className="m-link" href="#test">Hearing tests</a>
        {" "}
        <a className="m-link" href="#aids">Hearing aids</a>
        {" "}
        <a className="m-link" href="#compare">Why independent</a>
        {" "}
        <a className="m-link" href="#team">Audiologists</a>
        {" "}
        <a className="m-link" href="#faq">Questions</a>
      </nav>
      <div className="nav__end">
        <a data-8b-placeholder="phone" className="nav__tel m-link" href="tel:+441310000000">0131 000 0000</a>
        {" "}
        <a className="m-btn-2 nav__book" href="#contact">
          <span className="m-btn__label">Book a test</span>
          <span className="m-btn__dot" aria-hidden="true" />
        </a>
        {" "}
        <button className="m-icon nav__menu" type="button" aria-label="Open the menu" popoverTarget="menu">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 7h14M3 13h14" />
          </svg>
        </button>
      </div>
      <div id="menu" className="menu" popover="">
        <div className="menu__top">
          <span>Earshot</span>
          <button className="m-icon menu__close" type="button" aria-label="Close the menu" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          <a className="m-link" href="#test">Hearing tests</a>
          {" "}
          <a className="m-link" href="#aids">Hearing aids</a>
          {" "}
          <a className="m-link" href="#compare">Why independent</a>
          {" "}
          <a className="m-link" href="#team">Audiologists</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
          {" "}
          <a className="m-link" href="#contact">Visit us</a>
        </nav>
        <div className="menu__foot">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free test</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
