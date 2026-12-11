import type { CSSProperties } from 'react';

/** footer: black footer: giant orange wordmark, serif line, two link lists, opening hours and legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <p className="footer__word" style={{ '--len': "11" } as CSSProperties} data-8b-motion="surface" data-8b-enter="90%">Cannonball<sup>®</sup></p>
        <div className="footer__grid">
          <p className="m-text-4 footer__serif" data-8b-motion="surface" data-8b-enter="90%">The Water<br />Park—</p>
          <ul className="footer__links">
            <li className="m-text-5 footer__label">The park</li>
            <li>
              <a className="m-link" href="#rides">The rides</a>
            </li>
            <li>
              <a className="m-link" href="#zones">Zones</a>
            </li>
            <li>
              <a className="m-link" href="#after-dark">After Dark</a>
            </li>
            <li>
              <a className="m-link" href="#lessons">Swim school</a>
            </li>
          </ul>
          <ul className="footer__links">
            <li className="m-text-5 footer__label">Follow</li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
          <div className="footer__hours">
            <p className="m-text-5 footer__label">Hours</p>
            <p><strong>Every day from 10:00</strong>Fridays till 23:00 for After Dark. Closed 25 December.</p>
          </div>
        </div>
        <div className="footer__legal">
          <p>© 2026 Cannonball Water Park Ltd · 1 Example Road, Leeds LS11 0ZZ · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <a className="m-link" href="#opening">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
