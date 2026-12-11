import type { CSSProperties } from 'react';

/** footer: hairline with sparkles, workroom, page links, contact links, the wordmark across the width, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="ff" data-8b-section="footer">
      <div className="m-rule ff-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="92%" data-8b-items=".m-spark">
        <span className="m-rule__line" />
        <span className="m-spark">
          <svg viewBox="0 0 24 24">
            <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
          </svg>
        </span>
        <span className="m-spark">
          <svg viewBox="0 0 24 24">
            <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
          </svg>
        </span>
      </div>
      <div className="ff-grid">
        <div className="ff-col">
          <p className="m-text-6">Workroom</p>
          <p className="m-text-2">1 Example Street<br />Edinburgh EH1 0ZZ</p>
          <p className="m-text-7">Tuesday to Saturday, 10:00–18:00</p>
        </div>
        <div className="ff-col">
          <p className="m-text-6">Pages</p>
          <nav className="ff-links" aria-label="Footer" data-8b-items=":scope > a">
            <a className="m-link-2" href="#cloth">The cloth</a>
            {" "}
            <a className="m-link-2" href="#fittings">Fittings</a>
            {" "}
            <a className="m-link-2" href="#commissions">Commissions</a>
            {" "}
            <a className="m-link-2" href="#faq">Questions</a>
          </nav>
        </div>
        <div className="ff-col">
          <p className="m-text-6">Contact</p>
          <div className="ff-links" data-8b-items=":scope > a">
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441310000000">+44 131 000 0000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:fittings@haldane.example">fittings@haldane.example</a>
            {" "}
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          </div>
        </div>
      </div>
      <p className="m-text-4 ff-mark" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>Haldane</p>
      <div className="ff-legal">
        <p className="m-text-7">© 2026 Haldane Bespoke Tailors Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <div className="ff-legal__links" data-8b-items=":scope > a">
          <a className="m-link-2" href="#privacy">Privacy</a>
          <a className="m-link-2" href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
