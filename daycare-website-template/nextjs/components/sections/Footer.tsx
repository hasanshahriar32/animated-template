import type { CSSProperties } from 'react';

/** footer: wordmark, four columns and the copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="l-wrap">
        <p className="ft-word" style={{ '--len': "12" } as CSSProperties} aria-hidden="true" data-8b-motion="press">Mallow House</p>
        <div className="ft-cols">
          <div>
            <h2 className="m-text-7">Mallow House</h2>
            <p className="m-text-5">A nursery for ages one to five. 1 Example Street, Chorlton, Manchester M21 0ZZ</p>
          </div>
          <div>
            <h2 className="m-text-7">Open</h2>
            <p className="m-text-5">Monday to Friday, 7:30 to 18:00, 51 weeks a year</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="m-text-7">Pages</h2>
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#rooms">
                  <span className="m-link__label">Rooms</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#settling">
                  <span className="m-link__label">Settling in</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#fees">
                  <span className="m-link__label">Fees</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#faq">
                  <span className="m-link__label">Questions</span>
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="m-text-7">Say hello</h2>
            <ul>
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">
                  <span className="m-link__label">0161 000 0000</span>
                </a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@mallow-house.example">
                  <span className="m-link__label">hello@<wbr />mallow-house.example</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ft-small m-text-5">© 2026 Mallow House Nursery Ltd. Ofsted registered. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
