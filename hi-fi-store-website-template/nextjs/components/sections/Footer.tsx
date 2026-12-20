import type { CSSProperties } from 'react';

/** footer: footer: a one-line note, three link columns (Shop, Visit, Talk), a large wordmark and the copyright line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="ft-cols">
          <div>
            <p className="m-text-6">Independent hi-fi and turntables, set up in your room since 2011.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#shelf">The shelf</a>
              </li>
              <li>
                <a className="m-link" href="#secondspin">Second spin</a>
              </li>
              <li>
                <a className="m-link" href="#bench">The bench</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Visit</h2>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#room">Listening room</a>
              </li>
              <li>
                <a className="m-link" href="#evenings">First Thursdays</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Find the shop</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Talk</h2>
            <ul data-8b-items="">
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@spindle.example">hello@spindle.example</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ft-word" style={{ '--len': "8" } as CSSProperties} aria-hidden="true" data-8b-motion="rise">Spindle<span className="ft-dot">.</span></p>
        <div className="ft-small m-text-4">
          <p>© 2026 Spindle Hi-Fi Ltd, Leeds · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>Prices include VAT and setup within twenty miles</p>
        </div>
      </div>
    </footer>
  );
}
