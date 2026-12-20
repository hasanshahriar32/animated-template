import type { CSSProperties } from 'react';

/** footer: dark footer: giant wordmark, newsletter signup, links, address, phone, email, hours, copyright and social links */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-2 ft-mark" style={{ '--len': "10" } as CSSProperties}>Key Change</p>
      <div className="ft-grid">
        <form data-8b-placeholder="form" className="ft-news" action="#">
          <h2 className="m-text-5">New songs land every Monday. Get the list before anyone else sings them.</h2>
          <div className="ft-news-row">
            <label className="m-field">
              <span className="m-field__label">Email address</span>
              <input className="m-field__control" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <button className="m-btn-2" type="submit">
              <span className="m-btn__label">Subscribe</span>
            </button>
          </div>
          <p className="m-text-4 ft-status" role="status" hidden>You're on the list. The first one arrives on Monday.</p>
          {" "}
          <template className="ft-error" dangerouslySetInnerHTML={{ __html: "<span>Please enter an email address we can write to.</span>" }} />
        </form>
        <nav className="ft-links" aria-label="Footer">
          <a className="m-link" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link" href="#climb">The night</a>
          {" "}
          <a className="m-link" href="#chart">Songbook</a>
          {" "}
          <a className="m-link" href="#stage">Main stage</a>
          {" "}
          <a className="m-link" href="#parties">Parties</a>
          {" "}
          <a className="m-link" href="#contact">Book a room</a>
        </nav>
        <div className="ft-visit">
          <p>1 Example Street<br />Leeds LS1 0ZZ</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@key-change.example">hello@key-change.example</a>
          {" "}
          <p>Mon–Thu 5pm–1am · Fri–Sat 3pm–3am · Sun 3pm–midnight</p>
        </div>
      </div>
      <div className="ft-base m-text-4">
        <p>© 2026 Key Change Leeds Ltd. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a> Over-18s after 9pm.</p>
        <div className="ft-social">
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
