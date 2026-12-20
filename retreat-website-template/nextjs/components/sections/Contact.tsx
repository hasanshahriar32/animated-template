/** contact: a misty lake band with "Come and sit.", then details (visit, call, write, arrive) beside an enquiry form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__band">
        <figure className="contact__photo">
          <img src="https://images.unsplash.com/photo-1566928033753-01ae400b9b0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWlzdCUyMG92ZXIlMjBzdGlsbCUyMGxha2UlMjBtb3JuaW5nfGVufDF8MHx8fDE3OTE0NjMwMDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Mist lifting off a still lake at dawn, small wooded islands standing in the water" width="1600" height="1067" loading="lazy" />
        </figure>
        <p className="m-text-2 contact__side contact__side--left">Fewer words</p>
        <p className="m-text-2 contact__side contact__side--right">More room</p>
        <div className="contact__call">
          <h2 className="m-text-3 contact__title">Come and sit.</h2>
          <div className="contact__actions">
            <a className="m-btn" href="#enquiry">
              <span className="m-btn__label">Write to the house</span>
            </a>
            {" "}
            <a className="m-link" href="#faq">Read before you come</a>
          </div>
        </div>
      </div>
      <div className="contact__body">
        <div className="contact__details">
          <div className="contact__block">
            <h3 className="m-text-2">Visit</h3>
            <address className="m-text">Tarn House<br />1 Example Lane, Coniston<br />Cumbria LA21 0ZZ</address>
          </div>
          <div className="contact__block">
            <h3 className="m-text-2">Call</h3>
            {" "}
            <a data-8b-placeholder="phone" className="m-text contact__value" href="tel:+441539400000">+44 15394 00000</a>
            {" "}
            <p className="m-text-6">Weekdays, 10:00 to 16:00</p>
          </div>
          <div className="contact__block">
            <h3 className="m-text-2">Write</h3>
            {" "}
            <a data-8b-placeholder="email" className="m-text contact__value" href="mailto:sit@tarn.example">sit@tarn.example</a>
          </div>
          <div className="contact__block">
            <h3 className="m-text-2">Arrive</h3>
            <p className="m-text">Train to Oxenholme, then the house minibus at 15:10 on retreat Fridays. The last three hundred metres are on foot.</p>
          </div>
        </div>
        <form data-8b-placeholder="form" id="enquiry" className="contact__form" action="#enquiry" method="post">
          <h3 className="m-text-5">Ask for a place</h3>
          {" "}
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
            <span className="m-field__label">Which retreat</span>
            <select className="m-field__control" name="retreat">
              <option value="first-sit">A weekend for beginners</option>
              <option value="five-days">Five silent days</option>
              <option value="lake-walks">The walking retreat</option>
              <option value="long-quiet">Ten days in winter</option>
              <option value="saturday">A Saturday, no stay</option>
              <option value="unsure">Not sure yet</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">A note for us</span>
            <textarea className="m-field__control" name="note" rows={3} />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send enquiry</span>
          </button>
          {" "}
          <p className="m-text-6 contact__status" role="status" hidden>Thank you. We answer every enquiry within two days.</p>
        </form>
      </div>
    </section>
  );
}
