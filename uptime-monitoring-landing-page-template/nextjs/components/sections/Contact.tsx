/** contact: contact text with an email link and a form with name, email, team size and message */
export default function Contact() {
  return (
    <section className="contact" id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-grid u-wrap">
        <div className="ct-info" data-8b-motion="wave">
          <h2 className="m-text-2 ct-title" id="contact-title">Talk to someone <span className="m-text-2__dim">who has been paged.</span></h2>
          <p className="m-text-4 ct-lead">Setup, moving over from another tool, or a plan for your team — everyone who answers has carried the pager.</p>
          <p className="ct-mail">
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quietpage.example">
              <span className="m-link__label">hello@quietpage.example</span>
              <span className="m-link__arrow" aria-hidden="true">→</span>
            </a>
          </p>
          <p className="ct-note">Replies within one working day, usually the same morning, Copenhagen time.</p>
        </div>
        <form data-8b-placeholder="form" className="ct-form" action="#" method="post" aria-label="Contact form">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__control" name="name" type="text" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Work email</span>
            <input className="m-field__control" name="email" type="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field ct-wide">
            <span className="m-field__label">Team size</span>
            <select className="m-field__control" name="team">
              <option>Just me</option>
              <option>2–5 engineers</option>
              <option>6–20 engineers</option>
              <option>More than 20</option>
            </select>
          </label>
          {" "}
          <label className="m-field ct-wide">
            <span className="m-field__label">What should we know?</span>
            <textarea className="m-field__control" name="message" rows={4} />
          </label>
          {" "}
          <div className="ct-actions">
            <button className="m-btn-2" type="submit">
              <span className="m-btn__label">Send message</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </button>
            {" "}
            <p className="ct-status" role="status" aria-live="polite" data-sent="Thanks — your message is with us. Expect a reply from a person, not a bot." data-error="Please add your name and a valid work email." />
          </div>
        </form>
      </div>
    </section>
  );
}
