import type { CSSProperties } from 'react';

/** footer: disclaimer, social, clinician and legal links, the copyright line and a full-width wordmark */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__top">
        <div className="ft__brand">
          <p className="m-text ft__lead">Ferrin is a private blood-testing lab and clinic. Results are for information and are reviewed by a GP; they do not replace your own doctor.</p>
        </div>
        <div className="ft__col">
          <h2 className="m-text-4">Follow</h2>
          <ul data-8b-items="">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h2 className="m-text-4">For clinicians</h2>
          <ul data-8b-items="">
            <li>
              <a className="m-link" href="/referrals">Refer a patient</a>
            </li>
            <li>
              <a className="m-link" href="/careers">Work with us</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h2 className="m-text-4">Legal</h2>
          <ul data-8b-items="">
            <li>
              <a className="m-link" href="/privacy">Privacy</a>
            </li>
            <li>
              <a className="m-link" href="/terms">Terms</a>
            </li>
            <li>
              <a className="m-link" href="/complaints">Complaints</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="ft__legal m-text-4">
        <span>© 2026 Ferrin Laboratories Ltd. Registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <span>Made in Marylebone</span>
      </div>
      <p className="ft__word" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">ferrin</p>
    </footer>
  );
}
