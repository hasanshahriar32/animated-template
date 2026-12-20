/** navigation: wordmark with a charging underline, section links, a Find a hub button and a Menu button on small screens (animation: scene:nav) */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="72px">
      <div className="nav__bar">
        <a className="nav__mod nav__logo" href="#opening" aria-label="Plugstop, back to the top">plug—stop<span className="nav__charge" aria-hidden="true" /></a>
        {" "}
        <span className="nav__spacer" />
        {" "}
        <nav className="nav__mod nav__links" id="nav-links" aria-label="Main">
          <a className="m-link" href="#hubs">Hubs</a>
          {" "}
          <a className="m-link" href="#how">How it works</a>
          {" "}
          <a className="m-link" href="#network">Network</a>
          {" "}
          <a className="m-link" href="#plans">Plans</a>
          {" "}
          <a className="m-link" href="#hosts">Host a hub</a>
          {" "}
          <a className="m-link" href="#faq">FAQ</a>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#towns">
          <span className="m-btn__label">Find a hub</span>
        </a>
        {" "}
        <button className="nav__menu" type="button" popoverTarget="nav">
          <i aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
}
