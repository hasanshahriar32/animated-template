/** navigation: fixed top bar: wordmark with a four-corner mark, five section links, Call 24/7 button; menu button and full-screen overlay on phones and tablets */
export default function Nav() {
  return (
    <header id="top" className="nv" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="160px" popover="">
      <a className="nv__brand" href="#opening">
        <svg className="nv__mark" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M6 6 25 25M25 11v14H11M58 6 39 25M39 11v14h14M6 58l19-19M25 53V39H11M58 58 39 39M39 53V39h14" />
        </svg>
        <span>Winch</span>
      </a>
      {" "}
      <nav className="nv__nav" id="menu" aria-label="Main">
        <ul className="nv__links" data-8b-items="">
          <li>
            <a className="m-link-2" href="#callout">How it works</a>
          </li>
          <li>
            <a className="m-link-2" href="#services">What we fix</a>
          </li>
          <li>
            <a className="m-link-2" href="#coverage">Coverage</a>
          </li>
          <li>
            <a className="m-link-2" href="#plans">Plans</a>
          </li>
          <li>
            <a className="m-link-2" href="#fleets">Business</a>
          </li>
        </ul>
      </nav>
      {" "}
      <a data-8b-placeholder="phone" className="m-btn-2 nv__call" href="tel:+441130000000">
        <span className="m-btn__label">Call 24/7</span>
      </a>
      {" "}
      <button className="m-icon-btn nv__menu" type="button" popoverTarget="top" aria-controls="menu">
        <span className="sr-only">Menu</span>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2 5h16M2 10h16M2 15h16" />
        </svg>
      </button>
      {" "}
      <span className="mark top-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "11px" }} aria-hidden="true" hidden />
    </header>
  );
}
