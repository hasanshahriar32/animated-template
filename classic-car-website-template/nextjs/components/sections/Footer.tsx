/** footer: footer: five links, a short company note, a button, back-to-top link and copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__grid">
        <nav className="ft__nav" aria-label="Footer">
          <a className="m-text-4" href="#stages">The four stages</a>
          {" "}
          <a className="m-text-4" href="#restorations">Cars we finished</a>
          {" "}
          <a className="m-text-4" href="#paths">Three paths</a>
          {" "}
          <a className="m-text-4" href="#bench">The people</a>
          {" "}
          <a className="m-text-4" href="#faq">Questions</a>
        </nav>
        <div className="ft__col">
          <p className="m-text-2">Brightwork Restoration</p>
          <p className="m-text">Restoring British and European classics in a former tannery in Ludlow since 1994. Members of the Guild of Motoring Restorers.</p>
        </div>
        <div className="ft__col">
          <p className="m-text-2">Next step</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free assessment</span>
          </a>
        </div>
      </div>
      <div className="ft__base m-text-2">
        <a className="m-link" href="#opening">Back to the top</a>
        {" "}
        <p>© 2026 Brightwork Restoration Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
