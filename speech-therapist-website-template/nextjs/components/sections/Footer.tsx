/** footer: wordmark with a line, address, contact, page links and the legal line */
export default function Footer() {
  return (
    <footer id="footer" className="foot" data-8b-section="footer">
      <div className="l-wrap">
        <div className="foot__grid">
          <div className="foot__brand" data-8b-motion="rise" data-8b-enter="92%">
            <a className="foot__logo" href="#opening" aria-label="Pipit speech, back to the top">
              <b>pipit</b>
              <span>speech</span>
            </a>
            {" "}
            <p className="m-text">Speech and language therapy for children, in Exeter and online. A small practice, the same therapist, plenty of play.</p>
          </div>
          <div className="foot__col" data-8b-motion="rise" data-8b-enter="92%">
            <h2 className="m-text-4">Visit</h2>
            <p className="m-text">1 Example Street<br />Exeter EX2 0ZZ</p>
            <p className="m-text-4">Parking behind the building and a step-free entrance.</p>
          </div>
          <div className="foot__col" data-8b-motion="rise" data-8b-enter="92%">
            <h2 className="m-text-4">Talk to us</h2>
            <ul className="m-text" data-8b-items=":scope > li">
              <li>
                <a data-8b-placeholder="phone" className="m-link-3" href="tel:+441630000000">01632 000 000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link-3" href="mailto:hello@pipit.example">hello@pipit.example</a>
              </li>
              <li>Monday to Friday, 8:30–18:00</li>
            </ul>
          </div>
          <div className="foot__col" data-8b-motion="rise" data-8b-enter="92%">
            <h2 className="m-text-4">On this page</h2>
            <ul className="m-text" data-8b-items=":scope > li">
              <li>
                <a className="m-link-3" href="#help">What we help with</a>
              </li>
              <li>
                <a className="m-link-3" href="#visit">First visit</a>
              </li>
              <li>
                <a className="m-link-3" href="#places">Where we meet</a>
              </li>
              <li>
                <a className="m-link-3" href="#team">Therapists</a>
              </li>
              <li>
                <a className="m-link-3" href="#fees">Fees</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot__base m-text-4">
          <p>© 2026 Pipit Speech Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a> · Registered in England and Wales · Our therapists are registered with the HCPC</p>
          {" "}
          <a className="m-link-3" href="#contact">Book a free call</a>
        </div>
      </div>
    </footer>
  );
}
