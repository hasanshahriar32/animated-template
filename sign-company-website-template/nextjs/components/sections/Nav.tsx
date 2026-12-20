/** navigation: fixed bar: round P mark, four section links in a paper capsule, Commission button, menu button; hides on scroll down; full-screen menu in oxblood */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation">
      <div className="nav-bar" data-8b-bar="hide" data-8b-bar-after="160px">
        <a className="nav-mark" href="#opening" aria-label="Pellow Letters, back to the top">
          <span aria-hidden="true">P</span>
        </a>
        {" "}
        <nav className="nav-links" aria-label="Main">
          <a className="m-link" href="#crafts">Crafts</a>
          {" "}
          <a className="m-link" href="#work">Work</a>
          {" "}
          <a className="m-link" href="#workshops">Classes</a>
          {" "}
          <a className="m-link" href="#studio">Studio</a>
        </nav>
        {" "}
        <a className="m-btn nav-cta" href="#contact">
          <span className="m-btn__label">Commission</span>
        </a>
        {" "}
        <button className="m-iconbtn nav-open" type="button" popoverTarget="menu">
          <span className="visually-hidden">Open the menu</span>
          <span className="m-iconbtn__bars" aria-hidden="true" />
        </button>
      </div>
      <div className="nav-menu" id="menu" popover="">
        <div className="nav-menu__top">
          <button className="m-iconbtn-2 nav-close" type="button" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <span className="visually-hidden">Close the menu</span>
            <span className="m-iconbtn__cross" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="nav-menu__list">
            <li>
              <a className="m-link" href="#crafts">
                <span className="m-text-6">Crafts</span>
              </a>
            </li>
            <li>
              <a className="m-link" href="#work">
                <span className="m-text-6">Work</span>
              </a>
            </li>
            <li>
              <a className="m-link" href="#calligraphy">
                <span className="m-text-6">Calligraphy prices</span>
              </a>
            </li>
            <li>
              <a className="m-link" href="#workshops">
                <span className="m-text-6">Classes</span>
              </a>
            </li>
            <li>
              <a className="m-link" href="#studio">
                <span className="m-text-6">The studio</span>
              </a>
            </li>
            <li>
              <a className="m-link" href="#faq">
                <span className="m-text-6">Questions</span>
              </a>
            </li>
            <li>
              <a className="m-link" href="#contact">
                <span className="m-text-6">Commission</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="nav-menu__foot m-text-7">
          <p>1 Example Street, Hastings TN34 0AA</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441424000000">01424 000 000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:studio@pellow.example">studio@pellow.example</a>
        </div>
      </div>
    </header>
  );
}
