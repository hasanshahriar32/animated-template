/** footer: soot footer: phone and emergency note, address with email and hours, page links, covered towns, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="wrap footer__grid">
        <div className="footer__call" data-8b-motion="rise" data-8b-enter="90%">
          <p className="m-text-5 footer__note">Call or text, Monday to Saturday</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2 footer__phone" href="tel:+18450000000">(845) 000-0000</a>
          {" "}
          <p className="m-text-5 footer__note">Smoke filling the house or a roaring flue: get out and call 911 first.</p>
        </div>
        <div className="footer__find">
          <h2 className="m-text-4 footer__title">Find us</h2>
          <address className="m-text">
            <p>1 Example Street<br />Kingston, NY 00000</p>
            <p>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@updraft.example">hello@updraft.example</a>
            </p>
            <p>Mon–Fri 7:30–17:30<br />Sat 8:00–13:00</p>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2 className="m-text-4 footer__title">Pages</h2>
          <ul className="footer__list m-text">
            <li>
              <a className="m-link-2" href="#services">Services</a>
            </li>
            <li>
              <a className="m-link-2" href="#visit">The visit</a>
            </li>
            <li>
              <a className="m-link-2" href="#report">Prices and guarantee</a>
            </li>
            <li>
              <a className="m-link-2" href="#reviews">Reviews</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">Book a sweep</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="m-text-4 footer__title">We cover</h2>
          <ul className="footer__list m-text">
            <li>Kingston and Saugerties</li>
            <li>Woodstock and Phoenicia</li>
            <li>Rhinebeck and Red Hook</li>
            <li>New Paltz and Rosendale</li>
            <li>Hudson and Catskill</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__legal m-text-5">
        <p>© 2026 Updraft Chimney Co. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a> Licensed and insured in New York State.</p>
        <ul>
          <li>
            <a className="m-link-2" href="#privacy">Privacy</a>
          </li>
          <li>
            <a className="m-link-2" href="#terms">Terms</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
