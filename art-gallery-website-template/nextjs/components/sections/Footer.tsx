import type { CSSProperties } from 'react';

/** footer: dark footer with the wordmark filling the width and four ruled columns */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-4 ft-mark" style={{ '--len': "8" } as CSSProperties}>Noct<span className="m-text-4__b">urna</span></p>
      <div className="ft-cols" data-8b-items=":scope > .ft-col">
        <div className="ft-col">
          <p className="m-text-5">Nocturna</p>
          <p className="m-text-3">A kunsthalle with night hours.<br />Example Street 1, 3000 AA Rotterdam</p>
        </div>
        <div className="ft-col">
          <p className="m-text-5">Open</p>
          <p className="m-text-3">Thursday – Sunday<br />21:00 – 02:00, last entry 01:30</p>
        </div>
        <div className="ft-col">
          <p className="m-text-5">Visit</p>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link-2" href="#programme">The season</a>
            </li>
            <li>
              <a className="m-link-2" href="#rooms">The rooms</a>
            </li>
            <li>
              <a className="m-link-2" href="#pass">Night Pass</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
          </ul>
        </div>
        <div className="ft-col">
          <p className="m-text-5">Follow</p>
          <ul data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@nocturna.example?subject=Newsletter">Newsletter</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="m-text-3 ft-base">© 2026 Nocturna Kunsthalle · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
