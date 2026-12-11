import type { CSSProperties } from 'react';

/** footer: name and line, links, social links, the full-width wordmark and the legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="ft-top">
          <div>
            <p className="m-text-5">Inertia</p>
            <p className="m-text-7">A motion studio for brands that keep moving. Rotterdam, since 2017.</p>
          </div>
          <ul className="ft-list" data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#practice">Practice</a>
            </li>
            <li>
              <a className="m-link" href="#work">Work</a>
            </li>
            <li>
              <a className="m-link" href="#method">Method</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Contact</a>
            </li>
          </ul>
          <ul className="ft-list" data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://vimeo.com/">Vimeo</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
            </li>
          </ul>
        </div>
        {" "}
        <span className="m-text-6 ft-word" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>inertia</span>
        {" "}
        <div className="ft-legal">
          <p className="m-text-7">© 2026 Inertia Studio B.V. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p className="m-text-7">KvK 00000000</p>
        </div>
      </div>
    </footer>
  );
}
