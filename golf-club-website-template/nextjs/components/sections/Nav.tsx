/** navigation: top bar: club mark, six section links in two columns, a place line and a Book a tee time button; hides on scroll down; phone menu is a full-screen popover */
export default function Nav() {
  return (
    <header id="navigation" data-8b-section="navigation" data-8b-box="navigation@html" popover="" data-8b-bar="hide" data-8b-bar-after="2h">
      <a className="nav__mark" href="#opening" aria-label="Sandlow Golf Club, back to the top">
        {" "}
        <svg viewBox="0 0 30 30" aria-hidden="true">
          <path fill="currentColor" d="M15 1a14 14 0 0 1 14 14H1A14 14 0 0 1 15 1Z" />
          <path fill="currentColor" d="M1 18h28a14 14 0 0 1-28 0Z" opacity=".55" />
        </svg>
        {" "}
      </a>
      {" "}
      <nav className="nav__cols" id="menu" aria-label="Main">
        <ul data-8b-items="">
          <li>
            <a className="m-link" href="#course">The course</a>
          </li>
          <li>
            <a className="m-link" href="#clubhouse">Clubhouse</a>
          </li>
          <li>
            <a className="m-link" href="#membership">Membership</a>
          </li>
        </ul>
        <ul data-8b-items="">
          <li>
            <a className="m-link" href="#visitors">Visitors</a>
          </li>
          <li>
            <a className="m-link" href="#academy">Academy</a>
          </li>
          <li>
            <a className="m-link" href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
      <div className="nav__end">
        <p className="nav__place m-text-2">On the dunes at Sandlow Bay, Northumberland</p>
        {" "}
        <a className="m-btn nav__book" href="#visitors">
          <span className="m-btn__label">Book a tee time</span>
        </a>
      </div>
      {" "}
      <button className="nav__menu m-text-2" type="button" data-close="Close" popoverTarget="navigation">Menu</button>
    </header>
  );
}
