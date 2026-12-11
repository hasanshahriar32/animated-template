/** footer: wordmark with a short description, three link columns (shop, studio, visit), a red field, and the legal line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__grid">
        <div className="ft__edge" aria-hidden="true" />
        <div className="ft__brand">
          <p className="ft__word m-text-3">TEGEL</p>
          <p className="m-text-4">Wall and floor tiles, bathrooms and fitting, in Belfast since 2014.</p>
        </div>
        <div className="ft__cols" data-8b-motion="bond">
          <div className="ft__col">
            <h2 className="m-text-2">Shop</h2>
            <a className="m-link-2" href="#opening">House tile</a>
            <a className="m-link-2" href="#materials">Materials</a>
            <a className="m-link-2" href="#glazes">Glazes</a>
            <a className="m-link-2" href="#samples">Free samples</a>
          </div>
          <div className="ft__col">
            <h2 className="m-text-2">Studio</h2>
            <a className="m-link-2" href="#bonds">Bonds</a>
            <a className="m-link-2" href="#rooms">Bathrooms</a>
            <a className="m-link-2" href="#service">Setting-out</a>
            <a className="m-link-2" href="#faq">Questions</a>
          </div>
          <div className="ft__col">
            <h2 className="m-text-2">Visit</h2>
            <p className="m-text-4">1 Example Street, Belfast BT1 0ZZ</p>
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+442890000000">028 9000 0000</a>
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@tegel.example">Email us</a>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          </div>
        </div>
        <div className="ft__red" aria-hidden="true">
          <span className="fill" data-8b-motion="field" data-from="top" />
        </div>
        <p className="ft__legal m-text-4">
          <span>© 2026 TEGEL Tiles Ltd, registered in Northern Ireland, NI000000. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <span>Prices per square metre include VAT.</span>
        </p>
      </div>
    </footer>
  );
}
