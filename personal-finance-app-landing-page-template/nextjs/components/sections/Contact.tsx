/** contact: download section with two store buttons and a question form, closed by four coloured bars (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="contact__grid">
        <div className="contact__main">
          <h2 className="m-text-3">Start with one paycheck.</h2>
          <p className="m-text-6">Download Allot, connect an account and watch your next payday sort itself. Lanes and rules are free; Plus is $4 a month.</p>
          <div className="contact__actions">
            <a className="m-btn" href="https://apps.apple.com/">
              <span className="m-btn__label">Download for iPhone</span>
            </a>
            {" "}
            <a className="m-btn-3" href="https://play.google.com/store">
              <span className="m-btn-3__label">Get it on Android</span>
            </a>
          </div>
        </div>
        <form data-8b-placeholder="form" className="contact__form m-surface" action="#contact" method="post">
          <h3 className="m-text-4">Questions before you start?</h3>
          {" "}
          <label className="contact__field">
            <span className="m-text-5">Your email</span>
            <input className="m-field" type="email" name="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="contact__field">
            <span className="m-text-5">Message</span>
            <textarea className="m-field" name="message" rows={4} required />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send message</span>
          </button>
          {" "}
          <p className="contact__status m-text" role="status" hidden>Thanks. A person will reply within a day.</p>
          <p className="m-text">Or email <a data-8b-placeholder="email" className="m-link" href="mailto:hello@allot.example">hello@allot.example</a></p>
        </form>
      </div>
      <div className="contact__lanes" aria-hidden="true">
        <span className="contact__lane" />
        {" "}
        <span className="contact__lane" />
        {" "}
        <span className="contact__lane" />
        {" "}
        <span className="contact__lane" />
      </div>
    </section>
  );
}
