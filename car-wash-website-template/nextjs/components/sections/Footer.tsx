import type { CSSProperties } from 'react';

/** footer: wordmark with a line, section links, address and phone, social links and the copyright line */
export default function Footer() {
  return (
    <footer id="footer" className="l-foam" data-8b-section="footer">
      <div className="l-wrap footer__inner">
        <div className="footer__brand" data-8b-motion="lather" data-8b-enter="90%">
          <a className="footer__logo" href="#wash">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
            </svg>
            <span>Two Buckets</span>
          </a>
          {" "}
          <p className="m-text">Hand car washing and valeting in Kelham Island, Sheffield. Two buckets for every car since 2014.</p>
        </div>
        <nav className="footer__col" style={{ '--i': "1" } as CSSProperties} aria-label="Footer" data-8b-motion="lather" data-8b-enter="90%">
          <p className="m-text-4">On this page</p>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#method">How we wash</a>
            </li>
            <li>
              <a className="m-link" href="#prices">Wash menu</a>
            </li>
            <li>
              <a className="m-link" href="#inside">Interiors</a>
            </li>
            <li>
              <a className="m-link" href="#protect">Protection</a>
            </li>
            <li>
              <a className="m-link" href="#club">Wash Club</a>
            </li>
          </ul>
        </nav>
        <div className="footer__col" style={{ '--i': "2" } as CSSProperties} data-8b-motion="lather" data-8b-enter="90%">
          <p className="m-text-4">Visit</p>
          <p className="m-text">Unit 1, Example Yard<br />Sheffield S1 0ZZ</p>
          <p className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
          </p>
        </div>
        <div className="footer__col" style={{ '--i': "3" } as CSSProperties} data-8b-motion="lather" data-8b-enter="90%">
          <p className="m-text-4">Follow the bay</p>
          <ul data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/">Facebook</a>
            </li>
          </ul>
        </div>
        <p className="footer__legal m-text-4">© 2026 Two Buckets Hand Car Wash Ltd · Registered in England and Wales · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
