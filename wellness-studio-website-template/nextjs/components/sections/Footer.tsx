import type { CSSProperties } from 'react';

/** footer: giant wordmark, four link columns, social icons and a legal line with the Design: 8B credit (animation: scene:exhale) */
export default function Footer() {
  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft-head">
        <p className="ft-mark m-text-3" style={{ '--len': "5" } as CSSProperties}>SENTI</p>
      </div>
      <div className="ft-cols">
        <div className="m-surface ft-col">
          <h2 className="m-text-4">Studio</h2>
          <p className="m-text-5">Emotional fitness classes, online and in a small room with big windows.</p>
        </div>
        <nav className="m-surface ft-col" aria-label="Footer">
          <h2 className="m-text-4">Pages</h2>
          {" "}
          <a className="m-link m-text-5" href="#course">Six-week course</a>
          {" "}
          <a className="m-link m-text-5" href="#live">Live calendar</a>
          {" "}
          <a className="m-link m-text-5" href="#teams">For teams</a>
          {" "}
          <a className="m-link m-text-5" href="#journal">The journal</a>
        </nav>
        <div className="m-surface ft-col">
          <h2 className="m-text-4">Contact</h2>
          {" "}
          <a data-8b-placeholder="email" className="m-link m-text-5" href="mailto:hello@senti.example">hello@senti.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text-5" href="tel:+15550000000">+1 555 000 0000</a>
          {" "}
          <p className="m-text-5">1 Example Street, Studio 3</p>
        </div>
        <div className="m-surface ft-col">
          <h2 className="m-text-4">Follow</h2>
          <ul className="ft-social" data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-icon-btn" href="https://instagram.com/" aria-label="SENTI on Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M17.2 6.6v.4" />
                </svg>
              </a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-icon-btn" href="https://tiktok.com/" aria-label="SENTI on TikTok">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 3.5v11.3a3.8 3.8 0 1 1-3.4-3.8" />
                  <path d="M14 3.5c.6 2.6 2.4 4.3 5 4.5" />
                </svg>
              </a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-icon-btn" href="https://youtube.com/" aria-label="SENTI on YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
                  <path d="M10 9.3v5.4l4.6-2.7z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft-legal">
        <p className="m-text-5">© 2026 SENTI Studio · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a>. Emotional fitness is training, not therapy: in a crisis, call your local emergency number.</p>
        <p className="m-text-5">
          <a className="m-link" href="#opening">Back to the top</a>
        </p>
      </div>
    </footer>
  );
}
