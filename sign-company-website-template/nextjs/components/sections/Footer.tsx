/** footer: footer with round P mark, six links, address, phone, email, copyright line and a terms link */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <span className="ft-mark" aria-hidden="true">P</span>
      {" "}
      <nav className="ft-links m-text-7" aria-label="Footer">
        <a className="m-link" href="#crafts">Crafts</a>
        {" "}
        <a className="m-link" href="#work">Work</a>
        {" "}
        <a className="m-link" href="#calligraphy">Calligraphy</a>
        {" "}
        <a className="m-link" href="#workshops">Classes</a>
        {" "}
        <a className="m-link" href="#faq">Questions</a>
        {" "}
        <a className="m-link" href="#contact">Commission</a>
      </nav>
      <div className="ft-contact m-text">
        <p>Pellow Letters, 1 Example Street, Hastings TN34 0AA</p>
        <p><a data-8b-placeholder="phone" className="m-link" href="tel:+441424000000">01424 000 000</a> · <a data-8b-placeholder="email" className="m-link" href="mailto:studio@pellow.example">studio@pellow.example</a></p>
      </div>
      <div className="ft-base m-text-7">
        <p>© 2026 Pellow Letters · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a>. Painted and written by hand.</p>
        {" "}
        <a className="m-link" href="#contact">Privacy and terms on request</a>
      </div>
    </footer>
  );
}
