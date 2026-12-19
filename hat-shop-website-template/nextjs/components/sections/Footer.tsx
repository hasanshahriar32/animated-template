/** footer: footer: brand line, one sentence, Instagram and Questions links, copyright with back-to-start link */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="l-wrap">
        <div className="ft__grid">
          <p className="ft__brand">buruko hat workshop</p>
          <p className="m-text ft__line">Felt, straw and wool, blocked by hand in the Casco Viejo since 1998.</p>
          <div className="ft__links"><a data-8b-placeholder="social" className="m-link m-text-2" href="https://www.instagram.com/">Instagram</a> <a className="m-link m-text-2" href="#faq">Questions</a></div>
        </div>
        <div className="ft__base m-text-3">
          <p>© 2026 Buruko · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <a className="m-link" href="#opening">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
