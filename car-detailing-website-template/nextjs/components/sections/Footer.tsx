import type { CSSProperties } from 'react';

/** footer: footer with the wordmark across the width, address, hours, contact, page links and legal lines (animation: scene:footer-mark) */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__mark-box">
        <p className="m-text-5 footer__mark" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">Vernis</p>
      </div>
      <div className="footer__grid">
        <div className="footer__col">
          <p className="m-text-3">Studio</p>
          <p className="m-text">Unit 4, Example Works<br />Ancoats, Manchester M4 0ZZ</p>
        </div>
        <div className="footer__col">
          <p className="m-text-3">Hours</p>
          <p className="m-text">Mon–Fri 8:00–18:00<br />Saturday by appointment</p>
        </div>
        <div className="footer__col">
          <p className="m-text-3">Contact</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">
            <span className="m-link__label">0161 000 0000</span>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:studio@vernis.example">
            <span className="m-link__label">studio@vernis.example</span>
          </a>
        </div>
        <div className="footer__col">
          <p className="m-text-3">Pages</p>
          {" "}
          <a className="m-link" href="#treatments">
            <span className="m-link__label">Treatments</span>
          </a>
          {" "}
          <a className="m-link" href="#process">
            <span className="m-link__label">Process</span>
          </a>
          {" "}
          <a className="m-link" href="#contact">
            <span className="m-link__label">Book</span>
          </a>
        </div>
        <div className="footer__legal">
          <p className="m-text-3">© 2026 Vernis Detail Studio Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p className="m-text-3">Registered in England, no. 00000000</p>
        </div>
      </div>
    </footer>
  );
}
