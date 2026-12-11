import type { CSSProperties } from 'react';

/** footer: a short line, link columns, contacts and a huge wordmark */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__name"><span className="m-mark" aria-hidden="true" />Farlight</p>
          <p className="m-text">Glass-walled stays on four dark-sky ridges of the high desert, each one alone with the horizon.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links" data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#ridges">Ridges</a>
            </li>
            <li>
              <a className="m-link" href="#hosts">Hosts</a>
            </li>
            <li>
              <a className="m-link" href="#stays">Stays</a>
            </li>
            <li>
              <a className="m-link" href="#pledge">Our pledge</a>
            </li>
            <li>
              <a className="m-link" href="#night">One night</a>
            </li>
            <li>
              <a className="m-link" href="#arrival">Getting there</a>
            </li>
            <li>
              <a className="m-link" href="#table">Supper</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
          </ul>
        </nav>
        <ul className="footer__contact" data-8b-items=":scope > li">
          <li>
            <span className="m-text-5">Call a host</span>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+17600000000">+1 760 000 0000</a>
          </li>
          <li>
            <span className="m-text-5">Write</span>
            <a data-8b-placeholder="email" className="m-link" href="mailto:stay@farlight.example">stay@farlight.example</a>
          </li>
          <li>
            <span className="m-text-5">Office</span>
            <span className="m-text">1 Example Street, Bishop, California</span>
          </li>
        </ul>
      </div>
      <p className="m-text-2 footer__word" style={{ '--len': "8" } as CSSProperties} data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">Farlight</p>
      <div className="footer__base">
        <p className="m-text-5">© 2026 Farlight Camps · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link m-text-5" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
