/** navigation: left sidebar on desktop with logo mark, brand line, print slot status, social icons, section links and contact; a top bar with a Menu button on phones */
export default function Nav() {
  return (
    <header id="nav" data-8b-section="navigation">
      <a className="nav__mark" href="#opening" aria-label="Creaseworks, back to the top">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="4" width="14" height="14" fill="currentColor" />
          <rect x="13" y="13" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      </a>
      {" "}
      <div className="nav__brand">
        <p className="m-text-4 nav__name">Creaseworks</p>
        <p className="m-text-5">Packaging for small brands</p>
      </div>
      <div className="nav__rail">
        <p className="nav__status">Next print slot: Monday 19 October</p>
        <div className="nav__social">
          <a data-8b-placeholder="social" className="m-icon" href="https://www.instagram.com/" aria-label="Creaseworks on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-icon" href="https://www.pinterest.com/" aria-label="Creaseworks on Pinterest">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M10.6 20.4l2.1-9.1M10.4 14.6c2.9 1.2 5.6-.6 5.6-3.4 0-2.4-2-4-4.3-4-2.6 0-4.4 1.8-4.4 4 0 1 .4 1.8 1 2.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-icon" href="https://www.linkedin.com/" aria-label="Creaseworks on LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="9.5" width="3.4" height="10.5" fill="currentColor" />
              <circle cx="5.7" cy="5.6" r="2" fill="currentColor" />
              <path d="M10 9.5h3.2v1.5c.6-1 1.8-1.8 3.5-1.8 2.9 0 3.8 1.8 3.8 4.6V20h-3.4v-5.5c0-1.3-.3-2.3-1.7-2.3-1.4 0-1.9 1-1.9 2.3V20H10z" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      {" "}
      <button className="nav__toggle" type="button" popoverTarget="nav-panel">
        <span className="nav__bars" aria-hidden="true" />
        <span className="nav__toggle-open">Menu</span>
        <span className="nav__toggle-close">Close</span>
      </button>
      {" "}
      <div className="nav__panel" id="nav-panel" popover="">
        <nav aria-label="Sections">
          <ul className="nav__list" data-8b-items="">
            <li>
              <a className="m-link" href="#opening">Home</a>
            </li>
            <li>
              <a className="m-link" href="#parcels">Parcels</a>
            </li>
            <li>
              <a className="m-link" href="#process">Process</a>
            </li>
            <li>
              <a className="m-link" href="#inside">Inside print</a>
            </li>
            <li>
              <a className="m-link" href="#materials">Materials</a>
            </li>
            <li>
              <a className="m-link" href="#prices">Prices</a>
            </li>
            <li>
              <a className="m-link" href="#samples">Samples</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <dl className="nav__contact">
          <div>
            <dt className="m-text-3">Ask a packer</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@creaseworks.example">hello@creaseworks.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-3">Call the workshop</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
