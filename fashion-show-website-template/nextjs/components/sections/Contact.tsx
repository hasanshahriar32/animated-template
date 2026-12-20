/** contact: a white card with a message form and contact details over a wide night photo (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" data-ground="dark">
      <div className="contact__photo">
        <img src="https://images.unsplash.com/photo-1762237874410-17ddf6c782a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGZyaWVuZHMlMjBsYXVnaGluZyUyMG5pZ2h0JTIwY2l0eXxlbnwxfDB8fHwxNzkxNDcxMTI5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1670&q=60" width="1800" height="1200" loading="lazy" alt="A woman dancing and laughing in a crowd at a night party" />
      </div>
      <div className="contact__inner l-wrap">
        <div className="contact__card m-surface" data-ground="light">
          <h2 className="m-text-3">Write to the week</h2>
          <p className="m-text">Tickets, press accreditation, buyers' appointments or volunteering: one inbox, answered within two working days.</p>
          <form data-8b-placeholder="form" className="contact__form" action="#" method="post">
            <div className="contact__pair">
              <label className="m-field">
                <span className="m-field__label">Name</span>
                <input className="m-field__control" type="text" name="name" autoComplete="name" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Email</span>
                <input className="m-field__control" type="email" name="email" autoComplete="email" required />
              </label>
            </div>
            {" "}
            <label className="m-field">
              <span className="m-field__label">About</span>
              <select className="m-field__control" name="topic">
                <option>Tickets and passes</option>
                <option>Press accreditation</option>
                <option>Buyers' appointments</option>
                <option>Volunteering</option>
              </select>
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Message</span>
              <textarea className="m-field__control" name="message" rows={4} />
            </label>
            {" "}
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Send message</span>
            </button>
            {" "}
            <p className="contact__status m-text-4" role="status" data-sent="Thank you. We will answer within two working days." />
          </form>
          <dl className="contact__details">
            <div>
              <dt className="m-text-5">Office</dt>
              <dd className="m-text-4">Example Street 1, Rotterdam</dd>
            </div>
            <div>
              <dt className="m-text-5">Email</dt>
              <dd className="m-text-4">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@kade-week.example">hello@kade-week.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Phone</dt>
              <dd className="m-text-4">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+31100000000">+31 10 000 00 00</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
