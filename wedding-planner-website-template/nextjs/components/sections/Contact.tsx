import ContactForm from '@/components/ui/ContactForm';

/** contact: an enquiry form beside the studio's email, phone, address and a gazebo photo */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__grid l-grid">
        <div className="contact__intro">
          <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">Tell us the date and the garden</h2>
          <p className="m-text">A few lines about the two of you, the season and the place are enough. We reply within two working days, and the first call is always free.</p>
          <div className="contact__direct m-text-5">
            <a data-8b-placeholder="email" href="mailto:hello@aubade.example">hello@aubade.example</a>
            {" "}
            <a data-8b-placeholder="phone" href="tel:+441220000000">+44 1220 000 000</a>
            {" "}
            <span className="m-text-2">The Glasshouse Rooms, 1 Example Street, Bath BA1 0ZZ</span>
          </div>
          <figure className="contact__photo" data-8b-motion="steps">
            <img src="https://images.unsplash.com/photo-1778842893922-5635dbde6c82?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2FyZGVuJTIwd2VkZGluZyUyMGNlcmVtb255fGVufDF8MHx8fDE3OTE0MDc4MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="An ornate iron gazebo in a formal garden of clipped hedges" width="6000" height="4000" loading="lazy" />
          </figure>
        </div>
        <ContactForm>
          <label className="m-field">
            <span className="m-field__label">Your names</span>
            <input className="m-field__control" name="names" type="text" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__control" name="email" type="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Date or season</span>
            <input className="m-field__control" name="date" type="text" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Garden or area</span>
            <input className="m-field__control" name="place" type="text" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Guests</span>
            <input className="m-field__control" name="guests" type="number" min="2" max="400" inputMode="numeric" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">How you found us</span>
            <select className="m-field__control" name="source">
              <option>A friend</option>
              <option>A venue</option>
              <option>Instagram</option>
              <option>A search</option>
              <option>Somewhere else</option>
            </select>
          </label>
          {" "}
          <label className="m-field contact__wide">
            <span className="m-field__label">A few lines about your day</span>
            <textarea className="m-field__control" name="message" rows={4} />
          </label>
          {" "}
          <div className="contact__send">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Send the enquiry</span>
            </button>
            {" "}
            <p className="m-text-2">We reply within two working days.</p>
          </div>
        </ContactForm>
      </div>
    </section>
  );
}
