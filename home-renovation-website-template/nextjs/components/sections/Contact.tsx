import ContactForm from '@/components/ui/ContactForm';

/** contact: site-visit form with six fields, one of them a room select, beside a duotone street photo and a contact list (phone, email, yard, areas) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-wrap">
        <div className="ct-main">
          <div className="ct-head">
            <h2 id="contact-title" className="m-text-3">Book a free site visit</h2>
            <p className="m-text">Tell us a little about the house and the room you keep sketching. Dan will call within one working day to find a time that suits you.</p>
          </div>
          <ContactForm>
            <label>Your name<input className="m-field" type="text" name="name" autoComplete="name" required /></label>
            {" "}
            <label>Phone<input className="m-field" type="tel" name="phone" autoComplete="tel" required /></label>
            {" "}
            <label>Email<input className="m-field" type="email" name="email" autoComplete="email" /></label>
            {" "}
            <label>Postcode<input className="m-field" type="text" name="postcode" autoComplete="postal-code" /></label>
            {" "}
            <label className="ct-wide">The room <select className="m-field" name="room"> <option>Kitchen</option> <option>Rear or side-return extension</option> <option>Loft conversion</option> <option>Bathroom</option> <option>Cellar</option> <option>Whole house</option> </select> </label>
            {" "}
            <label className="ct-wide">What you have in mind<textarea className="m-field" name="message" rows={4} /></label>
            {" "}
            <div className="ct-rule" data-8b-motion="rule" aria-hidden="true" />
            <div className="ct-send">
              <button className="m-btn" type="submit">
                <span className="m-btn__tile" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                  </svg>
                </span>
                <span className="m-btn__label">Request a visit</span>
              </button>
              {" "}
              <p className="m-note">sketches welcome, napkins too</p>
            </div>
          </ContactForm>
        </div>
        <div className="ct-side">
          <figure className="ct-photo">
            <div className="m-duo">
              <img src="https://images.unsplash.com/photo-1568293207619-df44ae062a9c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnJpY2slMjB0ZXJyYWNlZCUyMGhvdXNlJTIwc3RyZWV0fGVufDF8MHx8fDE3OTEzNjgxMDV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A row of red-brick terraced houses with chimneys under a bright sky" width="1600" height="1260" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="m-note" data-8b-motion="pencil">our patch: terraces and semis, south Manchester</figcaption>
          </figure>
          <dl className="ct-list">
            <div>
              <dt className="m-text-5">Phone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@squarefoot.example">hello@squarefoot.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Yard</dt>
              <dd className="m-text">Example Yard, Manchester</dd>
            </div>
            <div>
              <dt className="m-text-5">Areas</dt>
              <dd className="m-text">Chorlton, Didsbury, Withington, Levenshulme, Burnage, Whalley Range</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
