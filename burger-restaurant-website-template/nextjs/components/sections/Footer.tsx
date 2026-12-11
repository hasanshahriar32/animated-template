/** footer: check strip, wordmark with one line, three link columns and the copyright line (animation: scene:footer-strip) */
export default function Footer() {
  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft-strip" aria-hidden="true">
        <div className="ft-strip__track" />
      </div>
      <div className="ft-main">
        <div className="ft-intro">
          <p className="ft-brand">Dilly's</p>
          <p className="m-text ft-line">Smash burgers and house pickles on Example Street, Glasgow.</p>
        </div>
        <nav className="ft-col" aria-label="Footer">
          <h2 className="m-text-8">The bar</h2>
          {" "}
          <a className="m-link-2" href="#menu">Menu</a>
          {" "}
          <a className="m-link-2" href="#pickles">Pickles</a>
          {" "}
          <a className="m-link-2" href="#room">The room</a>
          {" "}
          <a className="m-link-2" href="#nights">Nights</a>
        </nav>
        <div className="ft-col">
          <h2 className="m-text-8">Visit</h2>
          {" "}
          <a className="m-link-2" href="#visit">1 Example Street</a>
          {" "}
          <a className="m-link-2" href="#book">Book a booth</a>
          {" "}
          <a className="m-link-2" href="#faq">Questions</a>
        </div>
        <div className="ft-col">
          <h2 className="m-text-8">Elsewhere</h2>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/example">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.tiktok.com/@example">TikTok</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441410000000">0141 000 0000</a>
        </div>
      </div>
      <p className="ft-small m-text-5">© 2026 Dilly's Burger Bar, 1 Example Street, Glasgow. Open every day from noon. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
