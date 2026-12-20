/** footer: dark footer: wordmark with note, three link columns and a legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__grid">
        <div className="ft__brand">
          <p className="ft__name"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 6 25 25M25 11v14H11M58 6 39 25M39 11v14h14M6 58l19-19M25 53V39H11M58 58 39 39M39 53V39h14" /></svg>Winch</p>
          <p className="ft__note m-text">Breakdown and recovery for West Yorkshire, from a yard in Armley, Leeds. Open every hour of every day.</p>
        </div>
        <div className="ft__col">
          <h2 className="m-text-5">Help</h2>
          <ul data-8b-items="">
            <li>
              <a className="m-link-2" href="#callout">How it works</a>
            </li>
            <li>
              <a className="m-link-2" href="#services">What we fix</a>
            </li>
            <li>
              <a className="m-link-2" href="#recovery">Towing</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h2 className="m-text-5">Cover</h2>
          <ul data-8b-items="">
            <li>
              <a className="m-link-2" href="#plans">Plans</a>
            </li>
            <li>
              <a className="m-link-2" href="#fleets">Business vans</a>
            </li>
            <li>
              <a className="m-link-2" href="#coverage">Where we reach</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h2 className="m-text-5">Talk to us</h2>
          <ul data-8b-items="">
            <li>
              <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441130000000">0113 000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:help@winch.example">help@winch.example</a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">Write to us</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft__base m-text-5">
        <p>© 2026 Winch Recovery Ltd, registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Authorised and regulated for breakdown cover.</p>
      </div>
    </footer>
  );
}
