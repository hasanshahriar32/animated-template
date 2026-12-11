import type { CSSProperties } from 'react';

/** footer: a giant wordmark, three columns and a base line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <span className="ft__st ft__st--1" data-8b-motion="spin" data-turn="240" aria-hidden="true" style={{ '--spin-rotate-from': "-120deg", '--spin-rotate-to': "120deg" } as CSSProperties}>
        <svg className="m-sticker-3" aria-hidden="true" focusable="false">
          <use href="#st-bolt" />
        </svg>
      </span>
      {" "}
      <p className="m-text-4">
        <a className="ft__word" href="#opening" style={{ '--len': "8" } as CSSProperties}>Highkick</a>
      </p>
      <div className="ft__cols">
        <div>
          <h3 className="m-text-3">Highkick Studio</h3>
          <p className="m-text">Loud, friendly group fitness on the first floor of Calder Mill, 1 Example Street, Leeds. Since 1986.</p>
        </div>
        <div>
          <h3 className="m-text-3">On the floor</h3>
          <ul className="m-text">
            <li>
              <a className="m-link" href="#classes">Classes</a>
            </li>
            <li>
              <a className="m-link" href="#week">Timetable</a>
            </li>
            <li>
              <a className="m-link" href="#rewind">Rewind Fridays</a>
            </li>
            <li>
              <a className="m-link" href="#passes">Passes</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="m-text-3">Say hello</h3>
          <ul className="m-text">
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@highkick.example">hello@highkick.example</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft__base m-text-3">
        <p>© 2026 Highkick Studio Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Made loud in Leeds</p>
      </div>
    </footer>
  );
}
