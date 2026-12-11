import NavBar from '@/components/ui/NavBar';

/** navigation: fixed top bar: logo and wordmark on a yellow tab, five pill links, a Pre-order a box button; hides on scroll down; phone menu overlay */
export default function Nav() {
  return (
    <NavBar
      logo={
        <a className="nav__logo" href="#opening" aria-label="Okapi Bakehouse, back to the top">
          {" "}
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M11 28 18.5 11M17.5 31 25 14M24 31 29 20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
          {" "}
          <span className="nav__word">Okapi</span>
          <span className="nav__sub">Bake<br />house</span>
          {" "}
        </a>
      }
      links={
        <nav className="nav__links" aria-label="Main">
          <a className="m-link-2" href="#october">This month</a>
          {" "}
          <a className="m-link-2" href="#steps">How boxes work</a>
          {" "}
          <a className="m-link-2" href="#cakes">Cakes</a>
          {" "}
          <a className="m-link-2" href="#faq">FAQ</a>
          {" "}
          <a className="m-link-2" href="#visit">Visit</a>
        </nav>
      }
      cta={
        <a className="m-btn-2 nav__cta" href="#october">
          <span className="m-btn-2__label">Pre-order a box</span>
          <span className="m-btn-2__lid" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
            </svg>
          </span>
        </a>
      }
      menuLinks={
        <>
          <a className="menu__link" href="#october">This month</a>
          {" "}
          <a className="menu__link" href="#steps">How boxes work</a>
          {" "}
          <a className="menu__link" href="#cakes">Cakes</a>
          {" "}
          <a className="menu__link" href="#faq">FAQ</a>
          {" "}
          <a className="menu__link" href="#visit">Visit</a>
          {" "}
          <a className="m-btn" href="#october">
            <span className="m-btn__label">Pre-order a box</span>
            <span className="m-btn__lid" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </span>
          </a>
        </>
      }
    />
  );
}
