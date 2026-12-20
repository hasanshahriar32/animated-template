import type { CSSProperties } from 'react';

/** footer: footer: mark and wordmark with a one-line note, three link columns (Rent, Service, Follow), a huge wordmark, copyright and small links */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__top">
        <div className="footer__about">
          <a className="footer__brand" href="#opening" aria-label="Velmont, back to the top">
            <svg viewBox="0 0 26 20" aria-hidden="true">
              <rect x="0" y="2" width="18" height="3" rx="1.5" />
              <rect x="8" y="8.5" width="18" height="3" rx="1.5" />
              <rect x="3" y="15" width="12" height="3" rx="1.5" />
            </svg>
            <span>Velmont</span>
          </a>
          {" "}
          <p className="m-text-7">Premium car rental from Geneva, delivered and collected wherever your trip begins and ends.</p>
        </div>
        <nav className="footer__cols" aria-label="Footer">
          <div className="footer__col">
            <h2 className="m-text-8">Rent</h2>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#fleet">Car classes</a>
              </li>
              <li>
                <a className="m-link" href="#rates">Prices</a>
              </li>
              <li>
                <a className="m-link" href="#seasons">Winter and summer</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h2 className="m-text-8">Service</h2>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#handover">Delivery places</a>
              </li>
              <li>
                <a className="m-link" href="#drives">Suggested drives</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h2 className="m-text-8">Follow</h2>
            <ul data-8b-items="">
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <p className="m-text-9 footer__word" style={{ '--len': "7" } as CSSProperties} aria-hidden="true" data-8b-motion="light" data-8b-split="chars">Velmont</p>
      <div className="footer__legal">
        <p className="m-text-7">© 2026 Velmont SA, Geneva. Rental terms apply. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link m-text-7" href="#faq">Terms of hire</a>
        {" "}
        <a className="m-link m-text-7" href="#contact">Privacy</a>
        {" "}
        <a className="m-link m-text-7" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
