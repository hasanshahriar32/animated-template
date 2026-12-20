/** footer: deep green footer with logo, tagline, social icons, three link columns and the copyright */
export default function Footer() {
  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft__top" data-8b-motion="rise" data-8b-enter="86%" data-8b-items="">
        <div className="ft__brand">
          <a className="ft__logo" href="#opening" aria-label="Larchmoor Garden Centre, back to the top">
            <span className="ft__mark">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21v-9" />
                <path d="M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z" />
                <path d="M12 14.5c0-3-2.4-5-5.6-5 0 3 2.4 5 5.6 5Z" />
              </svg>
            </span>
            <span className="ft__word">Larchmoor</span>
          </a>
          {" "}
          <p className="ft__tag">Grow something good this year.</p>
          <div className="ft__social">
            <a data-8b-placeholder="social" className="m-icon-btn" href="https://www.instagram.com/" aria-label="Larchmoor on Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="5" />
                <circle cx="12" cy="12" r="3.6" />
                <path d="M16.6 7.4h.01" />
              </svg>
            </a>
            {" "}
            <a data-8b-placeholder="social" className="m-icon-btn" href="https://www.facebook.com/" aria-label="Larchmoor on Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.5 8H16V5h-2a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.2l.6-3H13V9.2c0-.7.4-1.2 1.5-1.2Z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="ft__col">
          <h2 className="m-text-7">Explore</h2>
          <ul className="m-text">
            <li>
              <a className="m-link" href="#departments">Departments</a>
            </li>
            <li>
              <a className="m-link" href="#grown">Grown here</a>
            </li>
            <li>
              <a className="m-link" href="#seasons">Seasons</a>
            </li>
            <li>
              <a className="m-link" href="#workshops">Workshops</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h2 className="m-text-7">Services</h2>
          <ul className="m-text">
            <li>
              <a className="m-link" href="#clinic">Plant clinic</a>
            </li>
            <li>
              <a className="m-link" href="#cafe">Potting Shed Café</a>
            </li>
            <li>
              <a className="m-link" href="#delivery">Delivery and planting</a>
            </li>
            <li>
              <a className="m-link" href="#club">Growers' Club</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h2 className="m-text-7">Visit</h2>
          <p className="m-text">Old Mill Lane<br />Larchmoor LM4 0ZZ</p>
          <ul className="m-text">
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441632000000">01632 000 000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@larchmoor.example">Email the shop</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft__bottom m-text-5">
        <p>© 2026 Larchmoor Garden Centre Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Open every day from 9, Sundays from 10</p>
      </div>
    </footer>
  );
}
