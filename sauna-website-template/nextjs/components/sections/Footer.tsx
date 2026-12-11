/** footer: a Book a day line, four columns (links, address, hours, contact), and a base line with readings, the copyright and a Top link */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-next">
        <span className="ft-rule" data-8b-motion="rule" data-8b-enter="94%" />
        <a href="#visit">Book a day</a>
      </div>
      <div className="ft-grid">
        <div>
          <h2 className="m-text-4">Brume</h2>
          <ul>
            <li>
              <a className="m-link-2" href="#round">The round</a>
            </li>
            <li>
              <a className="m-link-2" href="#saunas">Saunas</a>
            </li>
            <li>
              <a className="m-link-2" href="#day">A day</a>
            </li>
            <li>
              <a className="m-link-2" href="#passes">Passes</a>
            </li>
            <li>
              <a className="m-link-2" href="#questions">Questions</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-4">Find us</h2>
          <address className="m-text-6">Example Lane 1<br />Holm, on Ellery Water<br />40 min by train from the city</address>
        </div>
        <div>
          <h2 className="m-text-4">Hours</h2>
          <p className="m-text-6">Daily 08:00–22:00<br />Smoke sauna Thu–Sun from 15:00<br />Closed 24–25 December</p>
        </div>
        <div>
          <h2 className="m-text-4">Keep in touch</h2>
          <ul>
            <li>
              <a data-8b-placeholder="phone" className="m-link-2" href="tel:+442000000000">+44 20 0000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@brume.example">hello@brume.example</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://instagram.com/">Instagram</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft-base m-text-6">
        <span>© 2026 Brume Baths · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        {" "}
        <span>Sauna <span className="is-hot">86°</span></span>
        {" "}
        <span>Lake <span className="is-cold">7°</span></span>
        {" "}
        <a className="m-link-2 ft-top" href="#arrival">Top</a>
      </div>
    </footer>
  );
}
