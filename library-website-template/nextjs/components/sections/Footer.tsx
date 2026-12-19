import type { CSSProperties } from 'react';

/** footer: dark footer with a short note, links, social links, a newsletter field, legal links and a giant closing line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-grid l-grid">
        <div className="ft-intro m-text">
          <p>Alder City Library is run by the city and paid for by everyone who lives here. Thank you for that.</p>
        </div>
        <nav className="ft-nav" aria-label="Footer">
          <p className="ft-label m-text-4">Navigate</p>
          <ul>
            <li>
              <a className="m-link" href="#opening">Home</a>
            </li>
            <li>
              <a className="m-link" href="#spaces">Our rooms</a>
            </li>
            <li>
              <a className="m-link" href="#things">Borrowing</a>
            </li>
            <li>
              <a className="m-link" href="#week">Events</a>
            </li>
            <li>
              <a className="m-link" href="#join">Membership</a>
            </li>
            <li>
              <a className="m-link" href="#branches">Locations</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="ft-side">
          <div className="ft-social">
            <p className="ft-label m-text-4">Follow the library</p>
            <ul>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/" rel="noopener">Instagram</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/" rel="noopener">YouTube</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/" rel="noopener">Facebook</a>
              </li>
            </ul>
          </div>
          <form data-8b-placeholder="form" className="ft-news" action="#">
            <label className="m-text" htmlFor="ft-email">One letter a month: new books, events and opening-hour changes.</label>
            {" "}
            <div className="ft-news__row">
              <input id="ft-email" type="email" name="email" placeholder="Your email" autoComplete="email" required />
              {" "}
              <button className="m-btn ft-news__btn" type="submit">
                <span className="m-btn__label">Subscribe</span>
                <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </button>
            </div>
            <p className="ft-news__status m-text-4" role="status" aria-live="polite" data-ok="Thank you — the next letter goes out on the first Monday." data-error="Please enter an email address." />
          </form>
        </div>
        <div className="ft-legal m-text-4">
          <p>© 2026 Alder City Library · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul>
            <li>
              <a className="m-link" href="#visit">Accessibility</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Privacy</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft-word">
        <p className="m-text-6" style={{ '--len': "11", '--motion-focus-end': "entry 100%" } as CSSProperties} data-8b-motion="focus">Read closer</p>
      </div>
    </footer>
  );
}
