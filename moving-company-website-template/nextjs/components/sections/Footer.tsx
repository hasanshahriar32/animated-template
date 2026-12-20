/** footer: footer: copyright with the Design: 8B credit, four links, a clock and status line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-4">© Here/There Removals Ltd · 2026 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      <nav className="ft__links" aria-label="Footer">
        <a className="m-link" href="#contact">Contact</a>
        {" "}
        <a className="m-link" href="#faq">Questions</a>
        {" "}
        <a className="m-link" href="#crew">Join the crew</a>
        {" "}
        <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
      </nav>
      <p className="ft__status m-text-4"><time data-clock="" dateTime="08:00">08:00</time> · <span data-status="" data-open="We’re at work, call us" data-closed="Office closed — leave a message">We’re at work, call us</span></p>
    </footer>
  );
}
