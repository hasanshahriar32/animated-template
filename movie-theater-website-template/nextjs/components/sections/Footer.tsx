import type { CSSProperties } from 'react';

/** footer: dark footer: six links, address and phone, a pill row of Instagram, Letterboxd, YouTube and Newsletter, a wide wordmark, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="m-perf footer__perf" aria-hidden="true">
        <i className="m-perf__track" />
      </div>
      <div className="footer__cols">
        <nav className="footer__nav" aria-label="Footer">
          <a className="m-link-2" href="#programme">Programme</a>
          {" "}
          <a className="m-link-2" href="#booth">On film</a>
          {" "}
          <a className="m-link-2" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link-2" href="#membership">Membership</a>
          {" "}
          <a className="m-link-2" href="#seasons">Seasons</a>
          {" "}
          <a className="m-link-2" href="#visit">Visit</a>
        </nav>
        <p className="footer__address m-text-5">1 Example Street, Leith, Edinburgh EH6 0ZZ<br /><a data-8b-placeholder="phone" className="m-link-2" href="tel:+441310000000">+44 131 000 0000</a></p>
        <ul className="m-pillrow footer__social" data-8b-items=":scope > .m-pillrow__item">
          <li className="m-pillrow__item m-text-6">
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li className="m-pillrow__sep" aria-hidden="true">//</li>
          <li className="m-pillrow__item m-text-6">
            <a className="m-link-2" href="https://letterboxd.com/">Letterboxd</a>
          </li>
          <li className="m-pillrow__sep" aria-hidden="true">//</li>
          <li className="m-pillrow__item m-text-6">
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/">YouTube</a>
          </li>
          <li className="m-pillrow__sep" aria-hidden="true">//</li>
          <li className="m-pillrow__item m-text-6">
            <a className="m-link-2" href="#visit">Newsletter</a>
          </li>
        </ul>
      </div>
      <p className="footer__word" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">Halide</p>
      <div className="footer__small m-text-5">
        <p>© 2026 Halide Picturehouse Ltd. An independent cinema since 1938. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link-2" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
