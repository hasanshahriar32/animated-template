import type { CSSProperties } from 'react';

/** footer: visit, hours, page links and contacts above a huge wordmark with a bar and rings (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="m-wave" aria-hidden="true">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="footer__rings" aria-hidden="true">
        <span className="footer__ring m-ring" />
        <span className="footer__ring m-ring" />
        <span className="footer__ring m-ring" />
        <span className="footer__ring m-ring" />
        <span className="footer__ring m-ring" />
      </div>
      <div className="footer__cols">
        <div className="footer__col">
          <h2 className="footer__label m-text-4">Visit</h2>
          <p className="m-text">14 Example Street<br />on the corner with Lime Row</p>
        </div>
        <div className="footer__col">
          <h2 className="footer__label m-text-4">Open</h2>
          <p className="m-text">Tuesday to Sunday from noon<br />Slice window from 11 am</p>
        </div>
        <nav className="footer__col" aria-label="Footer">
          <h2 className="footer__label m-text-4">Around the shop</h2>
          <ul className="footer__links">
            <li>
              <a className="m-text-4 m-link" href="#pies">My pies</a>
            </li>
            <li>
              <a className="m-text-4 m-link" href="#dough">The dough</a>
            </li>
            <li>
              <a className="m-text-4 m-link" href="#nights">Nights</a>
            </li>
            <li>
              <a className="m-text-4 m-link" href="#faq">Questions</a>
            </li>
          </ul>
        </nav>
        <div className="footer__col">
          <h2 className="footer__label m-text-4">Talk to me</h2>
          <ul className="footer__links">
            <li>
              <a data-8b-placeholder="phone" className="m-text-4 m-link" href="tel:+442000000000">020 0000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-text-4 m-link" href="mailto:ciao@monella.example">ciao@monella.example</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-text-4 m-link" href="https://instagram.com/">Instagram</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__brand">
        <p className="footer__mark m-text-3" style={{ '--len': "7" } as CSSProperties}>Monella</p>
        {" "}
        <span className="footer__bar" aria-hidden="true" />
      </div>
      <div className="footer__legal">
        <p className="m-text-4">© 2026 Monella Pizza. The corner of Example Street since 1994. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-text-4 m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
