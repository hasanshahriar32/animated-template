import type { CSSProperties } from 'react';

/** footer: pale footer: address, email and phone, the house links, social links, a monthly letter form, a large wordmark and the copyright line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="foot__top">
        <div className="foot__col">
          <p className="m-text-3">Visit</p>
          <p className="m-text">1 Example Street<br />Ancoats, Manchester<br />M4 0ZZ</p>
        </div>
        <div className="foot__col">
          <p className="m-text-3">Talk</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@mezzo.example">hello@mezzo.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
        </div>
        <nav className="foot__col" aria-label="Footer">
          <p className="m-text-3">The house</p>
          {" "}
          <a className="m-link" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link" href="#floors">Floors</a>
          {" "}
          <a className="m-link" href="#membership">Membership</a>
          {" "}
          <a className="m-link" href="#members">Members</a>
          {" "}
          <a className="m-link" href="#programme">Programme</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
        </nav>
        <div className="foot__col">
          <p className="m-text-3">Follow</p>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
        </div>
        <form data-8b-placeholder="form" className="foot__letter" action="#" method="post">
          <label className="m-field">
            <span className="m-field__label">The Mezzo letter, once a month</span>
            <input className="m-field__input" type="email" name="letter" autoComplete="email" placeholder="Your email" required />
          </label>
          {" "}
          <button className="m-icon" type="submit" aria-label="Subscribe to the letter">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </button>
          {" "}
          <p className="foot__status m-text" role="status" aria-live="polite" hidden data-sent="You’re on the list. The next letter goes out on the first Monday." data-error="Please add an email address we can write to." />
        </form>
      </div>
      <p className="foot__mark m-text-6" aria-hidden="true" style={{ '--len': "5" } as CSSProperties} data-8b-motion="lift">mezzo</p>
      <div className="foot__base">
        <p className="m-text">© 2026 Mezzo Coworking Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
