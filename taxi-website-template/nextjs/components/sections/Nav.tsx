/** navigation: red strip with the tagline and phone, brand and five links; a Menu button opens a full-screen red menu on phones */
export default function Nav() {
  return (
    <header id="site-nav" className="nav" data-8b-section="navigation" data-8b-box="site-nav@html" data-8b-bar="hide" data-8b-bar-after="112px">
      <div className="nav__bar">
        <p className="m-text-4">Taxis &amp; airport transfers across Melbourne</p>
        {" "}
        <a data-8b-placeholder="phone" className="m-text-4 m-link-3" href="tel:+61300000000">Cars on call 24 hours · (03) 0000 0000</a>
      </div>
      <div className="nav__row">
        <a className="nav__brand" href="#opening">LANDSIDE</a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#fares">Fares</a>
          {" "}
          <a className="m-link" href="#meet">Arrivals</a>
          {" "}
          <a className="m-link" href="#fleet">Fleet</a>
          {" "}
          <a className="m-link" href="#regional">Regional</a>
          {" "}
          <a className="m-link" href="#contact">Book</a>
        </nav>
        {" "}
        <button className="m-icon-btn nav__menu" type="button" popoverTarget="menu">
          <span className="m-icon-btn__icon" aria-hidden="true" />
          <span className="u-sr">Menu</span>
        </button>
      </div>
      <div id="menu" className="menu" popover="">
        <div className="menu__top">
          <span className="m-text-4">Menu</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" popoverTarget="menu" popoverTargetAction="hide">
            <span className="m-icon-btn__icon" aria-hidden="true" />
            <span className="u-sr">Close menu</span>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          <a href="#fares" autoFocus>Fares</a>
          {" "}
          <a href="#meet">Arrivals</a>
          {" "}
          <a href="#fleet">Fleet</a>
          {" "}
          <a href="#regional">Regional</a>
          {" "}
          <a href="#contact">Book</a>
        </nav>
      </div>
    </header>
  );
}
