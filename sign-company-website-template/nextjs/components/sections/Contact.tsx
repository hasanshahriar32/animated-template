/** contact: commission form with name, email, job select, wording and notes, beside studio, phone, email and opening details (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head">
        <h2 className="ct-title m-text-3" data-8b-split="chars">Tell me what it says</h2>
        {" "}
        <span className="ct-line" aria-hidden="true" />
        {" "}
        <p className="ct-lead m-text-5">Send the wording, a photo of the wall or window and roughly when. I reply within two working days with a sketch plan and a price.</p>
      </div>
      <form data-8b-placeholder="form" className="ct-form" action="#" method="post">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">The job</span>
          <select className="m-field__control" name="job">
            <option>A shop sign or fascia</option>
            <option>Gold leaf on glass</option>
            <option>Calligraphy</option>
            <option>Restoring an old sign</option>
            <option>A class</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">The wording</span>
          <input className="m-field__control" type="text" name="wording" />
        </label>
        {" "}
        <label className="m-field ct-wide">
          <span className="m-field__label">Anything else</span>
          <textarea className="m-field__control" name="message" rows={4} />
        </label>
        {" "}
        <div className="ct-send ct-wide">
          <button className="m-btn-3" type="submit">
            <span className="m-btn__label">Send the brief</span>
          </button>
          {" "}
          <p className="ct-status m-text" role="status" hidden>Thank you, the brief is on my desk. I will reply within two working days.</p>
        </div>
      </form>
      <dl className="ct-details">
        <div>
          <dt className="m-text-4">Studio</dt>
          <dd className="m-text">1 Example Street<br />Hastings TN34 0AA</dd>
        </div>
        <div>
          <dt className="m-text-4">Phone</dt>
          <dd className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441424000000">01424 000 000</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-4">Email</dt>
          <dd className="m-text">
            <a data-8b-placeholder="email" className="m-link" href="mailto:studio@pellow.example">studio@pellow.example</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-4">Open</dt>
          <dd className="m-text">Thursday to Saturday, 10:00–17:00</dd>
        </div>
      </dl>
    </section>
  );
}
