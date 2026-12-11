import type { CSSProperties } from 'react';

/** footer: dark footer: shop links, showroom address, phone and email, a large wordmark and the copyright line (animation: scene:sign) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-cols">
        <nav aria-label="Footer">
          <h2 className="m-text-3">Shop</h2>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link-2 m-text" href="#collection">The lamps</a>
            </li>
            <li>
              <a className="m-link-2 m-text" href="#rooms">Light by room</a>
            </li>
            <li>
              <a className="m-link-2 m-text" href="#plans">Lighting plans</a>
            </li>
            <li>
              <a className="m-link-2 m-text" href="#try">Borrow a lamp</a>
            </li>
            <li>
              <a className="m-link-2 m-text" href="#repairs">Repairs</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="m-text-3">Showroom</h2>
          <p className="m-text">1 Example Street, Glasgow G00 0AA<br />Tuesday to Sunday, Thursdays until 21:00</p>
        </div>
        <div>
          <h2 className="m-text-3">Ask us</h2>
          <p className="ft-reach m-text">
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441410000000">0141 000 0000</a>
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@glim.example">hello@glim.example</a>
          </p>
        </div>
      </div>
      <p className="ft-mark" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">Glim.</p>
      <div className="ft-meta m-text-3">
        <span>© 2026 Glim Lighting Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <a className="m-link-2" href="#opening">Back to the top ↑</a>
      </div>
    </footer>
  );
}
