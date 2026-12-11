import type { CSSProperties } from 'react';

/** footer: dot row, call to action, page links, contacts, a furrow rule, the wordmark across the width and small print */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-top">
        <div className="ft-say">
          <div className="m-phase ft-dots" data-8b-motion="phase" data-8b-items=":scope > i" aria-hidden="true">
            <i style={{ '--p': ".12" } as CSSProperties} />
            <i style={{ '--p': ".24" } as CSSProperties} />
            <i style={{ '--p': ".38" } as CSSProperties} />
            <i style={{ '--p': ".52" } as CSSProperties} />
            <i style={{ '--p': ".66" } as CSSProperties} />
            <i style={{ '--p': ".8" } as CSSProperties} />
            <i style={{ '--p': ".93" } as CSSProperties} />
            <i style={{ '--p': "1" } as CSSProperties} />
          </div>
          <p className="m-text-5">Organic veg from the rows to your step, the same day. Order by Sunday midnight for this week's box.</p>
          <div>
            <a className="m-btn" href="#boxes">
              <span className="m-btn__label">Start a box</span>
              <svg className="m-btn__star" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-19" width="200" height="38" />
                  <rect x="-100" y="-19" width="200" height="38" transform="rotate(60)" />
                  <rect x="-100" y="-19" width="200" height="38" transform="rotate(120)" />
                </g>
              </svg>
            </a>
          </div>
        </div>
        <nav className="ft-col" aria-label="Footer">
          <h2 className="m-text-4">On this page</h2>
          {" "}
          <a className="m-link-2" href="#box">The box</a>
          {" "}
          <a className="m-link-2" href="#growers">Growers</a>
          {" "}
          <a className="m-link-2" href="#day">The day</a>
          {" "}
          <a className="m-link-2" href="#promises">Promises</a>
          {" "}
          <a className="m-link-2" href="#boxes">Prices</a>
          {" "}
          <a className="m-link-2" href="#faq">FAQ</a>
        </nav>
        <div className="ft-col">
          <h2 className="m-text-4">Get in touch</h2>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@furrow.example">hello@furrow.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441580000000">01580 000 000</a>
          {" "}
          <a className="m-link-2" href="#contact">Check your postcode</a>
          {" "}
          <p className="m-text">1 Example Street, Cranbrook TN17 0ZZ</p>
        </div>
      </div>
      {" "}
      <span className="ft-rule" data-8b-motion="furrow" aria-hidden="true" data-8b-enter="92%" />
      {" "}
      <p className="ft-mark" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">FURROW</p>
      <div className="ft-small m-text-4">
        <p>© 2026 Furrow Growers Ltd. Registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Certified organic produce from certified farms.</p>
      </div>
    </footer>
  );
}
