import type { CSSProperties } from 'react';

/** footer: a near-black panel with the about line, a button, five links, the address and the large wordmark */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__panel m-plot m-surface-4">
        <div className="ft__cols">
          <div className="ft__about">
            <p className="m-text-5">Landscape gardeners for East Sussex. Design, build, planting and aftercare, from a yard in Lewes since 2011.</p>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__icon" aria-hidden="true" />
              <span className="m-btn-2__label">Book a site visit</span>
            </a>
          </div>
          <nav className="ft__nav" aria-label="Footer">
            <a className="m-link-2" href="#principles">Soil first</a>
            {" "}
            <a className="m-link-2" href="#services">How we work</a>
            {" "}
            <a className="m-link-2" href="#gardens">Gardens</a>
            {" "}
            <a className="m-link-2" href="#seasons">Aftercare</a>
            {" "}
            <a className="m-link-2" href="#faq">Questions</a>
          </nav>
          <address className="m-text">
            <span>1 Example Street<br />Lewes BN7 0ZZ</span>
            {" "}
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441273000000">01273 000 000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@loam.example">hello@loam.example</a>
          </address>
        </div>
        <p className="ft__word" style={{ '--len': "4" } as CSSProperties} aria-hidden="true">loam</p>
        <div className="ft__small m-text-4">
          <span>© 2026 loam garden makers Ltd · Registered in England and Wales no. 00000000 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <a className="m-link-2" href="#opening">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
