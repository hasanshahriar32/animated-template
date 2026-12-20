/** contact: call, text and email lines beside a booking form with nine fields */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head">
        <h2 className="m-text-2" data-8b-motion="stepRise" data-8b-enter="90%">Book a Car</h2>
        <p className="m-text-3" data-8b-motion="stepRise" data-8b-enter="90%">Send the trip and we reply with a fixed fare within ten minutes, day or night. For a car in the next hour, call.</p>
        <dl className="ct-lines">
          <div data-8b-motion="stepRise" data-8b-enter="90%">
            <dt className="m-text-4">Call, 24 hours</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link-2" href="tel:+61300000000">(03) 0000 0000</a>
            </dd>
          </div>
          <div data-8b-motion="stepRise" data-8b-enter="90%">
            <dt className="m-text-4">Text</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link-2" href="sms:+61400000000">0400 000 000</a>
            </dd>
          </div>
          <div data-8b-motion="stepRise" data-8b-enter="90%">
            <dt className="m-text-4">Email</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:book@landside.example">book@landside.example</a>
            </dd>
          </div>
        </dl>
      </div>
      <form data-8b-placeholder="form" className="ct-form m-surface" action="#" method="post">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Mobile</span>
          <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Pickup</span>
          <input className="m-field__control" type="text" name="pickup" placeholder="Address or terminal" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Drop-off</span>
          <input className="m-field__control" type="text" name="dropoff" placeholder="Address or terminal" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Date</span>
          <input className="m-field__control" type="date" name="date" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Time</span>
          <input className="m-field__control" type="time" name="time" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Car</span>
          <select className="m-field__control" name="car">
            <option>Sedan, 1–4 people</option>
            <option>People mover, 5–7 people</option>
            <option>Executive, 1–3 people</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Flight number</span>
          <input className="m-field__control" type="text" name="flight" placeholder="For example QF 409" />
        </label>
        {" "}
        <label className="m-field ct-wide">
          <span className="m-field__label">Anything else</span>
          <textarea className="m-field__control" name="notes" rows={3} />
        </label>
        {" "}
        <div className="ct-send">
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send booking</span>
          </button>
          {" "}
          <p className="m-text-6">We reply by text with the fare and the driver's name.</p>
        </div>
        <p className="ct-status m-text" role="status" hidden>Thank you. A fixed fare is on its way to your mobile, usually within ten minutes.</p>
      </form>
    </section>
  );
}
