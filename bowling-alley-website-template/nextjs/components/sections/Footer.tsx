import type { CSSProperties } from 'react';

/** footer: the wordmark across the width, a Book now stamp, five links and the credit line (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-panel">
        <p className="m-text ft-word" style={{ '--len': "7" } as CSSProperties}>Pinfall</p>
        <div className="ft-stamp">
          <a className="m-stamp" href="#contact" data-8b-motion="stamp" style={{ '--stamp-delay': "0s" } as CSSProperties}>
            <svg className="m-stamp__seal" viewBox="0 0 120 120" aria-hidden="true">
              <path d="M110.0 60.0Q119.4 68.5 108.0 74.1Q114.6 84.9 102.1 87.0Q105.3 99.3 92.7 97.8Q92.4 110.5 80.8 105.5Q76.9 117.6 67.1 109.5Q60.0 120.0 52.9 109.5Q43.1 117.6 39.2 105.5Q27.6 110.5 27.3 97.8Q14.7 99.3 17.9 87.0Q5.4 84.9 12.0 74.1Q0.6 68.5 10.0 60.0Q0.6 51.5 12.0 45.9Q5.4 35.1 17.9 33.0Q14.7 20.7 27.3 22.2Q27.6 9.5 39.2 14.5Q43.1 2.4 52.9 10.5Q60.0 0.0 67.1 10.5Q76.9 2.4 80.8 14.5Q92.4 9.5 92.7 22.2Q105.3 20.7 102.1 33.0Q114.6 35.1 108.0 45.9Q119.4 51.5 110.0 60.0Z" />
              <circle cx="60" cy="60" r="41" />
            </svg>
            <span className="m-stamp__label">Book now</span>
          </a>
        </div>
        <div className="ft-row">
          <nav className="ft-links" aria-label="Footer">
            <a href="#leagues">Leagues</a>
            {" "}
            <a href="#kitchen">Kitchen</a>
            {" "}
            <a href="#glow">Glow Fridays</a>
            {" "}
            <a href="#parties">Parties</a>
            {" "}
            <a href="#contact">Contact</a>
          </nav>
          {" "}
          <a className="m-text-4 m-link" href="#roof">Back to the top</a>
        </div>
        <div className="ft-small">
          <p className="m-text-4">© 2026 Pinfall Lanes · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p className="m-text-4">Over-18s only after 9pm on Fridays</p>
        </div>
      </div>
    </footer>
  );
}
