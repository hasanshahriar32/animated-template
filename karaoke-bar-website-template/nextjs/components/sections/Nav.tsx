/** navigation: fixed top bar: wordmark, six section links, Book a room button; hides on scroll down; full-screen phone menu */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="112px">
      <a className="nav-logo" href="#opening">Key Change</a>
      {" "}
      <nav className="nav-links" aria-label="Main">
        <a className="m-link-3" href="#rooms">Rooms</a>
        {" "}
        <a className="m-link-3" href="#climb">The night</a>
        {" "}
        <a className="m-link-3" href="#chart">Songbook</a>
        {" "}
        <a className="m-link-3" href="#bar">Bar</a>
        {" "}
        <a className="m-link-3" href="#parties">Parties</a>
        {" "}
        <a className="m-link-3" href="#faq">Questions</a>
      </nav>
      {" "}
      <a className="m-btn nav-book" href="#contact">
        <span className="m-btn__label">Book a room</span>
      </a>
      {" "}
      <button className="m-btn-3 nav-menu" type="button" popoverTarget="menu">
        <span className="m-btn__label">Menu</span>
      </button>
      {" "}
      <div className="menu" id="menu" popover="">
        <div className="menu-top">
          <a className="nav-logo" href="#opening">Key Change</a>
          {" "}
          <button className="m-btn-3 menu-close" type="button" popoverTarget="menu" popoverTargetAction="hide">
            <span className="m-btn__label">Close</span>
          </button>
        </div>
        <nav className="menu-links" aria-label="Menu">
          <a className="m-link-3" href="#rooms" autoFocus>Rooms</a>
          {" "}
          <a className="m-link-3" href="#climb">The night</a>
          {" "}
          <a className="m-link-3" href="#chart">Songbook</a>
          {" "}
          <a className="m-link-3" href="#stage">Main stage</a>
          {" "}
          <a className="m-link-3" href="#bar">Bar</a>
          {" "}
          <a className="m-link-3" href="#parties">Parties</a>
          {" "}
          <a className="m-link-3" href="#faq">Questions</a>
          {" "}
          <a className="m-link-3" href="#contact">Book a room</a>
        </nav>
        <p className="m-text-4">1 Example Street, Leeds · open from 5pm every day</p>
      </div>
      {" "}
      <span className="mark nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "24px" }} aria-hidden="true" hidden />
    </header>
  );
}
