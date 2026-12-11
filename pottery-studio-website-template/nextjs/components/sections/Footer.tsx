import type { CSSProperties } from 'react';

/** footer: a huge lowercase wordmark, address and hours, page links and follow links */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="ft-mark m-text-2" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">fettle</p>
      <div className="ft-cols">
        <div className="ft-col">
          <p className="m-text-4">Studio</p>
          <p className="m-text">1 Example Street<br />Sheffield S1 0ZZ</p>
        </div>
        <div className="ft-col">
          <p className="m-text-4">Open</p>
          <p className="m-text">Tue–Fri 10:00–21:00<br />Sat–Sun 10:00–17:00</p>
        </div>
        <div className="ft-col">
          <p className="m-text-4">Pages</p>
          {" "}
          <a className="m-link" href="#commissions">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Commissions</span>
          </a>
          {" "}
          <a className="m-link" href="#classes">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Classes</span>
          </a>
          {" "}
          <a className="m-link" href="#shop">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Shop</span>
          </a>
        </div>
        <div className="ft-col">
          <p className="m-text-4">Follow</p>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Instagram</span>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">Newsletter</span>
          </a>
        </div>
      </div>
      <div className="ft-base">
        <span>© 2026 Fettle Pottery Studio Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <a className="m-link" href="#opening">
          <span className="m-link__plus" aria-hidden="true">+</span>
          <span className="m-link__label">Back to top</span>
        </a>
      </div>
    </footer>
  );
}
