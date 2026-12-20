import type { CSSProperties } from 'react';

/** footer: photo ground with the wordmark, a newsletter field, two link columns and the legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="l-wrap l-bento ft__grid">
        <div className="m-surface ft__brand">
          <img src="https://images.unsplash.com/photo-1542372214-cd274fabf105?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG5pZ2h0JTIwY2l0eSUyMGJva2VoJTIwbGlnaHRzfGVufDF8MHx8fDE3OTE0NzA5ODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=930&q=60" width="1400" height="933" alt="" loading="lazy" />
          {" "}
          <p className="ft__mark" style={{ '--len': "9" } as CSSProperties}>plug—stop</p>
          <p className="m-text-5">Rapid charging at the supermarket, the gym and the station: the places you already stop.</p>
        </div>
        <form data-8b-placeholder="form" className="m-surface ft__news" action="#footer" data-done="You're on the list: one email a month when new hubs open." data-invalid="Please enter a valid email address.">
          <h3 className="m-text-3">New hubs, once a month</h3>
          {" "}
          <label className="m-text-4" htmlFor="ft-mail">Your email</label>
          {" "}
          <div className="ft__row">
            <input className="m-field" id="ft-mail" name="email" type="email" autoComplete="email" required />
            <button className="m-icon" type="submit" aria-label="Subscribe">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <p className="m-text-4 ft__ok" role="status" aria-live="polite" />
        </form>
        <nav className="m-surface ft__links" aria-label="Footer">
          <div>
            <h3 className="m-text-4">Drivers</h3>
            <ul>
              <li>
                <a className="m-link" href="#towns">Find a hub</a>
              </li>
              <li>
                <a className="m-link" href="#how">How it works</a>
              </li>
              <li>
                <a className="m-link" href="#plans">Plans</a>
              </li>
              <li>
                <a className="m-link" href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Business</h3>
            <ul>
              <li>
                <a className="m-link" href="#hosts">Host a hub</a>
              </li>
              <li>
                <a className="m-link" href="#network">Network status</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </nav>
        <div className="m-surface ft__legal">
          <p className="m-text-4">© 2026 Plugstop Charging Ltd · Registered in England and Wales No. 00000000 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <span>
            <a className="m-link m-text-4" href="#footer">Privacy</a>
            <a className="m-link m-text-4" href="#footer">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
