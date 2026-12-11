import type { CSSProperties } from 'react';

/** footer: footer: two big tile links, three round icon links, a giant melty. wordmark and a copyright line with the Design: 8B credit (animation: scene:melt) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="footer">
      <div className="footer__tiles">
        <a className="footer__tile m-surface-2" href="#club">
          <span className="m-text-4">A pint a month, picked by us</span>
          <span className="m-icon-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
        {" "}
        <a className="footer__tile m-surface-3" href="#questions">
          <span className="m-text-4">Still got a question?</span>
          <span className="m-icon-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
        {" "}
        <div className="footer__social m-surface">
          <a data-8b-placeholder="social" className="m-icon-btn" href="https://www.instagram.com/" aria-label="Melty on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="5" />
              <circle cx="12" cy="12" r="3.6" />
              <path d="M17 7.2h.01" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-icon-btn" href="https://www.tiktok.com/" aria-label="Melty on TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.6 2 4.2 4.5 4.5" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-icon-btn" href="mailto:hello@melty.example" aria-label="Email Melty">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="6" width="17" height="12" rx="2.5" />
              <path d="m4.5 7.5 7.5 6 7.5-6" />
            </svg>
          </a>
        </div>
      </div>
      <p className="footer__mark" style={{ '--len': "6" } as CSSProperties} aria-hidden="true" data-8b-split="chars">melty.</p>
      <p className="footer__legal m-text-5">© 2026 Melty Ice Cream Ltd · 1 Example Street · Scooped by hand from noon · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
