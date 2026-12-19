import type { CSSProperties } from 'react';

/** footer: black footer: six links, company address, phone, email, a large wordmark, copyright, legal and social links (animation: scene:plumb) */
export default function Footer() {
  return (
    <footer id="footer" className="m-surface-3 is-dark" data-8b-section="footer">
      <div className="ft-top">
        <ul className="ft-links" data-8b-items="">
          <li>
            <a className="m-link" href="#services">What we put up</a>
          </li>
          <li>
            <a className="m-link" href="#process">Survey to strike</a>
          </li>
          <li>
            <a className="m-link" href="#projects">Recent jobs</a>
          </li>
          <li>
            <a className="m-link" href="#inspections">Inspections</a>
          </li>
          <li>
            <a className="m-link" href="#crew">Our crews</a>
          </li>
          <li>
            <a className="m-link" href="#contact">Book a survey</a>
          </li>
        </ul>
        <div className="ft-yard m-text-7">
          <p><strong>Baylift Scaffolding Ltd</strong><br />1 Example Road<br />Stourton, Leeds LS10 0ZZ</p>
          <p>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
            <br />
            <a data-8b-placeholder="email" className="m-link" href="mailto:survey@baylift.example">survey@baylift.example</a>
          </p>
        </div>
      </div>
      <p className="ft-mark" style={{ '--len': "7" } as CSSProperties}>
        <span className="ft-word" data-8b-split="chars">BAYLIFT</span>
        <span className="ft-dot" aria-hidden="true" />
      </p>
      <div className="ft-bottom m-text-6">
        <p>© 2026 Baylift Scaffolding Ltd · Registered in England and Wales · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <ul>
          <li>
            <a className="m-link" href="#footer">Privacy</a>
          </li>
          <li>
            <a className="m-link" href="#footer">Terms of hire</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
