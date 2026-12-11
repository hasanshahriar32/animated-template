import type { CSSProperties } from 'react';

/** footer: large split wordmark, a drawn mark, a short description, the yard details, contacts, page links and the copyright line with the company number */
export default function Footer() {
  return (
    <footer id="footer" className="l-panel" data-8b-section="footer">
      <div className="l-wrap">
        <p className="ft-word m-text-8" style={{ '--len': "10" } as CSSProperties} aria-label="Bankermark">
          <span>Banker</span>
          <span>mark</span>
        </p>
        <div className="ft-grid">
          <div>
            <svg className="m-mark ft-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "109.43023681640625px" } as CSSProperties}>
              <path d="M24 6V42M8 15L40 33M40 15L8 33" />
            </svg>
            {" "}
            <p className="m-text">Stonemasons and letter cutters. Restoration, new work and carving for houses, churches and estates across Wiltshire, Somerset and the Cotswolds.</p>
          </div>
          <div>
            <h3 className="m-text-4">The yard</h3>
            <ul className="m-text" data-8b-items=":scope > li">
              <li>1 Example Yard</li>
              <li>Corsham, Wiltshire SN13 0AA</li>
              <li>Mon–Fri, 7.30–4.30</li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Talk to us</h3>
            <ul data-8b-items=":scope > li">
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441249000000">
                  <span className="m-link__label">01249 000 000</span>
                </a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:yard@bankermark.example">
                  <span className="m-link__label">yard@bankermark.example</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Pages</h3>
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#trades">
                  <span className="m-link__label">Three trades</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#work">
                  <span className="m-link__label">Recent work</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#lettering">
                  <span className="m-link__label">Letter cutting</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#contact">
                  <span className="m-link__label">Book a site visit</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#opening">
                  <span className="m-link__label">Back to the top</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ft-note m-text-4">© 2026 Bankermark Stonemasons Ltd. Registered in England, no. 00000000. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
