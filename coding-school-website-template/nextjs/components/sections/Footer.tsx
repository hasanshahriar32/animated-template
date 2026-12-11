/** footer: wordmark, short description, six links and the address */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="foot__grid">
          <div>
            <a className="foot__brand" href="#hero" aria-label="Refactor, back to the top">
              <span className="m-glyph-2" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="foot__word" aria-hidden="true">refactor</span>
            </a>
            {" "}
            <p className="m-text" style={{ marginTop: "20px", maxWidth: "360px" }}>A part-time coding school for adults. Evenings, Saturdays and a mentor who has made the same jump.</p>
          </div>
          <ul className="foot__links m-text" data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#course">Course</a>
            </li>
            <li>
              <a className="m-link" href="#mentors">Mentors</a>
            </li>
            <li>
              <a className="m-link" href="#projects">Projects</a>
            </li>
            <li>
              <a className="m-link" href="#taster">Taster evenings</a>
            </li>
            <li>
              <a className="m-link" href="#fees">Fees and funding</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
          </ul>
          <address className="m-text" style={{ fontStyle: "normal" }}>2nd floor, 1 Example Street<br />Sheffield S3 0ZZ<br /><a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a><br /><a data-8b-placeholder="email" className="m-link" href="mailto:hello@refactor.example">hello@refactor.example</a></address>
        </div>
        <div className="foot__legal m-text-4">
          <span>Refactor School Ltd · Sheffield · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
