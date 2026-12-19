/** navigation: top bar: wordmark, five section links, Menu button on phones; hides on scroll down and returns on scroll up */
export default function Nav() {
  return (
    <header id="navigation" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="160px">
      <a className="nav__logo" href="#opening">Brightwork</a>
      {" "}
      <nav className="nav__links" id="site-menu" aria-label="Main" popover="">
        <a className="nav__link m-link" href="#stages">Stages</a>
        {" "}
        <a className="nav__link m-link" href="#restorations">Recent cars</a>
        {" "}
        <a className="nav__link m-link" href="#bench">Workshop</a>
        {" "}
        <a className="nav__link m-link" href="#buildbook">Build book</a>
        {" "}
        <a className="nav__link m-link" href="#contact">Contact</a>
      </nav>
      {" "}
      <button className="nav__menu m-btn-3" type="button" popoverTarget="site-menu">
        <span className="nav__menu-label" data-open="Menu" data-close="Close">Menu</span>
      </button>
      {" "}
      <span className="mark navigation-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "24px" }} aria-hidden="true" hidden />
    </header>
  );
}
