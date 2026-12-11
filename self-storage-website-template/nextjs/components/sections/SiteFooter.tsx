import type { CSSProperties } from 'react';

/** footer: footer on the grey ground: a large wordmark over address, hours, four links and the company line */
export default function SiteFooter() {
  return (
    <footer id="site-footer" data-8b-section="footer">
      <p className="ft__mark m-text-3" style={{ '--len': "9" } as CSSProperties}>Elbowroom</p>
      <div className="ft__cols">
        <p className="m-text-2">Elbowroom Storage<br />Example Wharf, Unit 4<br />Example Road, Salford M5 0AA</p>
        <p className="m-text-2">Open 24/7 by app<br />Desk 7:00–21:00 daily<br />Christmas Day by app only</p>
        <nav className="ft__nav m-text-2" aria-label="Footer">
          <a className="m-link" href="#units">Unit sizes</a>
          {" "}
          <a className="m-link" href="#move-in">Moving in</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
          {" "}
          <a className="m-link" href="#contact">Reserve</a>
        </nav>
        <p className="m-text-2">© 2026 Elbowroom Storage Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a><br />Registered in England, no. 00000000<br /><a className="m-link" href="/privacy">Privacy and terms</a></p>
      </div>
    </footer>
  );
}
