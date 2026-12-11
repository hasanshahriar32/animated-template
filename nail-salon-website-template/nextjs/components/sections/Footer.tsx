import type { CSSProperties } from 'react';

/** footer: dark footer: large wordmark filling the width, studio name with address and hours, section links, phone, email and Instagram, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer className="footer" id="footer" data-8b-section="footer">
      <div className="wrap">
        <p className="footer__mark" style={{ '--len': "5" } as CSSProperties} data-8b-motion="rise" data-8b-split="lines">Glaze</p>
        <div className="footer__grid">
          <div>
            <p className="m-text-5">Glaze nail studio</p>
            <p className="m-text">1 Example Street, London E8 0AA</p>
            <p className="m-text">Tuesday to Saturday 10–20, Sunday 11–17</p>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <a className="m-link-2" href="#finishes">Finishes</a>
            {" "}
            <a className="m-link-2" href="#layers">Layers</a>
            {" "}
            <a className="m-link-2" href="#studio">Studio</a>
            {" "}
            <a className="m-link-2" href="#prices">Prices</a>
            {" "}
            <a className="m-link-2" href="#visit">Visit</a>
          </nav>
          <div className="footer__links">
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+442000000000">+44 20 0000 0000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@glaze.example">hello@glaze.example</a>
            {" "}
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          </div>
        </div>
        <div className="footer__base m-text-3">
          <span>© 2026 Glaze nail studio · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <a className="m-link-2" href="#opening">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
