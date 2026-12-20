/** contact: booking heading with phone, email, hours and area, a photo, and a request form */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <h2 className="m-text-3 contact__title" data-8b-motion="rise" data-8b-enter="90%">Book a sweep before the first cold night</h2>
          <p className="m-text-6 contact__lead" data-8b-motion="rise" data-8b-enter="90%">September and October fill fast. Tell us about the fire and we will text a two-hour window within one working day.</p>
          <dl className="m-text contact__facts">
            <dt className="contact__key">Phone</dt>
            <dd className="contact__val">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+18450000000">(845) 000-0000</a>
            </dd>
            <dt className="contact__key">Email</dt>
            <dd className="contact__val">
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@updraft.example">hello@updraft.example</a>
            </dd>
            <dt className="contact__key">Hours</dt>
            <dd className="contact__val">Monday to Friday 7:30–17:30, Saturday 8:00–13:00</dd>
            <dt className="contact__key">Area</dt>
            <dd className="contact__val">Ulster, Dutchess, Columbia and Greene counties</dd>
          </dl>
          <figure className="m-frame contact__ph" data-8b-motion="veil" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1697834158336-705dbfa2cc9a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZmlyZXBsYWNlJTIwZmlyZXxlbnwxfDB8fHwxNzkxNDc0NTc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A log fire burning in a fireplace in a dark room" width="5771" height="3847" loading="lazy" />
          </figure>
        </div>
        <form data-8b-placeholder="form" className="m-surface contact__form" action="#" method="post">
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
            <span className="m-field__label">Town or ZIP</span>
            <input className="m-field__control" type="text" name="town" autoComplete="postal-code" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">What needs doing</span>
            <select className="m-field__control" name="job">
              <option>A sweep and report</option>
              <option>Stove or insert service</option>
              <option>Camera inspection</option>
              <option>A repair or a liner</option>
              <option>Not sure yet</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">What you burn</span>
            <select className="m-field__control" name="fuel">
              <option>Wood</option>
              <option>Pellets</option>
              <option>Gas</option>
              <option>Oil</option>
            </select>
          </label>
          {" "}
          <label className="m-field contact__full">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="notes" rows={4} />
          </label>
          {" "}
          <div className="contact__full contact__send">
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Send request</span>
            </button>
            {" "}
            <p className="m-text-5 contact__status" role="status" data-sent="Thanks. We will text you a two-hour window within one working day." />
          </div>
        </form>
      </div>
    </section>
  );
}
