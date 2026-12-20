/** navigation: soot top bar: wordmark with an arrow mark, five section links, Book a sweep button; hides on scroll down; on phones a call icon and a menu overlay */
export default function Nav() {
  return (
    <header id="navigation" className="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="160px">
      <div className="nav__bar">
        <a className="nav__brand" href="#opening" aria-label="Updraft Chimney Co., back to the top">
          {" "}
          <span className="nav__mark" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
            </svg>
          </span>
          {" "}
          <span className="nav__word">Updraft</span>
          {" "}
        </a>
        {" "}
        <div className="nav__panel" id="menu" popover="">
          <nav aria-label="Main">
            <ul className="nav__links">
              <li>
                <a className="nav__link m-link-2" href="#services">Services</a>
              </li>
              <li>
                <a className="nav__link m-link-2" href="#visit">The visit</a>
              </li>
              <li>
                <a className="nav__link m-link-2" href="#report">Prices</a>
              </li>
              <li>
                <a className="nav__link m-link-2" href="#reviews">Reviews</a>
              </li>
              <li>
                <a className="nav__link m-link-2" href="#faq">Questions</a>
              </li>
            </ul>
          </nav>
          {" "}
          <a className="m-btn nav__cta" href="#contact">
            <span className="m-btn__label">Book a sweep</span>
          </a>
          {" "}
          <p className="nav__extra m-text-5">Call or text (845) 000-0000, Monday to Saturday</p>
          {" "}
          <button className="m-icon-btn nav__close" type="button" aria-label="Close menu" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        <div className="nav__tools">
          <a data-8b-placeholder="phone" className="m-icon-btn" href="tel:+18450000000" aria-label="Call Updraft">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M6.5 2.5h-2a2 2 0 0 0-2 2.2c.9 7 5.8 11.9 12.8 12.8a2 2 0 0 0 2.2-2v-2l-3.5-1.5-1.8 1.8a10 10 0 0 1-5-5l1.8-1.8z" />
            </svg>
          </a>
          {" "}
          <button className="m-icon-btn nav__open" type="button" aria-label="Open menu" popoverTarget="menu">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M3 7h14M3 13h14" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
