/** contact: a light panel with email, phone, address and opening hours at its corners, an intro and a trial-hit form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="cn-panel m-surface">
        <dl className="cn-fact cn-f1">
          <dt className="m-text">Email</dt>
          <dd className="m-text-5">
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@kiln-lane.example">hello@kiln-lane.example</a>
          </dd>
        </dl>
        <dl className="cn-fact cn-f2">
          <dt className="m-text">Phone</dt>
          <dd className="m-text-5">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">+44 113 000 0000</a>
          </dd>
        </dl>
        <div className="cn-intro">
          <h2 className="m-text-2" id="contact-title">Come and hit</h2>
          <p className="m-text">Tell us what you would like to try. We reply within a working day and book your hour with a coach.</p>
        </div>
        <form data-8b-placeholder="form" className="cn-form" action="#contact" method="post">
          <label className="m-field">
            <span className="m-field__label">Full name</span>
            <input className="m-field__control" type="text" name="name" autoComplete="name" placeholder="What should we call you?" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__control" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">I'd like</span>
            <select className="m-field__control" name="interest">
              <option>A trial hit</option>
              <option>Membership</option>
              <option>Junior squad</option>
              <option>Coaching</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="message" placeholder="Level, days that suit you, questions" />
          </label>
          {" "}
          <button className="m-btn-3" type="submit">
            <span className="m-btn__label">Send</span>
          </button>
          {" "}
          <p className="cn-status m-text" role="status" data-sent="Thanks. We'll be in touch within a working day to book your hour." />
        </form>
        <dl className="cn-fact cn-f3">
          <dt className="m-text">Visit</dt>
          <dd className="m-text-5">1 Example Street, Leeds LS1 0ZZ</dd>
        </dl>
        <dl className="cn-fact cn-f4">
          <dt className="m-text">Courts open</dt>
          <dd className="m-text-5">Daily 7:00–22:00</dd>
        </dl>
      </div>
    </section>
  );
}
