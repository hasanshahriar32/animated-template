/** contact: address, parking note, opening hours, phone and email beside a booking form on a yellow wedge (placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="ct" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__grid wrap">
        <div className="ct__info">
          <h2 className="m-text-2" id="contact-title">Find the gate</h2>
          <address className="ct__address m-text-3">Ordsall Tram Depot<br />Example Road, Salford M5 0ZZ</address>
          <p className="m-text">Ten minutes' walk from the MediaCityUK tram stop; free parking for eighty cars in the yard.</p>
          <dl className="ct__hours" data-8b-items="">
            <div>
              <dt className="m-text-4">Mon–Thu</dt>
              <dd className="m-text-3">12:00–22:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Friday</dt>
              <dd className="m-text-3">12:00–23:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Saturday</dt>
              <dd className="m-text-3">09:00–23:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Sunday</dt>
              <dd className="m-text-3">09:00–20:00</dd>
            </div>
          </dl>
          <div className="ct__links">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@chicane.example">hello@chicane.example</a>
          </div>
        </div>
        <div className="ct__side">
          <div className="ct__panel" aria-hidden="true" />
          <form data-8b-placeholder="form" className="ct__form" action="#" method="post">
            <h3 className="m-text-3">Request a booking</h3>
            <div className="ct__fields">
              <label className="m-field">
                <span className="m-field__label">Name</span>
                <input className="m-field__control" type="text" name="name" autoComplete="name" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Email</span>
                <input className="m-field__control" type="email" name="email" autoComplete="email" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Phone</span>
                <input className="m-field__control" type="tel" name="phone" autoComplete="tel" />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Date</span>
                <input className="m-field__control" type="date" name="date" />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Session</span>
                <select className="m-field__control" name="session">
                  <option>Arrive and Drive</option>
                  <option>Grand Prix</option>
                  <option>Endurance</option>
                  <option>Birthday grid</option>
                  <option>Team race</option>
                  <option>Junior academy</option>
                </select>
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Drivers</span>
                <input className="m-field__control" type="number" name="drivers" min="1" max="48" defaultValue="4" />
              </label>
              {" "}
              <label className="m-field ct__wide">
                <span className="m-field__label">Anything we should know</span>
                <textarea className="m-field__control" name="message" rows={3} />
              </label>
            </div>
            {" "}
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Send request</span>
            </button>
            {" "}
            <p className="ct__status m-text-3" role="status" data-state="sent" hidden>Thanks, we will confirm your slot by email within two hours.</p>
            <p className="ct__status m-text-3" role="alert" data-state="missing" hidden>Please add your name and an email address so we can confirm.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
