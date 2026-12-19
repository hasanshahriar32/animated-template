/** footer: dark footer: logo, one line, three link columns, address and copyright */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__top">
        <div className="ft__brand">
          <a className="ft__logo" href="#opening" aria-label="CHICANE, back to the top">
            <span className="ft__mark" aria-hidden="true" />
            <span>Chicane</span>
          </a>
          {" "}
          <p className="ft__line m-text-3">Kart circuit in the old tram depot. Arrive, drive, come back faster.</p>
        </div>
        <div className="ft__col">
          <h2 className="m-text-4">Circuit</h2>
          {" "}
          <a className="m-link" href="#corners">Corners</a>
          {" "}
          <a className="m-link" href="#fleet">Karts</a>
          {" "}
          <a className="m-link" href="#racenight">Race night</a>
          {" "}
          <a className="m-link" href="#leaderboard">Leaderboard</a>
        </div>
        <div className="ft__col">
          <h2 className="m-text-4">Book</h2>
          {" "}
          <a className="m-link" href="#prices">Prices</a>
          {" "}
          <a className="m-link" href="#events">Events</a>
          {" "}
          <a className="m-link" href="#academy">Academy</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
        </div>
        <div className="ft__col">
          <h2 className="m-text-4">Follow</h2>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
        </div>
      </div>
      <div className="ft__bottom">
        <address className="ft__address m-text-4">Ordsall Tram Depot, Example Road, Salford M5 0ZZ</address>
        <p className="m-text-4">© 2026 Chicane Karting Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
