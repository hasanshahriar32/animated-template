/** navigation: club name left, six anchor links and a Book a trial hit button; on phones a menu button opens a full-screen overlay */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="216px">
      <a className="nv-logo" href="#opening" aria-label="Kiln Lane Tennis Club, back to the top">Kiln Lane</a>
      {" "}
      <nav className="nv-links" aria-label="Main">
        <a className="m-link" href="#play">Play</a>
        {" "}
        <a className="m-link" href="#courts">Courts</a>
        {" "}
        <a className="m-link" href="#season">Season</a>
        {" "}
        <a className="m-link" href="#coaches">Coaches</a>
        {" "}
        <a className="m-link" href="#membership">Membership</a>
        {" "}
        <a className="m-link" href="#clubhouse">Clubhouse</a>
        {" "}
        <a className="m-btn nv-cta" href="#contact">
          <span className="m-btn__label">Book a trial hit</span>
        </a>
      </nav>
      {" "}
      <button className="m-icon-btn nv-menu-btn" type="button" aria-label="Open the menu" popoverTarget="menu">
        <span className="m-icon-btn__bar" />
        <span className="m-icon-btn__bar" />
      </button>
      {" "}
      <div className="nv-overlay" id="menu" popover="">
        <div className="nv-overlay-top">
          <span className="nv-logo">Kiln Lane</span>
          {" "}
          <button className="m-icon-btn nv-close" type="button" aria-label="Close the menu" data-close="" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <span className="m-icon-btn__bar" />
            <span className="m-icon-btn__bar" />
          </button>
        </div>
        <nav className="nv-overlay-list" aria-label="Menu">
          <a href="#play">Play</a>
          {" "}
          <a href="#courts">Courts</a>
          {" "}
          <a href="#season">Season</a>
          {" "}
          <a href="#coaches">Coaches</a>
          {" "}
          <a href="#membership">Membership</a>
          {" "}
          <a href="#clubhouse">Clubhouse</a>
          {" "}
          <a href="#faq">Questions</a>
        </nav>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a trial hit</span>
        </a>
      </div>
      {" "}
      <span className="mark nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "40px" }} aria-hidden="true" hidden />
    </header>
  );
}
