/** navigation: fixed top bar: wordmark, a clock for the workshop's city, an On the bench count and a menu button; hides on scroll down; full-screen menu with ten links */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="80px">
      <div className="nav__row l-wrap">
        <a className="nav__logo" href="#opening" aria-label="Mainspring, back to the top">Mainspring</a>
        {" "}
        <p className="nav__clock m-text-6" data-tz="Europe/London"><span>Edinburgh (UK)</span> <time className="m-tone" dateTime="10:42">10:42</time></p>
        {" "}
        <a className="nav__bench m-text-6 m-link" href="#bench">On the bench <span className="nav__count">[6]</span></a>
        {" "}
        <button className="nav__menu m-iconbtn" type="button" aria-label="Open the menu" popoverTarget="menu">
          <span className="m-iconbtn__bar" />
          <span className="m-iconbtn__bar" />
        </button>
      </div>
      <div id="menu" popover="">
        <div className="menu__inner l-wrap" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="menu__top">
            <span className="nav__logo">Mainspring</span>
            {" "}
            <button className="menu__close m-iconbtn" type="button" aria-label="Close the menu" popoverTarget="menu" popoverTargetAction="hide">
              <span className="m-iconbtn__bar" />
              <span className="m-iconbtn__bar" />
            </button>
          </div>
          <nav className="menu__links" aria-label="Sections" data-8b-items="">
            <a href="#bench" autoFocus>On the bench</a>
            {" "}
            <a href="#rules">Bench rules</a>
            {" "}
            <a href="#steps">A full service</a>
            {" "}
            <a href="#services">Services and prices</a>
            {" "}
            <a href="#team">The watchmakers</a>
            {" "}
            <a href="#post">Post it to us</a>
            {" "}
            <a href="#plans">Care plans</a>
            {" "}
            <a href="#reviews">Reviews</a>
            {" "}
            <a href="#faq">Questions</a>
            {" "}
            <a href="#contact">Contact</a>
          </nav>
          <div className="menu__meta m-text-6">
            <p>1 Example Close, Edinburgh EH1 0AA</p>
            <p>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
            </p>
          </div>
        </div>
      </div>
      {" "}
      <span className="mark nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "24px" }} aria-hidden="true" hidden />
    </header>
  );
}
