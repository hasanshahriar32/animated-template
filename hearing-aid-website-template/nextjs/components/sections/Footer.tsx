/** footer: dark footer: large wordmark, a line about the centre, four columns of address, contacts and links, registration line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__top">
        <a className="m-text-8 ft__word" href="#opening">Earshot</a>
        {" "}
        <p className="m-text-4 ft__note">An independent hearing centre in Stockbridge, Edinburgh. Owned by the audiologists who work in it.</p>
      </div>
      <div className="ft__cols" data-8b-items="" data-8b-motion="cascade">
        <div>
          <h3 className="m-text-5">Find us</h3>
          <p>Example Street, Stockbridge<br />Five minutes from the 24 and 29 buses</p>
        </div>
        <div>
          <h3 className="m-text-5">Talk to us</h3>
          <ul>
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@earshot.example">hello@earshot.example</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="m-text-5">Hearing</h3>
          <ul>
            <li>
              <a className="m-link" href="#test">The free test</a>
            </li>
            <li>
              <a className="m-link" href="#aids">Hearing aids and prices</a>
            </li>
            <li>
              <a className="m-link" href="#compare">Why independent</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="m-text-5">Earshot</h3>
          <ul>
            <li>
              <a className="m-link" href="#team">Our audiologists</a>
            </li>
            <li>
              <a className="m-link" href="#voices">Patients</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft__base">
        <p>© 2026 Earshot Hearing Ltd, registered in Scotland · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <a className="m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
