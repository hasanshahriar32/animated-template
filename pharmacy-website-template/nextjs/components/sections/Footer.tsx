import type { CSSProperties } from 'react';

/** footer: footer with a large HALE wordmark, shop name and address, phone, five links, email and a legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <span className="footer__word" style={{ '--len': "4" } as CSSProperties} aria-hidden="true">HALE</span>
      {" "}
      <div className="footer__grid">
        <div className="footer__links">
          <p className="m-text">Hale Pharmacy<br />1 Example Street, Leeds LS0 0AA</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link footer__phone" href="tel:+441130000000">0113 000 0000</a>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <a className="m-link" href="#packs">Repeats</a>
          {" "}
          <a className="m-link" href="#clinic">Clinic</a>
          {" "}
          <a className="m-link" href="#shop">Shop</a>
        </nav>
        <div className="footer__links">
          <a className="m-link" href="#people">People</a>
          {" "}
          <a className="m-link" href="#contact">Visit</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:counter@hale.example">counter@hale.example</a>
        </div>
      </div>
      <div className="footer__legal">
        <p className="m-text-5">© 2026 Hale Pharmacy Ltd · Registered pharmacy · Superintendent pharmacist Nadia Okafor · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-5">Owned by its pharmacists since 1987</p>
      </div>
    </footer>
  );
}
