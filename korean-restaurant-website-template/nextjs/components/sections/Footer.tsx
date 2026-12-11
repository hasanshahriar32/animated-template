import type { CSSProperties } from 'react';

/** footer: black footer: links, the wordmark across two columns with a handwritten red line, phone, email, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="l-rules l-rules--dark">
      <div className="l-wrap ft-grid">
        <nav className="ft-nav m-text-4" aria-label="Footer">
          <p className="ft-h">Navigation</p>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#grill">What we fire</a>
            </li>
            <li>
              <a className="m-link" href="#rooms">The rooms</a>
            </li>
            <li>
              <a className="m-link" href="#sets">Set menus</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Good to know</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Book a grill</a>
            </li>
          </ul>
        </nav>
        <div className="ft-word">
          <p className="ft-meta m-text-4">Est. 2016 · Last coals 01:00</p>
          <p className="ft-mark" style={{ '--len': "5" } as CSSProperties}>hwaro</p>
          <p className="ft-script m-text-6">see you at the coals.</p>
        </div>
        <div className="ft-contact m-text-7">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">+44 161 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:tables@hwaro.example">tables@hwaro.example</a>
        </div>
        <div className="ft-legal m-text-7">
          <p>© 2016–2026 Hwaro Ltd. All rights reserved. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#faq">Allergens</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Private hire</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
