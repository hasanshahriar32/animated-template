/** contact: booking heading, clinic address, hours, phone and email, and a booking form */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="slab ct__slab">
        <div className="ct__grid">
          <div className="ct__info">
            <h2 className="m-text-2 ct__title" data-8b-motion="ink" data-8b-split="words">Book your draw.</h2>
            <p className="m-text ct__intro">Tell us the panel and where you'd like to give blood. A nurse calls back within the hour to confirm a time.</p>
            <dl className="ct__facts">
              <div>
                <dt className="m-text-4">Clinic</dt>
                <dd className="m-text">1 Example Mews<br />London W1G 0ZZ</dd>
              </div>
              <div>
                <dt className="m-text-4">Hours</dt>
                <dd className="m-text">Every day, 07:00–19:00</dd>
              </div>
              <div>
                <dt className="m-text-4">Phone</dt>
                <dd className="m-text">
                  <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">020 0000 0000</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-4">Email</dt>
                <dd className="m-text">
                  <a data-8b-placeholder="email" className="m-link" href="mailto:hello@ferrin.example">hello@ferrin.example</a>
                </dd>
              </div>
            </dl>
          </div>
          <form data-8b-placeholder="form" className="ct__form m-surface-2" action="#" method="post">
            <label className="m-field">
              <span className="m-field__label">Full name</span>
              <input className="m-field__control" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Phone</span>
              <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
            </label>
            {" "}
            <label className="m-field ct__wide">
              <span className="m-field__label">Email</span>
              <input className="m-field__control" type="email" name="email" autoComplete="email" />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Panel</span>
              <select className="m-field__control" name="panel">
                <option value="">Not sure yet, help me choose</option>
                <option>Essentials</option>
                <option>Energy &amp; Iron</option>
                <option>Thyroid</option>
                <option>Women's Hormones</option>
                <option>Men's Hormones</option>
                <option>Heart &amp; Metabolism</option>
                <option>The Whole Picture</option>
              </select>
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Where</span>
              <select className="m-field__control" name="where">
                <option value="clinic">At the clinic</option>
                <option value="home">Nurse home visit</option>
                <option value="kit">Finger-prick kit by post</option>
              </select>
            </label>
            {" "}
            <label className="m-field ct__wide">
              <span className="m-field__label">Anything we should know</span>
              <textarea className="m-field__control" name="note" rows={3} />
            </label>
            {" "}
            <div className="ct__submit">
              <button className="m-btn-2" type="submit">
                <span className="m-btn-2__tile" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M4 5l5 5-5 5M10 5l5 5-5 5" />
                  </svg>
                </span>
                <span className="m-btn-2__label">Request a booking</span>
              </button>
              {" "}
              <p className="m-text-4 ct__fine">We only use these details to arrange your draw.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
