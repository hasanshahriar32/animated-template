import type { CSSProperties } from 'react';

/** footer: email, phone, social links and season, footer links, the farm name written across in handwriting, and the copyright line (animation: scene:footer-write) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__in">
        <div className="footer__cols">
          <div className="footer__col">
            <h2 className="m-text-2">Email</h2>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@pippin-row.example">hello@pippin-row.example</a>
          </div>
          <div className="footer__col">
            <h2 className="m-text-2">Phone</h2>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441632000000">01632 000 000</a>
          </div>
          <div className="footer__col">
            <h2 className="m-text-2">Follow</h2>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/">Facebook</a>
          </div>
          <div className="footer__col">
            <h2 className="m-text-2">Season</h2>
            <p className="m-text">Late May to the end of October</p>
          </div>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <ul>
            <li>
              <a className="m-link" href="#ripe">What's ripe</a>
            </li>
            <li>
              <a className="m-link" href="#picking">How picking works</a>
            </li>
            <li>
              <a className="m-link" href="#pass">Prices</a>
            </li>
          </ul>
          <ul>
            <li>
              <a className="m-link" href="#evenings">Evenings</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Find the gate</a>
            </li>
          </ul>
        </nav>
        <p className="footer__mark" style={{ '--len': "10" } as CSSProperties}>Pippin Row</p>
        <p className="footer__small m-text">
          <span>© 2026 Pippin Row Farm, Lynsted · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <span>Grown and picked in Kent</span>
        </p>
      </div>
    </footer>
  );
}
