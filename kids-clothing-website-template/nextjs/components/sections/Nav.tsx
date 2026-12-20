/** navigation: sticky bar with a turning three-capsule mark and the name, five section links and a Get in touch button (animation: scene:navigation) */
export default function Nav() {
  return (
    <header id="navigation" className="nav" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="2h">
      <a className="nav__logo" href="#opening" aria-label="Tumbli, back to the top">
        {" "}
        <svg className="nav__mark" viewBox="0 0 40 40" aria-hidden="true">
          <rect x="4" y="15.5" width="22" height="9" rx="4.5" transform="rotate(-38 15 20)" />
          <rect x="14" y="8" width="22" height="9" rx="4.5" transform="rotate(24 25 12.5)" />
          <rect x="13" y="25" width="22" height="9" rx="4.5" transform="rotate(-8 24 29.5)" />
        </svg>
        {" "}
        <span className="nav__name" aria-hidden="true">Tumbli</span>
        {" "}
      </a>
      {" "}
      <button className="m-icon-btn nav__toggle" type="button" aria-label="Open the menu" data-label-close="Close the menu" popoverTarget="navigation">
        <svg className="m-icon-btn__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
      {" "}
      <nav className="nav__links" id="nav-links" aria-label="Main">
        <ul className="nav__list" data-8b-items="">
          <li>
            <a className="m-link" href="#drop">The autumn drop</a>
          </li>
          <li>
            <a className="m-link" href="#sizes">Sizes</a>
          </li>
          <li>
            <a className="m-link" href="#mending">Mending</a>
          </li>
          <li>
            <a className="m-link" href="#bundles">Bundles</a>
          </li>
          <li>
            <a className="m-link" href="#visit">The shop</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label">Get in touch</span>
          <span className="m-btn__chip" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16">
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
            </svg>
          </span>
        </a>
      </nav>
    </header>
  );
}
