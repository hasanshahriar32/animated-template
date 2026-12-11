import type { CSSProperties } from 'react';

/** footer: footer: a full-width wordmark with the three-square mark, brand line, three link columns, contact links and small print */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <p className="footer__mark" style={{ '--len': "8" } as CSSProperties} aria-hidden="true"><svg viewBox="0 0 30 22"><rect x="14" y="4" width="14" height="14" rx="2" transform="rotate(-32 21 11)" fill="currentColor" opacity=".25" /><rect x="8" y="4" width="14" height="14" rx="2" transform="rotate(-32 15 11)" fill="currentColor" opacity=".55" /><rect x="2" y="4" width="14" height="14" rx="2" transform="rotate(-32 9 11)" fill="currentColor" /></svg>Overtone</p>
        <div className="footer__grid">
          <div className="footer__brand">
            <h2>Overtone School</h2>
            <p className="m-text-4">Live online music lessons with working musicians, one student at a time.</p>
          </div>
          <nav aria-label="School">
            <h2>School</h2>
            <ul className="m-text-4">
              <li>
                <a className="m-link" href="#programs">Programs</a>
              </li>
              <li>
                <a className="m-link" href="#mentors">Mentors</a>
              </li>
              <li>
                <a className="m-link" href="#masterclasses">Masterclasses</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Students">
            <h2>Students</h2>
            <ul className="m-text-4">
              <li>
                <a className="m-link" href="#covers">Covers shop</a>
              </li>
              <li>
                <a className="m-link" href="#stage">Stage nights</a>
              </li>
              <li>
                <a className="m-link" href="#pricing">Pricing</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Help">
            <h2>Help</h2>
            <ul className="m-text-4">
              <li>
                <a className="m-link" href="#faq">FAQ</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Contact</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Log in</a>
              </li>
            </ul>
          </nav>
          <div className="footer__contact">
            <h2>Talk to us</h2>
            <ul className="m-text-4">
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@overtone.example">hello@overtone.example</a>
              </li>
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+14150000000">+1 415 000 0000</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__base m-text-4">
          <p>© 2026 Overtone School · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>Lessons in English, Spanish and Portuguese</p>
        </div>
      </div>
    </footer>
  );
}
