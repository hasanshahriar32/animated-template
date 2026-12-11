import type { CSSProperties } from 'react';
import NoteForm from '@/components/ui/NoteForm';

/** footer: footer: large wordmark, a short line, an email list form, six links, three round icons and a copyright line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft">
        <div className="ft__brand">
          <p className="m-text-6 ft__word" style={{ '--len': "5" } as CSSProperties} data-8b-motion="pop" data-8b-split="chars">Okapi</p>
          <p className="m-text ft__tag">Bakehouse and coffee counter, 1 Example Avenue, Portland.</p>
        </div>
        <NoteForm className="ft__news" statusClassName="m-text ft__status" statusText="You’re on the list. See you on the 1st.">
          <label className="m-text-5" htmlFor="ft-email">Get the 1st-of-the-month list by email</label>
          {" "}
          <div className="ft__row">
            <input className="m-field" id="ft-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            {" "}
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Subscribe</span>
              <span className="m-btn-2__lid" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </button>
          </div>
        </NoteForm>
        <nav className="ft__links" aria-label="Footer">
          <a className="m-link" href="#october">This month</a>
          {" "}
          <a className="m-link" href="#steps">How boxes work</a>
          {" "}
          <a className="m-link" href="#cakes">Cakes &amp; platters</a>
          {" "}
          <a className="m-link" href="#gift">Gift cards</a>
          {" "}
          <a className="m-link" href="#faq">FAQ</a>
          {" "}
          <a className="m-link" href="#visit">Visit</a>
        </nav>
        <div className="ft__social">
          <a data-8b-placeholder="social" className="m-icon" href="https://www.instagram.com/" aria-label="Okapi Bakehouse on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <path d="M17.2 6.8h.01" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-icon" href="https://www.tiktok.com/" aria-label="Okapi Bakehouse on TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 3.5v11a3.5 3.5 0 1 1-3.5-3.5" />
              <path d="M13.5 3.5c.6 2.6 2.6 4.4 5 4.6" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-icon" href="mailto:hello@okapi.example" aria-label="Email Okapi Bakehouse">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </div>
        <div className="ft__small m-text">
          <span>© 2026 Okapi Bakehouse. Baked in Portland at an unreasonable hour. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          {" "}
          <span><a className="m-link" href="#visit">Privacy</a> · <a className="m-link" href="#visit">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
