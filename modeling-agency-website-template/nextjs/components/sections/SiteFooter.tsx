import type { CSSProperties } from 'react';

/** footer: black footer: one line about the agency, three link columns, social pills, a hairline, a large wordmark and the base line */
export default function SiteFooter() {
  return (
    <footer id="site-footer" data-8b-section="footer">
      <div className="ft-cols">
        <div>
          <p className="m-text ft-lead">A scouting and development agency for new faces. London, since 2016.</p>
        </div>
        <div>
          <h2 className="m-text-4">Agency</h2>
          <ul className="ft-links">
            <li>
              <a className="m-link" href="#method">About</a>
            </li>
            <li>
              <a className="m-link" href="#board">Our faces</a>
            </li>
            <li>
              <a className="m-link" href="#shows">Shows</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-4">Studio</h2>
          <ul className="ft-links">
            <li>
              <a className="m-link" href="#open-call">Open call</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Apply</a>
            </li>
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:scouting@spotted.example">scouting@spotted.example</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-4">Follow</h2>
          <ul className="ft-social">
            <li>
              <a data-8b-placeholder="social" className="m-btn-3" href="https://www.youtube.com/">YouTube</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-btn-3" href="https://www.tiktok.com/">TikTok</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-btn-3" href="https://www.instagram.com/">Instagram</a>
            </li>
          </ul>
        </div>
      </div>
      {" "}
      <span className="m-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
      {" "}
      <p className="ft-mark" style={{ '--len': "11" } as CSSProperties} aria-hidden="true">SpottedMGMT</p>
      <div className="ft-base">
        <span>© 2026 Spotted Management Ltd. Registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <span>Studio 4, 1 Example Street, London E1 0AA</span>
      </div>
    </footer>
  );
}
