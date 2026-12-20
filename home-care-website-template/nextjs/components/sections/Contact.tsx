/** contact: closing photo that widens to fill the screen with a call to action, then contact details and a call back form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-window on-dark">
        <img src="https://images.unsplash.com/photo-1717497636225-6e5d78f96fe4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8a2l0Y2hlbiUyMHRhYmxlJTIwdGVhJTIwd2luZG93JTIwbGlnaHR8ZW58MXwwfHx8MTc5MTQ3MTI1Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A dining room table and chairs in afternoon sun" width="1600" height="1093" loading="lazy" />
        {" "}
        <div className="ct-scrim" aria-hidden="true" />
        <div className="ct-over">
          <h2 className="m-text-2">Make room for <span className="ct-quiet">a cup of tea.</span></h2>
          <p className="m-text-4">Ring us, or leave your number and we’ll call back the same day</p>
          <div className="ct-actions">
            <a data-8b-placeholder="phone" className="m-btn-2" href="tel:+441310000000">
              <span className="m-btn__label">Call 0131 000 0000</span>
              <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
                <circle cx="2" cy="2" r="1.6" />
                <circle cx="8" cy="2" r="1.6" />
                <circle cx="2" cy="7" r="1.6" />
                <circle cx="8" cy="7" r="1.6" />
                <circle cx="2" cy="12" r="1.6" />
                <circle cx="8" cy="12" r="1.6" />
              </svg>
            </a>
            {" "}
            <a className="m-btn" href="#callback">
              <span className="m-btn__label">Ask for a call back</span>
              <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
                <circle cx="2" cy="2" r="1.6" />
                <circle cx="8" cy="2" r="1.6" />
                <circle cx="2" cy="7" r="1.6" />
                <circle cx="8" cy="7" r="1.6" />
                <circle cx="2" cy="12" r="1.6" />
                <circle cx="8" cy="12" r="1.6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="ct-body wrap">
        <div className="ct-details">
          <dl data-8b-motion="rise" data-8b-enter="86%" data-8b-items="">
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@linnet.example">hello@linnet.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Office</dt>
              <dd>1 Example Street, Leith, Edinburgh</dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd>Office 8am to 6pm, every day. Carers out from 7am to 11pm.</dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" id="callback" className="ct-form m-surface-2" data-ok="Thank you. Someone from the office will ring you back today." data-error="Please add a name and a phone number so we can ring you.">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__control" type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Phone number</span>
            <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
          </label>
          {" "}
          <label className="m-field wide">
            <span className="m-field__label">Who is the care for?</span>
            <select className="m-field__control" name="for">
              <option>Myself</option>
              <option>A parent</option>
              <option>A partner</option>
              <option>Someone else</option>
            </select>
          </label>
          {" "}
          <label className="m-field wide">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="message" rows={4} />
          </label>
          {" "}
          <div className="ct-send wide">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Ask for a call back</span>
              <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
                <circle cx="2" cy="2" r="1.6" />
                <circle cx="8" cy="2" r="1.6" />
                <circle cx="2" cy="7" r="1.6" />
                <circle cx="8" cy="7" r="1.6" />
                <circle cx="2" cy="12" r="1.6" />
                <circle cx="8" cy="12" r="1.6" />
              </svg>
            </button>
            {" "}
            <p className="ct-status m-text-4" role="status" />
          </div>
        </form>
      </div>
    </section>
  );
}
