/** visit: counter photo in a splash, opening hours, phone, email, directions and a contact form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" className="x-wrap" data-8b-section="visit">
      <h2 className="v-head m-text-2" data-8b-motion="ink">Come to the counter</h2>
      <figure className="v-photo">
        <img src="https://images.unsplash.com/photo-1595475038705-1af15f928681?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c21vb3RoaWUlMjBiYXIlMjBiYXJpc3RhfGVufDF8MHx8fDE3OTE1Njc4ODB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1180&amp;q=60" width="1600" height="1067" alt="A man in a checked shirt working behind a white counter with a wooden wall behind him" loading="lazy" />
      </figure>
      <div className="v-grid">
        <div className="v-col">
          <dl className="m-spec">
            <div className="m-spec__row">
              <dt className="m-text-3">Address</dt>
              <dd className="m-text-4">1 Example Street, Edinburgh EH6 0ZZ</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">Monday to Friday</dt>
              <dd className="m-text-4">07:30–16:00</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">Saturday and Sunday</dt>
              <dd className="m-text-4">09:00–15:00</dd>
            </div>
          </dl>
          {" "}
          <a data-8b-placeholder="map" className="m-link" href="https://maps.google.com/?q=Edinburgh">Get directions</a>
        </div>
        <div className="v-col">
          <p className="m-text-6">Ring ahead and your bottles are waiting by the till.</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@brix.example">hello@brix.example</a>
        </div>
        <form data-8b-placeholder="form" className="v-form" action="mailto:hello@brix.example" method="post" encType="text/plain">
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
            <span className="m-field__label">What would you like?</span>
            <select className="m-field__control" name="topic">
              <option>A weekly case</option>
              <option>An order for an office or a party</option>
              <option>Something else</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Message</span>
            <textarea className="m-field__control" name="message" rows={3} />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send</span>
          </button>
        </form>
      </div>
    </section>
  );
}
