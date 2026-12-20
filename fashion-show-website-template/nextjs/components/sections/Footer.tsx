/** footer: closing line and pass button, a programme letter form, link columns, the large wordmark and the legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" data-ground="dark">
      <div className="footer__top">
        <p className="m-text-6">Seven days. Five rooms on the water.<br />Half of every front row is yours.</p>
        {" "}
        <a className="m-btn-2" href="#passes">
          <span className="m-btn__label">Get a pass</span>
        </a>
      </div>
      <div className="footer__cols" data-8b-items="">
        <div className="footer__col" data-8b-motion="walk" data-8b-enter="90%">
          <h2 className="m-text-4">The programme letter</h2>
          <p className="m-text-5">One email a month until March, then one a day during the week.</p>
          <form data-8b-placeholder="form" className="footer__form" action="#" method="post">
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__control" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <button className="m-btn-2" type="submit">
              <span className="m-btn__label">Subscribe</span>
            </button>
            {" "}
            <p className="footer__status m-text-4" role="status" data-sent="You are on the list. See you on the quay." />
          </form>
        </div>
        <nav className="footer__col" aria-label="Footer" data-8b-motion="walk" data-8b-enter="90%">
          <h2 className="m-text-4">The week</h2>
          <ul data-8b-items="">
            <li>
              <a className="m-link-2" href="#runway">Shows</a>
            </li>
            <li>
              <a className="m-link-2" href="#venues">Venues</a>
            </li>
            <li>
              <a className="m-link-2" href="#passes">Passes</a>
            </li>
            <li>
              <a className="m-link-2" href="#week">Programme</a>
            </li>
            <li>
              <a className="m-link-2" href="#debuts">Graduate Friday</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
          </ul>
        </nav>
        <div className="footer__col" data-8b-motion="walk" data-8b-enter="90%">
          <h2 className="m-text-4">Office</h2>
          <p className="m-text-5">Kade Week Foundation<br />Example Street 1<br />0000 AA Rotterdam</p>
          <p className="m-text-4">
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@kade-week.example">hello@kade-week.example</a>
          </p>
          <p className="m-text-4">
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+31100000000">+31 10 000 00 00</a>
          </p>
        </div>
        <div className="footer__col" data-8b-motion="walk" data-8b-enter="90%">
          <h2 className="m-text-4">Follow</h2>
          <ul data-8b-items="">
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.tiktok.com/">TikTok</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer__mark m-text-2"><span>Kade</span> <span>Week</span></p>
      <p className="footer__legal m-text-5">
        <span>© 2027 Kade Week Foundation · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <a className="m-link-2" href="#footer">Privacy</a>
        <a className="m-link-2" href="#footer">Terms</a>
      </p>
    </footer>
  );
}
