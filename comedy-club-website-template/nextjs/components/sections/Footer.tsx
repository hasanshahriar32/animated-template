/** footer: footer: wordmark and note, club links, social and newsletter links, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__grid">
        <div className="ft__brand">
          <p className="m-text-4 ft__mark">Snort</p>
          <p className="m-text ft__note">An independent comedy club in a railway arch in Leeds. Seven nights a week, 18+, bar till two.</p>
        </div>
        <nav className="ft__links" aria-label="Footer">
          <p className="m-text-3 ft__label">The club</p>
          {" "}
          <a className="m-link-2" href="#week">The week</a>
          {" "}
          <a className="m-link-2" href="#openmic">Open mic</a>
          {" "}
          <a className="m-link-2" href="#alumni">Alumni</a>
          {" "}
          <a className="m-link-2" href="#hire">Hire the arch</a>
          {" "}
          <a className="m-link-2" href="#faq">Questions</a>
        </nav>
        <div className="ft__links">
          <p className="m-text-3 ft__label">Follow</p>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.tiktok.com/">TikTok</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/">YouTube</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@snort.example?subject=Newsletter">Newsletter</a>
        </div>
      </div>
      <div className="ft__base">
        <p className="m-text-3">© 2026 Snort Comedy Club Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link-2" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
