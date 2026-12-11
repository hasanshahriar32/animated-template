/** footer: a row with two links, the three-bar mark and wordmark, two links, then the school's address and three social buttons */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="foot-top">
          <ul className="foot-links">
            <li>
              <a className="m-link" href="#languages">Languages</a>
            </li>
            <li>
              <a className="m-link" href="#levels">Levels</a>
            </li>
          </ul>
          {" "}
          <a className="foot-logo" href="#languages" aria-label="Saylo, back to the top">
            <span className="foot-logo__mark" aria-hidden="true" data-8b-motion="pop" data-8b-enter="92%">
              <i />
              <i />
              <i />
            </span>
            <span className="foot-logo__word">Saylo</span>
          </a>
          {" "}
          <ul className="foot-links foot-links--end">
            <li>
              <a className="m-link" href="#prices">Prices</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div className="foot-bottom">
          <p className="m-text-7">Saylo Language School, 1 Example Street, Leeds LS1 0AA · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul className="foot-social">
            <li>
              <a data-8b-placeholder="social" className="m-btn-3" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-btn-3" href="https://www.facebook.com/">Facebook</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-btn-3" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
