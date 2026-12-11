import type { CSSProperties } from 'react';

/** footer: three link columns, a large club wordmark and a legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__cols">
        <div data-8b-motion="rise" data-8b-enter="92%">
          <p className="m-text-4 footer__head">Club</p>
          <ul className="footer__list m-text">
            <li>
              <a className="m-link-2" href="#squads">Squads</a>
            </li>
            <li>
              <a className="m-link-2" href="#week">The week</a>
            </li>
            <li>
              <a className="m-link-2" href="#coaches">Coaches</a>
            </li>
            <li>
              <a className="m-link-2" href="#fees">Fees and bursaries</a>
            </li>
          </ul>
        </div>
        <div data-8b-motion="rise" data-8b-enter="92%">
          <p className="m-text-4 footer__head">Parents</p>
          <ul className="footer__list m-text">
            <li>
              <a className="m-link-2" href="#fixtures">Fixtures</a>
            </li>
            <li>
              <a className="m-link-2" href="#join">How to join</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">Volunteer with us</a>
            </li>
          </ul>
        </div>
        <div data-8b-motion="rise" data-8b-enter="92%">
          <p className="m-text-4 footer__head">Follow</p>
          <ul className="footer__list m-text">
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.facebook.com/">Facebook</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer__mark" aria-hidden="true" style={{ '--len': "9" } as CSSProperties}>Kilnfield</p>
      <div className="footer__legal m-text-6">
        <p>© 2026 Kilnfield Colts FC · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a>. Run by volunteers since 1987.</p>
        <ul>
          <li>
            <a className="m-link-2" href="#faq">Safeguarding</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Privacy</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
