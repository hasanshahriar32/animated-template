/** contact: a big closing heading with an email sign-up, two tilted photo cards and the kiosk details (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__panel u-panel">
        <div className="contact__lead">
          <h2 className="m-text-2 contact__title" data-8b-motion="lines" data-8b-split="lines">Your seat is waiting at Pier 3</h2>
          <form data-8b-placeholder="form" className="m-field contact__form" action="#" method="post">
            <label className="m-field__label m-text-5" htmlFor="contact-email">First sailings of the season, by email</label>
            {" "}
            <span className="m-field__row">
              {" "}
              <input className="m-field__input" id="contact-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
              {" "}
              <button className="m-icon" type="submit" aria-label="Sign up for sailing news">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M6 14 14 6M7 6h7v7" />
                </svg>
              </button>
              {" "}
            </span>
          </form>
        </div>
        <div className="contact__cards" aria-hidden="true">
          <div className="contact__swing contact__swing--a">
            <figure className="contact__card m-photo">
              <img src="https://images.unsplash.com/photo-1775772057212-154611eac243?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c21hbGwlMjBpc2xhbmQlMjBiZWFjaCUyMGNvdmUlMjBib2F0fGVufDF8MHx8fDE3OTE0NjI2OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="" width="600" height="750" loading="lazy" />
            </figure>
          </div>
          <div className="contact__swing contact__swing--b">
            <figure className="contact__card m-photo">
              <img src="https://images.unsplash.com/photo-1588933333019-877118c1c9dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c21hbGwlMjBpc2xhbmQlMjBiZWFjaCUyMGNvdmUlMjBib2F0fGVufDF8MHx8fDE3OTE0NjI2OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="" width="600" height="750" loading="lazy" />
            </figure>
          </div>
        </div>
        <dl className="contact__details">
          <div>
            <dt className="m-text-5">Ticket kiosk</dt>
            <dd className="m-text">Pier 3, North Quay, Kelmouth</dd>
          </div>
          <div>
            <dt className="m-text-5">Phone</dt>
            <dd className="m-text">
              <a data-8b-placeholder="phone" href="tel:+441632000000">01632 000 000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Email</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" href="mailto:hello@pierhead.example">hello@pierhead.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Kiosk hours</dt>
            <dd className="m-text">8:30 until the last boat is in</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
