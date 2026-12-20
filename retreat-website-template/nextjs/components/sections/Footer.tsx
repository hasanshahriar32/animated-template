import type { CSSProperties } from 'react';

/** footer: white footer: large wordmark, one line, copyright, four links */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__top">
        <p className="m-text-7 footer__mark" style={{ '--len': "4" } as CSSProperties}>Tarn</p>
        <p className="m-text-4 footer__line">A meditation and retreat house on Hollin Tarn, open to anyone who wants to sit still for a while.</p>
      </div>
      {" "}
      <span className="m-rule" data-8b-motion="line" aria-hidden="true" data-8b-enter="90%" />
      {" "}
      <div className="footer__bottom">
        <p className="m-text-6">© 2026 Tarn House, a registered charity in England and Wales. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <ul className="m-text-6 footer__links">
          <li>
            <a data-8b-placeholder="social" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="email" href="mailto:sit@tarn.example?subject=Newsletter">Newsletter</a>
          </li>
          <li>
            <a href="#faq">Bursaries</a>
          </li>
          <li>
            <a href="#opening">Back to the water</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
