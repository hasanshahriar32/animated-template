/** contact: yellow panel with heading, paragraph and four contact rows (yard, phone, email, hours) beside a survey request form */
export default function Contact() {
  return (
    <section id="contact" className="m-surface-2" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-copy">
        <div>
          <h2 className="m-text-3" id="contact-title"><span className="is-muted">Tell us about</span> the building.</h2>
          <p className="m-text">Send the address and what the scaffold is for. We call back within a working day, survey within the week and send a written quote with a drawing. The visit costs nothing.</p>
        </div>
        <dl className="ct-details" data-8b-items="" data-8b-motion="lift">
          <div>
            <dt className="m-text-6">Yard</dt>
            <dd className="m-text-7">1 Example Road, Stourton, Leeds LS10 0ZZ</dd>
          </div>
          <div>
            <dt className="m-text-6">Phone</dt>
            <dd className="m-text-7">
              <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441130000000">0113 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-6">Email</dt>
            <dd className="m-text-7">
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:survey@baylift.example">survey@baylift.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-6">Hours</dt>
            <dd className="m-text-7">Mon–Fri 7:00–17:00, Sat 7:00–12:00</dd>
          </div>
        </dl>
      </div>
      <form data-8b-placeholder="form" className="ct-form m-surface" action="#" method="post" data-8b-motion="rise">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Phone</span>
          <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" type="email" name="email" autoComplete="email" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Site postcode</span>
          <input className="m-field__control" type="text" name="postcode" autoComplete="postal-code" />
        </label>
        {" "}
        <label className="m-field ct-wide">
          <span className="m-field__label">What is the job</span>
          <select className="m-field__control" name="job">
            <option>Access scaffold</option>
            <option>Temporary roof</option>
            <option>Chimney or roof access</option>
            <option>Façade retention</option>
            <option>Fans or a gantry</option>
            <option>Something else</option>
          </select>
        </label>
        {" "}
        <label className="m-field ct-wide">
          <span className="m-field__label">Tell us more</span>
          <textarea className="m-field__control" name="message" rows={4} />
        </label>
        {" "}
        <div className="ct-send ct-wide">
          <button className="m-btn-2" type="submit">
            <span className="m-btn-2__label">Request a survey</span>
            <span className="m-btn-2__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M4 4l6 6-6 6M10 4l6 6-6 6" />
              </svg>
            </span>
          </button>
          {" "}
          <p className="m-text-7">We only use your details to arrange the survey.</p>
        </div>
      </form>
    </section>
  );
}
