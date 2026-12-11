import type { CSSProperties } from 'react';

/** footer: dark footer: one-line description, five links, address, phone, email, a drawn rule, the wordmark filling the width, copyright with the Design: 8B credit, Gas Safe number and Book a visit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__top">
        <p className="ft__lead m-text-6">Ferrule Plumbing &amp; Heating. Gas Safe engineers for Sheffield and South Yorkshire since 2011.</p>
        <ul className="ft__links m-text" data-8b-items=":scope > li">
          <li>
            <a className="m-link" href="#services">Services</a>
          </li>
          <li>
            <a className="m-link" href="#prices">Prices</a>
          </li>
          <li>
            <a className="m-link" href="#visit">How a visit goes</a>
          </li>
          <li>
            <a className="m-link" href="#work">Recent work</a>
          </li>
          <li>
            <a className="m-link" href="#faq">Questions</a>
          </li>
        </ul>
        <address className="ft__addr m-text">
          <span>1 Example Street<br />Sheffield S3 0ZZ</span>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@ferrule.example">hello@ferrule.example</a>
        </address>
      </div>
      <div className="ft__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
      <p className="ft__mark m-text-2" aria-label="Ferrule">
        <span style={{ '--len': "7" } as CSSProperties}>Ferrule</span>
      </p>
      <div className="ft__base m-text-4">
        <span>© 2026 Ferrule Plumbing &amp; Heating Ltd. Registered in England, no. 00000000. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        {" "}
        <span>Gas Safe register 000000</span>
        {" "}
        <a className="m-link" href="#contact">Book a visit</a>
      </div>
    </footer>
  );
}
