/** navigation: floating bar: wordmark pill, five section links, Spec my rig button; hides on scroll down; phone menu overlay */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="112px">
      <div className="nv-bar">
        <a className="nv-logo" href="#opening" aria-label="Caldera Rigs, back to the top">Caldera<sup>®</sup></a>
        {" "}
        <nav className="nv-pill" aria-label="Main">
          <ul className="nv-links" data-8b-items="">
            <li>
              <a href="#builds">Builds</a>
            </li>
            <li>
              <a href="#bench">The bench</a>
            </li>
            <li>
              <a href="#process">Process</a>
            </li>
            <li>
              <a href="#tiers">Tiers</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
          {" "}
          <button className="m-icon-btn nv-menu" type="button" popoverTarget="nv-overlay">
            <span className="m-icon-btn__glyph" aria-hidden="true" />
            <span className="m-icon-btn__label">Menu</span>
          </button>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Spec my rig</span>
            <span className="m-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </span>
          </a>
        </nav>
      </div>
      <div className="nv-overlay" id="nv-overlay" role="dialog" aria-modal="true" aria-label="Menu" popover="">
        <div className="nv-overlay__top">
          <span className="m-text-4">Caldera Rigs · Austin, TX</span>
          {" "}
          <button className="m-icon-btn nv-close" type="button" popoverTarget="nv-overlay" popoverTargetAction="hide" autoFocus>
            <span className="m-icon-btn__glyph" aria-hidden="true" />
            <span className="m-icon-btn__label">Close</span>
          </button>
        </div>
        <ul className="nv-overlay__links" data-8b-items="">
          <li>
            <a href="#builds">Builds</a>
          </li>
          <li>
            <a href="#bench">The bench</a>
          </li>
          <li>
            <a href="#process">Process</a>
          </li>
          <li>
            <a href="#promise">Promise</a>
          </li>
          <li>
            <a href="#tiers">Tiers</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a spec call</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
