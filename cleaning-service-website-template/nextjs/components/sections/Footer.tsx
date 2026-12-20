/** footer: footer with logo and one-line description, three link columns, copyright and a licence line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="footer__logo" href="#opening">
              <span className="footer__mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span>Homefolk</span>
            </a>
            {" "}
            <p className="m-text">Home cleaning in Portland by a crew you know by name. Five rooms, five colours, one checklist.</p>
          </div>
          <div className="footer__col">
            <h3 className="m-text-6">Rooms</h3>
            <ul>
              <li>
                <a className="m-link-2" href="#rooms">Kitchen</a>
              </li>
              <li>
                <a className="m-link-2" href="#rooms">Bathroom</a>
              </li>
              <li>
                <a className="m-link-2" href="#rooms">Bedrooms</a>
              </li>
              <li>
                <a className="m-link-2" href="#rooms">Living room</a>
              </li>
              <li>
                <a className="m-link-2" href="#rooms">Laundry</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h3 className="m-text-6">Homefolk</h3>
            <ul>
              <li>
                <a className="m-link-2" href="#crew">Our crews</a>
              </li>
              <li>
                <a className="m-link-2" href="#visit">How a visit runs</a>
              </li>
              <li>
                <a className="m-link-2" href="#kit">What we bring</a>
              </li>
              <li>
                <a className="m-link-2" href="#contact">Work with us</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h3 className="m-text-6">Help</h3>
            <ul>
              <li>
                <a className="m-link-2" href="#plans">Prices</a>
              </li>
              <li>
                <a className="m-link-2" href="#faq">FAQ</a>
              </li>
              <li>
                <a className="m-link-2" href="#contact">Contact</a>
              </li>
              <li>
                <a data-8b-placeholder="phone" className="m-link-2" href="tel:+15030000000">(503) 000-0000</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom m-text-6">
          <p>© 2026 Homefolk Cleaning Co. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>Insured and bonded in Oregon</p>
        </div>
      </div>
    </footer>
  );
}
