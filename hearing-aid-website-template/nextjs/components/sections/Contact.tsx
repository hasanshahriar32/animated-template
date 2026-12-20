/** contact: full-bleed photo with spreading rings, contact details and a call-back form on a white card (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct__frame">
        <img src="https://images.unsplash.com/photo-1781652458706-9576a77fa01a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YXVkaW9sb2dpc3QlMjBoZWFyaW5nJTIwdGVzdHxlbnwxfDB8fHwxNzkxNDY3MjI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="An audiologist settling test headphones on a smiling patient" width="1600" height="1067" loading="lazy" />
      </div>
      <div className="ct__rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="ct__inner">
        <div className="ct__copy">
          <h2 className="m-text-3 ct__title">Book a free hearing test.</h2>
          <p className="m-text-4 ct__lead">An hour with an audiologist, a printed map of your hearing and honest advice. Bring someone along if you like.</p>
          <dl className="ct__details">
            <div>
              <dt className="m-text-5">Visit</dt>
              <dd className="m-text">1 Example Street, Stockbridge, Edinburgh EH0 0AA</dd>
            </div>
            <div>
              <dt className="m-text-5">Open</dt>
              <dd className="m-text">Monday to Friday 9.00–17.30, Saturday 9.00–13.00</dd>
            </div>
            <div>
              <dt className="m-text-5">Call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@earshot.example">hello@earshot.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="m-surface ct__form" action="#contact" method="post" data-sent="Thank you. We will ring you within one working day to find a time that suits.">
          <h3 className="m-text-7 ct__form-title">Ask for a call back</h3>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__control" name="name" type="text" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Phone number</span>
            <input className="m-field__control" name="phone" type="tel" autoComplete="tel" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Best time to visit</span>
            <select className="m-field__control" name="time">
              <option>Any weekday morning</option>
              <option>Any weekday afternoon</option>
              <option>Saturday morning</option>
              <option>A home visit</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Anything we should know?</span>
            <textarea className="m-field__control" name="note" rows={3} />
          </label>
          {" "}
          <button className="m-btn-2" type="submit">
            <span className="m-btn__label">Request a test</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </button>
          {" "}
          <p className="m-text ct__status" role="status" aria-live="polite" hidden />
        </form>
      </div>
    </section>
  );
}
