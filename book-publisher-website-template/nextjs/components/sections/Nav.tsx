/** navigation: fixed bar: the Octavo® wordmark, four section links and a Menu button on phones; hides on scroll down, returns on scroll up */
export default function Nav() {
  return (
    <header id="site-nav" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="160px" data-8b-box="site-nav@html">
      <a className="nav__logo m-text-7" href="#opening" aria-label="Octavo, back to the top">Octavo®</a>
      {" "}
      <nav className="nav__links" id="nav-menu" aria-label="Main">
        <ul data-8b-items="">
          <li>
            <a className="m-link-2" href="#list">Books</a>
          </li>
          <li>
            <a className="m-link-2" href="#subscribe">Subscribe</a>
          </li>
          <li>
            <a className="m-link-2" href="#path">Submissions</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
      {" "}
      <button className="nav__toggle m-btn-3" type="button" data-open="Menu" data-close="Close" popoverTarget="site-nav">Menu</button>
      {" "}
      <span className="mark site-nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "8px" }} aria-hidden="true" hidden />
    </header>
  );
}
