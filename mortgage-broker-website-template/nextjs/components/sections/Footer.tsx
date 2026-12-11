/** footer: a white card on the near-black ground with the logo, a tagline, a button, two link columns and a regulatory text with the copyright */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__card m-surface-3">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="footer__logo" href="#opening" aria-label="Keylight Mortgages, back to the top">
              <span className="footer__mark" aria-hidden="true" />
              <span>keylight</span>
            </a>
            {" "}
            <p className="m-text-6">Whole-of-market mortgage advice from Leeds, for first homes, moves, remortgages and landlords.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a free call</span>
            </a>
          </div>
          <nav className="footer__col" aria-label="Footer">
            <p className="m-text-5">Explore</p>
            <ul role="list">
              <li>
                <a className="m-link" href="#method">How it works</a>
              </li>
              <li>
                <a className="m-link" href="#included">What's included</a>
              </li>
              <li>
                <a className="m-link" href="#advisers">Advisers</a>
              </li>
              <li>
                <a className="m-link" href="#stories">Client stories</a>
              </li>
              <li>
                <a className="m-link" href="#switch">Rate switching</a>
              </li>
              <li>
                <a className="m-link" href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>
          <div className="footer__col">
            <p className="m-text-5">Contact</p>
            <ul role="list">
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@keylight.example">hello@keylight.example</a>
              </li>
              <li className="m-text-6">1 Example Street, Leeds LS1 0ZZ</li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <p className="m-text-6">Keylight Mortgages Ltd is authorised and regulated by the Financial Conduct Authority. Your home may be repossessed if you do not keep up repayments on your mortgage. Most buy-to-let mortgages are not regulated by the Financial Conduct Authority.</p>
          <p className="m-text-6">© 2026 Keylight Mortgages Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a> · <a className="m-link" href="/privacy">Privacy</a> · <a className="m-link" href="/complaints">Complaints</a></p>
        </div>
      </div>
    </footer>
  );
}
