/** contact: call-back form on a card in a tray, with the mark above it (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ct-tray m-surface">
          <span className="ct-mark mark" aria-hidden="true">
            <i />
            <i />
          </span>
          {" "}
          <div className="ct-card m-surface-2">
            <h2 className="m-text-3" id="contact-title">Tell us about your child</h2>
            <p className="ct-lead m-text">A coordinator calls you back within one working day to arrange the twenty-minute call. No obligation, no card details.</p>
            <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post">
              <label className="m-field">
                <span className="m-field__label">Your name</span>
                <input className="m-field__control" name="name" type="text" autoComplete="name" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Email</span>
                <input className="m-field__control" name="email" type="email" autoComplete="email" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Phone</span>
                <input className="m-field__control" name="phone" type="tel" autoComplete="tel" />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Year group</span>
                <select className="m-field__control" name="year" defaultValue="Year 10 or 11">
                  <option>Year 5 or 6</option>
                  <option>Year 7 to 9</option>
                  <option>Year 10 or 11</option>
                  <option>Year 12 or 13</option>
                  <option>Gap year</option>
                </select>
              </label>
              {" "}
              <label className="m-field ct-wide">
                <span className="m-field__label">Subject</span>
                <input className="m-field__control" name="subject" type="text" autoComplete="off" />
              </label>
              {" "}
              <label className="m-field ct-wide">
                <span className="m-field__label">Anything we should know?</span>
                <textarea className="m-field__control" name="message" rows={3} />
              </label>
              {" "}
              <button className="m-btn ct-wide" type="submit">
                <span className="m-btn__label">Request a call</span>
              </button>
              {" "}
              <p className="ct-status ct-wide m-text-5" role="status" hidden>Thank you. A coordinator will call you within one working day.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
