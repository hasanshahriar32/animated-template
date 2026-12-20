/** navigation: side card on wide screens, fixed bar on phones: mark, name, one-line tag, six section links, social and contact icons, Book a free call button */
export default function Nav() {
  return (
    <header className="nav" id="navigation" data-8b-section="navigation" popover="" data-8b-bar="hide" data-8b-bar-after="72px">
      <div className="nav__card">
        <div className="nav__strip" aria-hidden="true">
          <img loading="lazy" src="https://images.unsplash.com/photo-1789930445611-3b13fd7d6de4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGFuZHMlMjBvcGVuJTIwYm9vayUyMGxpZ2h0fGVufDF8MHx8fDE3OTE0NzQyOTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="" width="600" height="284" />
        </div>
        <div className="nav__id">
          <a className="nav__mark" href="#opening" aria-label="Tandem, back to the top">
            <span className="mark" aria-hidden="true">
              <i />
              <i />
            </span>
          </a>
          {" "}
          <div className="nav__who">
            <p className="nav__name m-text-4">Tandem</p>
            {" "}
            <span className="m-badge-2">One-to-one tutoring</span>
          </div>
          {" "}
          <button className="nav__toggle m-iconbtn-2" type="button" popoverTarget="navigation">
            <span className="sr-only">Menu</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path className="nav__bar" d="M5 9h14" />
              <path className="nav__bar" d="M5 15h14" />
            </svg>
          </button>
        </div>
        <div className="nav__panel" id="nav-panel">
          <p className="nav__intro m-text">One tutor for each student, kept for the whole school year. GCSE, A-level, 11+ and admissions, at home in Manchester or online.</p>
          <nav aria-label="Sections">
            <ul className="nav__links">
              <li>
                <a className="nav__link" href="#tutors">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4" />
                  </svg>
                  <span>Tutors</span>
                </a>
              </li>
              <li>
                <a className="nav__link" href="#matching">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="9" cy="12" r="5" />
                    <circle cx="15" cy="12" r="5" />
                  </svg>
                  <span>How matching works</span>
                </a>
              </li>
              <li>
                <a className="nav__link" href="#lessons">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M4 6.5C6.5 5 9.5 5 12 6.5v12C9.5 17 6.5 17 4 18.5zM20 6.5C17.5 5 14.5 5 12 6.5v12c2.5-1.5 5.5-1.5 8 0z" />
                  </svg>
                  <span>Lessons</span>
                </a>
              </li>
              <li>
                <a className="nav__link" href="#notes">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <rect x="5" y="3.5" width="14" height="17" rx="3" />
                    <path d="M9 9h6M9 13h6M9 17h3" />
                  </svg>
                  <span>The note home</span>
                </a>
              </li>
              <li>
                <a className="nav__link" href="#prices">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <rect x="3.5" y="6" width="17" height="12" rx="3" />
                    <path d="M3.5 10h17" />
                  </svg>
                  <span>Prices</span>
                </a>
              </li>
              <li>
                <a className="nav__link" href="#faq">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8v.2" />
                  </svg>
                  <span>Questions</span>
                </a>
              </li>
            </ul>
          </nav>
          <div className="nav__foot">
            <ul className="nav__social">
              <li>
                <a data-8b-placeholder="social" className="m-iconbtn-2" href="https://www.instagram.com/" aria-label="Tandem on Instagram">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="4" y="4" width="16" height="16" rx="5" />
                    <circle cx="12" cy="12" r="3.6" />
                    <path d="M16.6 7.4v.1" strokeLinecap="round" />
                  </svg>
                </a>
              </li>
              <li>
                <a className="m-iconbtn-2" href="https://wa.me/441610000000" aria-label="Message Tandem on WhatsApp">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                    <path d="M4.5 19.5l1.2-3.8a8 8 0 1 1 3 2.8z" />
                  </svg>
                </a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-iconbtn-2" href="mailto:hello@tandem.example" aria-label="Email Tandem">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
                    <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
                  </svg>
                </a>
              </li>
              <li>
                <a data-8b-placeholder="phone" className="m-iconbtn-2" href="tel:+441610000000" aria-label="Call Tandem">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                    <path d="M6.5 3.8l3 .4 1.3 3.6-2 1.6a11 11 0 0 0 5.8 5.8l1.6-2 3.6 1.3.4 3a2 2 0 0 1-2.2 2.2A16.5 16.5 0 0 1 4.3 6a2 2 0 0 1 2.2-2.2z" />
                  </svg>
                </a>
              </li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book a free call</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
