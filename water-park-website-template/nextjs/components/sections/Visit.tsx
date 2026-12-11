/** visit: Find the deep end: aerial photo, where, when and talk-to-us blocks, and a party booking form */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit">
      <div className="wrap">
        <h2 className="m-text-2 visit__title" data-8b-motion="surface" data-8b-enter="90%">Find the deep end</h2>
        <div className="visit__grid">
          <figure className="visit__photo" data-8b-motion="settle">
            <img src="https://images.unsplash.com/photo-1580889024581-1b25ac95156a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGF6eSUyMHJpdmVyfGVufDF8MHx8fDE3OTE0NzE1MTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" alt="An aerial view of curving pools, a lazy river, palms and rows of white cabanas" width="1600" height="1200" loading="lazy" />
          </figure>
          <div className="visit__info">
            <div className="visit__block" data-8b-motion="surface" data-8b-enter="90%">
              <h3 className="m-text-5">Where</h3>
              <address className="m-text-6">1 Example Road<br />Leeds LS11 0ZZ</address>
              <p className="m-text">The 42 bus stops at the gate, ten minutes from Leeds station. Six hundred free parking spaces.</p>
            </div>
            <div className="visit__block" data-8b-motion="surface" data-8b-enter="90%">
              <h3 className="m-text-5">When</h3>
              <dl className="visit__hours m-text">
                <div>
                  <dt>Monday to Thursday</dt>
                  <dd>10:00–19:00</dd>
                </div>
                <div>
                  <dt>Friday</dt>
                  <dd>10:00–23:00</dd>
                </div>
                <div>
                  <dt>Weekends and holidays</dt>
                  <dd>09:00–20:00</dd>
                </div>
              </dl>
            </div>
            <div className="visit__block" data-8b-motion="surface" data-8b-enter="90%">
              <h3 className="m-text-5">Talk to us</h3>
              {" "}
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              {" "}
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@cannonball.example">hello@cannonball.example</a>
            </div>
          </div>
          <form data-8b-placeholder="form" className="visit__form" action="#" method="post" data-8b-motion="surface" data-8b-enter="90%">
            <h3 className="m-text-7">Book a party</h3>
            <p className="m-text">Birthdays for up to twenty: a cabana, an hour on the slides and pizza. Tell us the date and we will call you back.</p>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Your name</span>
              <input className="m-field__input" name="name" type="text" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__input" name="email" type="email" autoComplete="email" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Date</span>
              <input className="m-field__input" name="date" type="date" />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Guests</span>
              <input className="m-field__input" name="guests" type="number" min="1" max="20" inputMode="numeric" />
            </label>
            {" "}
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Ask for a date</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
