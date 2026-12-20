/** navigation: paper bar: wordmark with a handwritten note, five section links, Book a taster button; hides on scroll down; phone menu as a full-screen sheet (animation: scene:site-nav-solid) */
export default function Nav() {
  return (
    <header id="site-nav" data-8b-section="navigation" data-8b-bar="hide" data-8b-bar-after="180px">
      <div className="nv-bar">
        <a className="nv-logo" href="#opening" aria-label="Ductus, back to the top">
          {" "}
          <span className="nv-word m-text-2">Ductus</span>
          {" "}
          <span className="nv-note m-text-3">glasgow · evenings &amp; weekends</span>
          {" "}
        </a>
        {" "}
        <nav aria-label="Main">
          <ul className="nv-links" data-8b-items="">
            <li>
              <a className="m-link-2" href="#courses">Courses</a>
            </li>
            <li>
              <a className="m-link-2" href="#method">Method</a>
            </li>
            <li>
              <a className="m-link-2" href="#wall">Student wall</a>
            </li>
            <li>
              <a className="m-link-2" href="#tutors">Tutors</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
          </ul>
        </nav>
        {" "}
        <a className="m-btn nv-cta" href="#contact">
          <span className="m-btn__label">Book a taster</span>
        </a>
        {" "}
        <button className="m-icon-btn nv-toggle" type="button" aria-label="Open the menu" popoverTarget="nv-sheet">
          <span>
            <span className="m-icon-btn__line" />
            <span className="m-icon-btn__line" />
          </span>
        </button>
      </div>
      <div className="nv-sheet l-grid" id="nv-sheet" popover="">
        <div className="nv-sheet-top">
          <span className="nv-word m-text-2">Ductus</span>
          {" "}
          <button className="m-icon-btn nv-close" type="button" aria-label="Close the menu" popoverTarget="nv-sheet" popoverTargetAction="hide" autoFocus>
            <span>
              <span className="m-icon-btn__line" />
              <span className="m-icon-btn__line" />
            </span>
          </button>
        </div>
        <ul className="nv-sheet-links" data-8b-items="">
          <li>
            <a className="m-text-2" href="#courses">Courses</a>
          </li>
          <li>
            <a className="m-text-2" href="#method">Method</a>
          </li>
          <li>
            <a className="m-text-2" href="#wall">Student wall</a>
          </li>
          <li>
            <a className="m-text-2" href="#tutors">Tutors</a>
          </li>
          <li>
            <a className="m-text-2" href="#faq">Questions</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a free taster</span>
        </a>
      </div>
    </header>
  );
}
