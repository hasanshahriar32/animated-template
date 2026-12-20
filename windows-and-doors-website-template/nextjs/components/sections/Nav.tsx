/** navigation: dark pill fixed at the bottom of the screen: wordmark, Book a survey button, menu button; the menu opens a full-screen overlay of seven links */
export default function Nav() {
  return (
    <nav id="nav" data-8b-section="navigation" aria-label="Main" data-ground="dark">
      <a className="nav__logo" href="#opening">
        <span className="nav__mark" aria-hidden="true" />
        <span>Lintel</span>
      </a>
      {" "}
      <a className="m-btn nav__cta" href="#contact">
        <span className="m-btn__label">Book a survey</span>
        <span className="m-btn__mark" aria-hidden="true" />
      </a>
      {" "}
      <button className="m-icon-btn nav__menu" type="button" popoverTarget="menu">
        <span className="visually-hidden">Open menu</span>
        <span className="m-icon-btn__bar" aria-hidden="true" />
        <span className="m-icon-btn__bar" aria-hidden="true" />
      </button>
      {" "}
      <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" popover="">
        <div className="menu__top">
          <a className="nav__logo" href="#opening">
            <span className="nav__mark" aria-hidden="true" />
            <span>Lintel</span>
          </a>
          {" "}
          <button className="m-icon-btn menu__close" type="button" data-icon="close" popoverTarget="menu" popoverTargetAction="hide" autoFocus>
            <span className="visually-hidden">Close menu</span>
            <span className="m-icon-btn__bar" aria-hidden="true" />
            <span className="m-icon-btn__bar" aria-hidden="true" />
          </button>
        </div>
        <ul className="menu__links" data-8b-items="">
          <li>
            <a href="#range"><span>01</span>The range</a>
          </li>
          <li>
            <a href="#process"><span>02</span>How it works</a>
          </li>
          <li>
            <a href="#glass"><span>03</span>Glass</a>
          </li>
          <li>
            <a href="#projects"><span>04</span>Recent projects</a>
          </li>
          <li>
            <a href="#workshop"><span>05</span>The workshop</a>
          </li>
          <li>
            <a href="#faq"><span>06</span>Questions</a>
          </li>
          <li>
            <a href="#contact"><span>07</span>Book a survey</a>
          </li>
        </ul>
        <div className="menu__foot m-text-7">
          <p>Call <a data-8b-placeholder="phone" href="tel:+441140000000">0114 000 0000</a></p>
          <p>Write <a data-8b-placeholder="email" href="mailto:hello@lintel.example">hello@lintel.example</a></p>
          <p>Unit 1, Example Works, Sheffield S1 0ZZ</p>
        </div>
      </div>
    </nav>
  );
}
