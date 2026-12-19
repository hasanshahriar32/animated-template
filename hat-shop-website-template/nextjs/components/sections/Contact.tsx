/** contact: cobalt booking panel: heading, workshop details (address, hours, phone, email) and a request form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-panel">
        <h2 className="m-weave ct-title" data-8b-motion="weave" data-8b-enter="86%">
          <span className="m-weave__line"><span className="m-weave__big">book</span> <span className="m-weave__small">a forty-minute fitting at the workshop</span></span>
          {" "}
          <span className="m-weave__line"><span className="m-weave__small">or simply ask us</span> <span className="m-weave__big">anything</span></span>
        </h2>
        <div className="ct-grid">
          <dl className="ct-info">
            <div>
              <dt className="m-text-2">Workshop</dt>
              <dd className="m-text">Calle Ejemplo 1, 48000 Bilbao</dd>
            </div>
            <div>
              <dt className="m-text-2">Open</dt>
              <dd className="m-text">Tuesday to Saturday, 10:00–14:00 and 17:00–20:00</dd>
            </div>
            <div>
              <dt className="m-text-2">Phone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+34944000000">+34 944 000 000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-2">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:taller@buruko.example">taller@buruko.example</a>
              </dd>
            </div>
          </dl>
          <form data-8b-placeholder="form" className="ct-form" action="#" method="post" data-sent="Thank you. We will call or write within a day to confirm the time.">
            <label className="m-field">
              <span className="m-field__label">Your name</span>
              <input className="m-field__input" name="name" type="text" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Phone or email</span>
              <input className="m-field__input" name="contact" type="text" autoComplete="email" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Preferred day</span>
              <select className="m-field__input" name="day">
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
              </select>
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">What for</span>
              <select className="m-field__input" name="topic">
                <option>A house shape</option>
                <option>An occasion piece</option>
                <option>A txapela</option>
                <option>A repair</option>
                <option>The Saturday class</option>
              </select>
            </label>
            {" "}
            <label className="m-field ct-wide">
              <span className="m-field__label">Anything we should know</span>
              <textarea className="m-field__input" name="message" rows={3} />
            </label>
            {" "}
            <div className="ct-send ct-wide">
              <button className="m-btn-2" type="submit">
                <span className="m-btn-2__label">Send the request</span>
              </button>
              <p className="m-text-2 ct-status" role="status" />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
