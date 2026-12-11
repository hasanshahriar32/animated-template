import type { CSSProperties } from 'react';

/** footer: dark footer: four tiles that lock into the logo mark, a closing line, link columns, a large wordmark and the copyright with the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" data-ground="dark">
      <div className="ft-mark" aria-hidden="true" data-8b-items=":scope > .ft-tile" data-8b-fixed="4">
        <span className="ft-tile" data-dx="-90" data-dy="-60" data-r="-90" style={{ '--footer-span-ft-tile-translate-from': "-90px", '--footer-span-ft-tile-translate-from-2': "-60px" } as CSSProperties}>
          <svg viewBox="0 0 40 40">
            <rect x="7" y="8" width="26" height="6" rx="1" />
            <rect x="7" y="17" width="26" height="6" rx="1" />
            <rect x="7" y="26" width="26" height="6" rx="1" />
          </svg>
        </span>
        {" "}
        <span className="ft-tile" data-dx="90" data-dy="-70" data-r="90" style={{ '--footer-span-ft-tile-translate-from': "90px", '--footer-span-ft-tile-translate-from-2': "-70px" } as CSSProperties}>
          <svg viewBox="0 0 40 40">
            <path d="M5 23 20 9l15 14v9L20 18 5 32Z" />
          </svg>
        </span>
        {" "}
        <span className="ft-tile" data-dx="-100" data-dy="60" data-r="90" style={{ '--footer-span-ft-tile-translate-from': "-100px", '--footer-span-ft-tile-translate-from-2': "60px" } as CSSProperties}>
          <svg viewBox="0 0 40 40">
            <path d="M20 6a14 14 0 1 1 0 28 14 14 0 0 1 0-28Zm0 7a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" />
          </svg>
        </span>
        {" "}
        <span className="ft-tile" data-dx="100" data-dy="70" data-r="-90" style={{ '--footer-span-ft-tile-translate-from': "100px", '--footer-span-ft-tile-translate-from-2': "70px" } as CSSProperties}>
          <svg viewBox="0 0 40 40">
            <path d="M7 7v26h26A26 26 0 0 0 7 7Z" />
          </svg>
        </span>
      </div>
      <div className="ft-panel">
        <div className="ft-cols">
          <div>
            <h2 className="m-text-3">We build the room you keep sketching.</h2>
          </div>
          <div>
            <h3 className="m-note">The page</h3>
            <ul className="m-text-5" data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#method">Method</a>
              </li>
              <li>
                <a className="m-link" href="#rooms">Rooms</a>
              </li>
              <li>
                <a className="m-link" href="#pricing">Pricing</a>
              </li>
              <li>
                <a className="m-link" href="#projects">Projects</a>
              </li>
              <li>
                <a className="m-link" href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-note">Talk to us</h3>
            <ul className="m-text-5" data-8b-items=":scope > li">
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@squarefoot.example">hello@squarefoot.example</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Book a site visit</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-note">Follow the diary</h3>
            <ul className="m-text-5" data-8b-items=":scope > li">
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/">Facebook</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ft-word" style={{ '--len': "10" } as CSSProperties} aria-hidden="true">squarefoot</p>
        <div className="ft-legal m-text-5">
          <p>© 2026 Squarefoot Renovations Ltd · Manchester · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#footer">Privacy</a>
            </li>
            <li>
              <a className="m-link" href="#footer">Terms</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
