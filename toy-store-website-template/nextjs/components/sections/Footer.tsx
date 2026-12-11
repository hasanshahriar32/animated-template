import type { CSSProperties } from 'react';

/** footer: full-width wordmark with a wavy ribbon, five links and the copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-in u-wrap">
        <p className="ft-word" style={{ '--len': "8" } as CSSProperties}>squiggle</p>
        {" "}
        <svg className="ft-ribbon" data-8b-motion="wiggle" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" style={{ '--wiggle-stroke-dashoffset-from': "1238px", '--wiggle-stroke-dasharray-from': "1237.63px", '--wiggle-stroke-dasharray-to': "1237.63px" } as CSSProperties}>
          <path d="M12 64C120 4 200 4 300 60S480 118 590 62 780 6 890 60 1080 116 1188 52" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {" "}
        <div className="ft-row">
          <nav aria-label="Footer">
            <ul className="ft-links" data-8b-items=":scope > li">
              <li>
                <a className="m-link-2" href="#shelves">Shelves</a>
              </li>
              <li>
                <a className="m-link-2" href="#hospital">Toy hospital</a>
              </li>
              <li>
                <a className="m-link-2" href="#swap">Swap box</a>
              </li>
              <li>
                <a className="m-link-2" href="#gifts">Birthday lists</a>
              </li>
              <li>
                <a className="m-link-2" href="#faq">Questions</a>
              </li>
            </ul>
          </nav>
          <p className="m-text-5">© 2026 Squiggle Toys Ltd · 1 Example Street, Brighton BN1 0ZZ · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        </div>
      </div>
    </footer>
  );
}
