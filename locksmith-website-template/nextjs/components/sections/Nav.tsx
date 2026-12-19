/** navigation: fixed top bar: logo plate, four section links, full-screen phone menu with a call line (animation: scene:navigation) */
export default function Nav() {
  return (
    <header id="navigation" data-8b-section="navigation" className="is-dark" data-8b-bar="hide" data-8b-bar-after="160px">
      <nav className="nav__bar" aria-label="Main">
        <ul className="nav__group nav__group--l">
          <li>
            <a className="m-link-2 m-text-7" href="#services">Services</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#rules">House rules</a>
          </li>
        </ul>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Bow and Bit Locksmiths, back to the top">
          <span className="nav__word">Bow&amp;Bit</span>
          <span className="nav__sub">Locksmiths</span>
        </a>
        {" "}
        <ul className="nav__group nav__group--r">
          <li>
            <a className="m-link-2 m-text-7" href="#family">Family</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <button className="m-icon-btn nav__menu" type="button" aria-label="Open the menu" popoverTarget="menu">
          <svg className="m-icon-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 8h18M3 16h18" />
          </svg>
        </button>
      </nav>
      <div className="menu is-dark" id="menu" popover="">
        <div className="menu__top">
          <span className="nav__word">Bow&amp;Bit</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close the menu" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <svg className="m-icon-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <ul className="menu__list">
          <li>
            <a className="m-link-2 m-text-7" href="#services">Services</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#rules">House rules</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#family">Family</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#rekey">Rekey or replace</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#faq">Questions</a>
          </li>
          <li>
            <a className="m-link-2 m-text-7" href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <a data-8b-placeholder="phone" className="m-link menu__call" href="tel:+61800000000">Call any hour: 08 0000 0000</a>
      </div>
    </header>
  );
}
