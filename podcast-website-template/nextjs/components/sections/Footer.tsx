import type { CSSProperties } from 'react';

/** footer: footer: seven links, two social links, a drawn loop with a large wordmark, copyright with the Design: 8B credit and a privacy link */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-top">
        <nav className="ft-links" aria-label="Footer">
          <a href="#plus">Plus</a>
          {" "}
          <a href="#shows">Shows</a>
          {" "}
          <a href="#authors">Authors</a>
          {" "}
          <a href="#studio">Studio</a>
          {" "}
          <a href="#live">Live</a>
          {" "}
          <a href="#faq">Questions</a>
          {" "}
          <a href="#contact">Contact</a>
        </nav>
        <div className="ft-social">
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">
            <span className="m-link__label">Instagram</span>
            <span className="m-link__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">
            <span className="m-link__label">YouTube</span>
            <span className="m-link__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="ft-mark">
        <svg className="ft-loop" viewBox="0 0 400 200" data-8b-motion="draw" aria-hidden="true">
          <path pathLength="1" d="M10 170C90 180 200 140 220 80c12-38-30-62-54-36-26 28 4 82 70 86 60 4 120-30 154-84" />
        </svg>
        {" "}
        <p className="ft-word" style={{ '--len': "6" } as CSSProperties}>gabble</p>
      </div>
      <div className="ft-bottom">
        <p className="m-text-5">© 2026 Gabble. Podcasts by curious people. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="/privacy">
          <span className="m-link__label">Privacy</span>
          <span className="m-link__disc" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
      </div>
    </footer>
  );
}
