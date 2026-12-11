import NavTabs from '@/components/ui/NavTabs';

/** navigation: fixed header: HALE wordmark with a caption, two quick links and a strip of six coloured file tabs that marks where you are */
export default function Nav() {
  return (
    <header id="site-nav" data-8b-section="navigation">
      <div className="nav__row">
        <a className="nav__logo" href="#packs" aria-label="Hale pharmacy, back to the top">
          <span className="nav__word">HALE</span>
          <span className="nav__caption m-text-6">independent pharmacy</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Quick links">
          <a className="m-link nav__quick" href="#contact">
            <svg className="m-link__icon" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6 0l1.3 4.7L12 6l-4.7 1.3L6 12 4.7 7.3 0 6l4.7-1.3z" fill="currentColor" />
            </svg>
            <span>Find us</span>
          </a>
          {" "}
          <a className="m-link nav__quick" href="#order">
            <svg className="m-link__icon" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6 0l1.3 4.7L12 6l-4.7 1.3L6 12 4.7 7.3 0 6l4.7-1.3z" fill="currentColor" />
            </svg>
            <span>Order a repeat</span>
          </a>
        </nav>
      </div>
      <NavTabs />
    </header>
  );
}
