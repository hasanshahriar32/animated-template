/** footer: company name, three link columns, a slow band of the closing line and two photos, copyright and the Design: 8B credit (animation: scene:footer-marquee) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="foot-top">
        <div className="foot-brand">
          <p className="m-text-6">Tumbli Ltd</p>
          <p className="m-text foot-note">Children's playwear made in small runs, mended for free and passed on.</p>
        </div>
        <nav className="foot-col" aria-labelledby="foot-shop">
          <h2 id="foot-shop" className="m-text-4">Shop</h2>
          <a className="m-link" href="#drop">New pieces</a>
          <a className="m-link" href="#bundles">Starter boxes</a>
          <a className="m-link" href="#sizes">Size guide</a>
        </nav>
        <nav className="foot-col" aria-labelledby="foot-help">
          <h2 id="foot-help" className="m-text-4">Help</h2>
          <a className="m-link" href="#faq">Delivery and returns</a>
          <a className="m-link" href="#mending">Free repairs</a>
          <a className="m-link" href="#faq">Gift cards</a>
        </nav>
        <nav className="foot-col" aria-labelledby="foot-visit">
          <h2 id="foot-visit" className="m-text-4">Visit</h2>
          <a className="m-link" href="#visit">Opening hours</a>
          <a className="m-link" href="#contact">Write to us</a>
          <a className="m-link" href="#reviews">What parents say</a>
        </nav>
      </div>
      <div className="foot-marquee">
        <div className="foot-track">
          <div className="foot-group" data-8b-copies="1">
            <p className="m-text-2 foot-line">Play hard, pass it on</p>
            <div className="m-capsule-2 foot-photo">
              <img src="https://images.unsplash.com/photo-1642379831634-1eb6a4e2788d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Zm9sZGVkJTIwYmFieSUyMGNsb3RoZXN8ZW58MXwwfHx8MTc5MTQ2MjQ2OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="A drawer of neatly rolled children's jumpers in blue, yellow and white" width="6000" height="4000" loading="lazy" />
            </div>
            <div className="m-capsule foot-photo">
              <img src="https://images.unsplash.com/photo-1667748697114-c6be627bdc8d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hpbGRyZW4lMjBjbG90aGVzJTIwcmFja3xlbnwxfDB8fHwxNzkxNDYyNDY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Children's coats and a rucksack hanging on hooks against a white brick wall" width="5971" height="3360" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="foot-bottom">
        <p className="m-text-4">© 2026 Tumbli Ltd, Brighton · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <a className="m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
