/** navigation: fixed bar over the photo: wordmark, six section links, Book a stay button; hides on scroll down; phone menu overlay */
export default function Nav() {
  return (
    <header id="nav" className="nav" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="160px">
      <div className="nav__bar" data-8b-box="nav@html">
        <a className="nav__mark" href="#opening">Tarn House</a>
        {" "}
        <button className="m-icon nav__toggle" type="button" popoverTarget="nav">
          <span className="m-icon__bar" />
          <span className="m-icon__bar" />
          <span className="visually-hidden">Menu</span>
        </button>
        {" "}
        <nav className="nav__links" id="nav-links" aria-label="Main">
          <a href="#practice">Practice</a>
          {" "}
          <a href="#house">House</a>
          {" "}
          <a href="#retreats">Retreats</a>
          {" "}
          <a href="#day">The day</a>
          {" "}
          <a href="#rooms">Rooms</a>
          {" "}
          <a href="#faq">Questions</a>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a stay</span>
          </a>
        </nav>
      </div>
      {" "}
      <span className="mark nav-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "24px" }} aria-hidden="true" hidden />
    </header>
  );
}
