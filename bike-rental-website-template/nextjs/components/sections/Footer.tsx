/** footer: dark footer with brand, three link columns and two legal lines */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="on-dark">
      <span className="m-rule" />
      {" "}
      <div className="footer__grid">
        <a className="footer__brand" href="#start" aria-label="Kickstand, back to the top">
          <span className="m-text-6"><span className="m-mark-2" aria-hidden="true"><span className="m-mark__plus" /></span>Kickstand</span>
        </a>
        {" "}
        <ul className="footer__col">
          <li className="m-text-4 footer__head">Ride</li>
          <li>
            <a className="m-link-2" href="#fleet">The bikes</a>
          </li>
          <li>
            <a className="m-link-2" href="#routes">Routes</a>
          </li>
          <li>
            <a className="m-link-2" href="#rides">Saturday rides</a>
          </li>
        </ul>
        <ul className="footer__col">
          <li className="m-text-4 footer__head">Hire</li>
          <li>
            <a className="m-link-2" href="#hire">How hire works</a>
          </li>
          <li>
            <a className="m-link-2" href="#prices">Prices</a>
          </li>
          <li>
            <a className="m-link-2" href="#faq">Questions</a>
          </li>
        </ul>
        <ul className="footer__col">
          <li className="m-text-4 footer__head">Follow</li>
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.strava.com/">Strava club</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Newsletter</a>
          </li>
        </ul>
      </div>
      <div className="footer__legal m-text-4">
        <p>© 2026 Kickstand Cycle Hire Ltd · registered in England · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Riders must be 16 or over · assist limited to 15.5 mph by law</p>
      </div>
    </footer>
  );
}
