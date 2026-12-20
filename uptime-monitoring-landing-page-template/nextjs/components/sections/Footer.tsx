import type { CSSProperties } from 'react';

/** footer: logo, one line, three link columns, office address, legal links and a full-width wordmark (animation: scene:footer) */
export default function Footer() {
  return (
    <footer className="footer" id="footer" data-8b-section="footer">
      <div className="u-wrap">
        <div className="ft-top">
          <div className="ft-brand">
            <a className="ft-logo" href="#opening" aria-label="Quietpage, back to top">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
                <path d="M16 4a12 12 0 1 1-11.3 8" />
                <circle cx="16" cy="16" r="3.5" fill="currentColor" stroke="none" />
              </svg>
              <span style={{ '--len': "9" } as CSSProperties} data-8b-copies="1" data-8b-split="chars">Quietpage</span>
            </a>
            {" "}
            <p className="ft-note">Uptime checks, on-call and status pages for software teams of two to twenty.</p>
          </div>
          <div className="ft-col">
            <h2 className="m-text-3">Product</h2>
            <ul data-8b-items="">
              <li>
                <a href="#monitors">Monitor types</a>
              </li>
              <li>
                <a href="#oncall">On-call rotas</a>
              </li>
              <li>
                <a href="#status">Status pages</a>
              </li>
              <li>
                <a href="#integrations">Integrations</a>
              </li>
            </ul>
          </div>
          <div className="ft-col">
            <h2 className="m-text-3">Company</h2>
            <ul data-8b-items="">
              <li>
                <a href="#stories">Customers</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
              <li>
                <a href="#faq">Security &amp; data</a>
              </li>
              <li>
                <a href="#setup">Getting started</a>
              </li>
            </ul>
          </div>
          <div className="ft-col">
            <h2 className="m-text-3">Office</h2>
            <address className="ft-address">Quietpage ApS<br />1 Example Street<br />0000 Copenhagen, Denmark</address>
          </div>
        </div>
        <div className="ft-bottom">
          <p>© 2026 Quietpage ApS · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul className="ft-legal" data-8b-items="">
            <li>
              <a href="#contact">Privacy</a>
            </li>
            <li>
              <a href="#contact">Terms</a>
            </li>
            <li>
              <a href="#contact">Data processing</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
