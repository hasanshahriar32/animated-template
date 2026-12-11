import type { CSSProperties } from 'react';

/** footer: wordmark, tagline, five links, three social links, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <a className="ft-logo" href="#process" aria-label="SCRAWL, back to top">
        <span className="m-text-3">Scrawl</span>
        <span data-8b-motion="scrawl" data-8b-enter="85.9%" style={{ '--scrawl-len': "117px" } as CSSProperties}>
          <svg viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 6c18-4 30 3 48 0s34-4 66 1" />
          </svg>
        </span>
      </a>
      {" "}
      <p className="m-text-6">Drawn by people. Worn by people.</p>
      <nav aria-label="Footer">
        <a className="m-link" href="#heavy">
          <span className="m-link__label">Shop</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
        {" "}
        <a className="m-link" href="#drops">
          <span className="m-link__label">Drops</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
        {" "}
        <a className="m-link" href="#crew">
          <span className="m-link__label">Crew</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
        {" "}
        <a className="m-link" href="#faq">
          <span className="m-link__label">Help</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
        {" "}
        <a className="m-link" href="#contact">
          <span className="m-link__label">Studio</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
      </nav>
      <div className="ft-social">
        <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">
          <span className="m-link__label">Instagram</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
        {" "}
        <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">
          <span className="m-link__label">TikTok</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
        {" "}
        <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">
          <span className="m-link__label">YouTube</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
      </div>
      <p className="ft-copy m-text-5">© 2026 SCRAWL. All rights reserved. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
