import type { CSSProperties } from 'react';

/** footer: large wordmark, four link columns and a charity line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="l-grid">
      <p className="ft-word m-text-3" style={{ '--len': "9" } as CSSProperties} aria-hidden="true">Wrenfield<span className="m-stroke" data-8b-motion="stroke" /></p>
      <div className="ft-cols">
        <div>
          <h3 className="m-text-2">Visit</h3>
          <ul className="m-text">
            <li>1 Example Street, Kingsbridge KB1 0ZZ</li>
            <li>Tuesday to Sunday, 10:00–17:30</li>
            <li>Free entry</li>
          </ul>
        </div>
        <div>
          <h3 className="m-text-2">Explore</h3>
          <ul className="m-text">
            <li>
              <a href="#halls">Six halls</a>
            </li>
            <li>
              <a href="#exhibition">The Colour of Flight</a>
            </li>
            <li>
              <a href="#drawers">Drawer tours</a>
            </li>
            <li>
              <a href="#learn">Schools and families</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="m-text-2">Support</h3>
          <ul className="m-text">
            <li>
              <a href="#support">Membership</a>
            </li>
            <li>
              <a href="#support">Adopt a specimen</a>
            </li>
            <li>
              <a href="#contact">Volunteer</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="m-text-2">Contact</h3>
          <ul className="m-text">
            <li>
              <a data-8b-placeholder="phone" href="tel:+441632000000">+44 1632 000 000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" href="mailto:hello@wrenfield.example">hello@wrenfield.example</a>
            </li>
            <li>
              <a data-8b-placeholder="social" href="https://www.instagram.com/">Instagram</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft-base m-text">
        <p>Wrenfield Museum of Natural History, registered charity 0000000. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>
          <a href="#opening">Back to the top</a>
        </p>
      </div>
    </footer>
  );
}
