import type { CSSProperties } from 'react';

/** footer: wordmark, studio address, contact links and the copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__main l-grid">
        <p className="footer__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Aubade</p>
        <div className="footer__col m-text-2">
          <h2 className="m-text-5">Studio</h2>
          <p>The Glasshouse Rooms<br />1 Example Street, Bath BA1 0ZZ</p>
          <p>Visits by appointment, Tuesday to Friday</p>
        </div>
        <div className="footer__col m-text-2">
          <h2 className="m-text-5">Write or call</h2>
          {" "}
          <a data-8b-placeholder="email" href="mailto:hello@aubade.example">hello@aubade.example</a>
          {" "}
          <a data-8b-placeholder="phone" href="tel:+441220000000">+44 1220 000 000</a>
          {" "}
          <a data-8b-placeholder="social" href="https://www.instagram.com/" rel="noopener">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" href="https://www.pinterest.com/" rel="noopener">Pinterest</a>
        </div>
      </div>
      <div className="footer__base m-text-2">
        <span>© 2026 Aubade Weddings Ltd. Planned in Bath. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        {" "}
        <a className="m-link" href="#opening">
          <span className="m-link__label">Back to the top</span>
          <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
