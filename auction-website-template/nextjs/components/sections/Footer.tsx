import type { CSSProperties } from 'react';

/** footer: wordmark bar, a drawn rule, copyright and four links */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="page-wrap">
        <p className="footer__bar m-surface-2">
          <span className="footer__word m-text-2" style={{ '--len': "10" } as CSSProperties}>Pellbridge</span>
        </p>
        {" "}
        <span className="footer__rule" aria-hidden="true" data-8b-motion="rule" />
        {" "}
        <div className="footer__row">
          <p className="m-text-4">© 2026 Pellbridge Rooms Ltd · The Corn Hall, Norwich · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul className="footer__links" aria-label="Elsewhere">
            <li>
              <a data-8b-placeholder="social" className="m-link m-text-3" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link m-text-3" href="https://www.facebook.com/">Facebook</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#faq">Terms of sale</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#contact">Privacy</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
