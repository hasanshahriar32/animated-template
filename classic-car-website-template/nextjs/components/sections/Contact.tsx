/** contact: heading over a workshop photo, contact details and an assessment request form (phone, address, hours, email are placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" data-ground="dark">
      <div className="ct__top">
        <h2 className="ct__title m-text-3"><span className="ct__line ct__line--1" data-8b-box="contact-m1@section">Bring her</span> <span className="ct__line ct__line--2" data-8b-box="contact-m2@section">in</span></h2>
        <figure className="ct__ph">
          <img src="https://images.unsplash.com/photo-1669616927657-5ded4a05eaec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNsYXNzaWMlMjBjYXIlMjByZXN0b3JhdGlvbiUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE1NTY3Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=60" alt="Classic cars waiting their turn inside the workshop" width="5798" height="3722" loading="lazy" />
        </figure>
      </div>
      <div className="ct__grid">
        <div className="ct__info">
          <p className="ct__lede m-text-5">Book a free assessment. We put the car on a lift, look at it together with you and tell you honestly which path it needs.</p>
          <dl className="ct__details">
            <div>
              <dt className="m-text-2">Workshop</dt>
              <dd className="m-text">
                <address>1 Example Street, Ludlow SY8 0ZZ</address>
              </dd>
            </div>
            <div>
              <dt className="m-text-2">Hours</dt>
              <dd className="m-text">Weekdays 8:00–17:30, Saturdays by appointment</dd>
            </div>
            <div>
              <dt className="m-text-2">Telephone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441584000000">01584 000 000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-2">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:bench@brightwork.example">bench@brightwork.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="ct__form" action="#" method="post" data-8b-motion="rise">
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
            <span className="m-field__label">Telephone</span>
            <input className="m-field__control" type="tel" name="phone" autoComplete="tel" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Car: make, model and year</span>
            <input className="m-field__control" type="text" name="car" required />
          </label>
          {" "}
          <label className="m-field is-wide">
            <span className="m-field__label">What you think it needs</span>
            <select className="m-field__control" name="path">
              <option>Not sure yet</option>
              <option>Preserve</option>
              <option>Repair</option>
              <option>Restore</option>
            </select>
          </label>
          {" "}
          <label className="m-field is-wide">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="message" rows={4} />
          </label>
          {" "}
          <div className="ct__send is-wide">
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Request an assessment</span>
            </button>
            {" "}
            <p className="ct__status m-text" role="status" aria-live="polite" data-sent="Thank you. We will call you within two working days to arrange a time." data-missing="Please add your name, email and car so we can reply." />
          </div>
        </form>
      </div>
    </section>
  );
}
