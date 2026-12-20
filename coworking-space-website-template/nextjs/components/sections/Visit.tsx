/** visit: dark panel with the free-day offer, address, hours, phone, email and a booking form (name, email, day, what you do) (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="visit__panel m-surface-2">
        <div className="visit__intro">
          <h2 className="m-text-2" id="visit-title">Your first day is on us</h2>
          <p className="visit__lead m-text-4">Tell us when you’d like to come. We’ll keep you a desk, show you round at nine and then leave you to it.</p>
          <dl className="visit__details">
            <div>
              <dt className="m-text-3">Address</dt>
              <dd className="m-text">1 Example Street, Ancoats<br />Manchester M4 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-3">Hours</dt>
              <dd className="m-text">Every day, 07:00–23:00</dd>
            </div>
            <div>
              <dt className="m-text-3">Call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">Write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@mezzo.example">hello@mezzo.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="visit__form" action="#" method="post">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__input" type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__input" type="email" name="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Which day</span>
            <input className="m-field__input" type="date" name="day" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">What you do</span>
            <input className="m-field__input" type="text" name="work" placeholder="Design, code, words, numbers" />
          </label>
          {" "}
          <button className="m-btn-2" type="submit">
            <span className="m-btn-2__label">Book my free day</span>
          </button>
          {" "}
          <p className="visit__status m-text" role="status" aria-live="polite" hidden data-sent="Thank you. We’ve kept a desk for you and will confirm by email within a working day." data-error="Please add your name, your email and the day you’d like to come." />
        </form>
      </div>
    </section>
  );
}
