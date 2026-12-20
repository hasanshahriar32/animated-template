/** footer: footer: wordmark, six section links, two social links, copyright with legal links */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__inner l-wrap l-grid">
        <a className="footer__logo" href="#opening">Mainspring</a>
        {" "}
        <nav className="footer__nav m-text-6" aria-label="Footer" data-8b-items="">
          <a className="m-link" href="#bench">On the bench</a>
          {" "}
          <a className="m-link" href="#steps">A full service</a>
          {" "}
          <a className="m-link" href="#services">Prices</a>
          {" "}
          <a className="m-link" href="#plans">Care plans</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
          {" "}
          <a className="m-link" href="#contact">Contact</a>
        </nav>
        <ul className="footer__social m-text-6" data-8b-items="">
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
          </li>
        </ul>
        <p className="footer__legal m-text-6"><span>© 2026 Mainspring Watch Workshop Ltd, Edinburgh · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span> <a className="m-link" href="#contact">Privacy</a> <a className="m-link" href="#contact">Terms of repair</a></p>
      </div>
    </footer>
  );
}
