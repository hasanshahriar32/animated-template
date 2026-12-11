import ContactForm from '@/components/ui/ContactForm';

/** contact: "Grab a lane" with email and phone tiles, an enquiry form and a photo with the address and opening hours */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head">
        <h2 className="m-text" data-8b-motion="rise" data-8b-enter="90%">Grab<br />a lane</h2>
        <p className="m-text-3">Call the desk, drop us a line or just turn up. We hold every booked lane for fifteen minutes.</p>
      </div>
      <div className="ct-grid">
        <a data-8b-placeholder="email" className="ct-tile" href="mailto:hello@pinfall.example">
          {" "}
          <svg className="ct-icon" viewBox="0 0 44 44" aria-hidden="true">
            <rect x="5" y="10" width="34" height="24" rx="4" />
            <path d="m6 12 16 12 16-12" />
          </svg>
          {" "}
          <span className="ct-tile__foot">
            <span>
              <span className="m-text-5">Email</span>
              <span className="m-text-4">hello@<wbr />pinfall.example</span>
            </span>
            <svg className="ct-arrow" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M5 17 17 5M8 5h9v9" />
            </svg>
          </span>
          {" "}
        </a>
        {" "}
        <a data-8b-placeholder="phone" className="ct-tile" href="tel:+441140000000">
          {" "}
          <svg className="ct-icon" viewBox="0 0 44 44" aria-hidden="true">
            <path d="M14 6h-4a3 3 0 0 0-3 3c0 15 13 28 28 28a3 3 0 0 0 3-3v-4l-7-3-3 3c-5-2-9-6-11-11l3-3z" />
          </svg>
          {" "}
          <span className="ct-tile__foot">
            <span>
              <span className="m-text-5">Call</span>
              <span className="m-text-4">0114 000 0000</span>
            </span>
            <svg className="ct-arrow" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M5 17 17 5M8 5h9v9" />
            </svg>
          </span>
          {" "}
        </a>
        {" "}
        <ContactForm>
          <div className="ct-form__head">
            <h3 className="m-text-5">Drop us a line</h3>
            <p className="m-text-2">Bookings for groups, parties and leagues. The desk replies within a day.</p>
          </div>
          <div className="ct-form__row">
            <label className="m-field">
              <span className="m-field__label">Your name</span>
              <input className="m-field__input" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__input" type="email" name="email" autoComplete="email" required />
            </label>
          </div>
          <div className="ct-form__row">
            <label className="m-field">
              <span className="m-field__label">Date</span>
              <input className="m-field__input" type="date" name="date" />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Group size</span>
              <select className="m-field__input" name="group">
                <option>1 to 4 bowlers</option>
                <option>5 to 8 bowlers</option>
                <option>9 to 16 bowlers</option>
                <option>A party of 17 or more</option>
              </select>
            </label>
          </div>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Message</span>
            <textarea className="m-field__input" name="message" rows={4} />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send message</span>
          </button>
          {" "}
          <p className="m-text-3 ct-status" role="status" hidden>Thanks, we have your note. The desk will reply within a day.</p>
        </ContactForm>
        <figure className="ct-photo">
          <img src="https://images.unsplash.com/photo-1619966902237-7551385c2f58?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGVyc29uJTIwY2FycnlpbmclMjBiYWclMjBvcmFuZ2UlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE1Njc4NDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A woman walking past a tall orange wall" width="1200" height="1600" loading="lazy" />
          {" "}
          <figcaption className="ct-visit">
            <span className="m-text-4">Find us</span>
            {" "}
            <span className="m-text-2">1 Example Street, Sheffield S1 0ZZ</span>
            {" "}
            <span className="m-text-2">Mon–Thu 12–11pm · Fri–Sat 11am–1am · Sun 11am–10pm</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
