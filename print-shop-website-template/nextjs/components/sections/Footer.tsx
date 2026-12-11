/** footer: wordmark with a line about the shop, visit and talk columns, page links and a base line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-top">
        <div className="ft-brand">
          <a className="ft-logo m-text-3" href="#opening">Shortrun</a>
          {" "}
          <p className="m-text">Print and copy on Narborough Road since 2011. Proofed on the real paper, ready the same day.</p>
        </div>
        <div>
          <h2 className="m-text-4">Visit</h2>
          <ul className="m-text">
            <li>1 Example Street</li>
            <li>Leicester LE3 0ZZ</li>
            <li>Mon–Fri 8:00–19:00</li>
            <li>Sat 9:00–17:00</li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-4">Talk</h2>
          <ul className="m-text">
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441160000000">0116 000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:counter@shortrun.example">counter@shortrun.example</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-4">Pages</h2>
          <ul className="m-text" data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#counter">Copy and print</a>
            </li>
            <li>
              <a className="m-link" href="#paper">Paper</a>
            </li>
            <li>
              <a className="m-link" href="#posters">Posters</a>
            </li>
            <li>
              <a className="m-link" href="#jobs">Recent jobs</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft-base m-text-4">
        <p>© 2026 Shortrun Print &amp; Copy Ltd. Prices include VAT. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Recycled stock is the house default.</p>
      </div>
    </footer>
  );
}
