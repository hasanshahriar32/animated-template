import type { CSSProperties } from 'react';

/** footer: large wordmark, four links, a note about the studio, copyright with the Design: 8B credit and a back-to-top button */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <p className="m-wordmark footer__word" style={{ '--len': "7" } as CSSProperties} data-8b-motion="strip" data-8b-split="lines">Halyard</p>
      <div className="footer__row">
        <nav className="footer__links m-text" aria-label="Footer">
          <a className="m-link" href="#signals">Signals</a>
          {" "}
          <a className="m-link" href="#sessions">Live sessions</a>
          {" "}
          <a className="m-link" href="#report">Report</a>
          {" "}
          <a className="m-link" href="#contact">Contact</a>
        </nav>
        <div className="footer__legal">
          <p className="m-text">Halyard is an independent influence and communications studio in Bristol. Halyard Ahead is its live series.</p>
          <p className="m-text-4">© 2026 Halyard Studio Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        </div>
        {" "}
        <a className="m-iconbtn footer__top" href="#thesis" aria-label="Back to top">
          <svg className="m-iconbtn__icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
