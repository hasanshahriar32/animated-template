/** footer: link list, logo plate, social links and the copyright line on ink */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="is-dark">
      <div className="wrap ft-grid">
        <nav aria-label="Footer">
          <ul className="ft-links">
            <li>
              <a className="m-link-2 m-text-7" href="#services">Services</a>
            </li>
            <li>
              <a className="m-link-2 m-text-7" href="#rules">House rules</a>
            </li>
            <li>
              <a className="m-link-2 m-text-7" href="#family">Family</a>
            </li>
            <li>
              <a className="m-link-2 m-text-7" href="#rekey">Rekey or replace</a>
            </li>
            <li>
              <a className="m-link-2 m-text-7" href="#reviews">Reviews</a>
            </li>
            <li>
              <a className="m-link-2 m-text-7" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link-2 m-text-7" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        {" "}
        <a className="ft-logo" href="#opening" aria-label="Bow and Bit Locksmiths, back to the top" data-8b-motion="plateIn">
          <span className="ft-word">Bow&amp;Bit</span>
          <span className="ft-sub">Locksmiths · Adelaide</span>
        </a>
      </div>
      <div className="wrap ft-legal m-text-2">
        <p>© 2026 Bow &amp; Bit Locksmiths. Family owned in Adelaide. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <ul className="ft-social">
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.facebook.com/">Facebook</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Privacy</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
