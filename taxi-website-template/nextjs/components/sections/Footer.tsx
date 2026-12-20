/** footer: red checker band, brand and tagline, three link columns with depot address, and the copyright (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-band" aria-hidden="true">
        <i data-8b-copies="99" />
      </div>
      <div className="ft-grid">
        <div className="ft-col">
          <a className="ft-brand" href="#opening">LANDSIDE</a>
          {" "}
          <p className="m-text-6">Taxis and fixed-fare airport transfers across Melbourne, Tullamarine and Avalon since 2009.</p>
        </div>
        <div className="ft-col">
          <p className="m-text-4">Ride</p>
          <nav className="ft-links" aria-label="Footer">
            <a className="m-link" href="#fares">Fixed fares</a>
            {" "}
            <a className="m-link" href="#meet">Meeting points</a>
            {" "}
            <a className="m-link" href="#fleet">Our cars</a>
            {" "}
            <a className="m-link" href="#regional">Regional trips</a>
          </nav>
        </div>
        <div className="ft-col">
          <p className="m-text-4">Company</p>
          <div className="ft-links">
            <a className="m-link" href="#drivers">Drivers</a>
            {" "}
            <a className="m-link" href="#accounts">Business accounts</a>
            {" "}
            <a className="m-link" href="#faq">Questions</a>
            {" "}
            <a className="m-link" href="#contact">Book a car</a>
          </div>
        </div>
        <div className="ft-col">
          <p className="m-text-4">Depot</p>
          <address className="m-text-6">1 Example Street<br />Melbourne VIC 3000</address>
          <div className="ft-links">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+61300000000">(03) 0000 0000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link" href="mailto:book@landside.example">book@landside.example</a>
          </div>
        </div>
      </div>
      <div className="ft-legal">
        <p className="m-text-6">© 2026 Landside Cars Pty Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-6">Accredited commercial passenger vehicle booking service</p>
      </div>
    </footer>
  );
}
