/** contact: contact details, a product plus box equation and an enquiry form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="wrap contact__grid cols">
        <div className="contact__aside">
          <p className="m-text-3">Get started</p>
          <dl className="contact__details">
            <div>
              <dt className="m-text-5">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@creaseworks.example">hello@creaseworks.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Workshop</dt>
              <dd>1 Example Street, Leeds LS9 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-5">Hours</dt>
              <dd>Monday to Friday, 8:00–17:00</dd>
            </div>
          </dl>
        </div>
        <div className="contact__main">
          <div className="contact__sum">
            <figure className="contact__product" data-8b-box="contact-m5@section">
              <div className="contact__pic">
                <img src="https://images.unsplash.com/photo-1630595478342-5b257b95f783?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y29mZmVlJTIwYmFnJTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0OTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="320" height="320" alt="A kraft coffee bag and a white mug on a café counter" loading="lazy" />
              </div>
              <figcaption className="m-text-5">Your product</figcaption>
            </figure>
            {" "}
            <span className="contact__plus" aria-hidden="true" data-8b-box="contact-m6@section">+</span>
            {" "}
            <div className="contact__box">
              <div className="contact__square">
                <span>Our box</span>
              </div>
              <p className="m-text-5">Cut to fit, printed your way</p>
            </div>
          </div>
          <h2 className="m-text-2">Let's put your product in a box.</h2>
          <form data-8b-placeholder="form" className="contact__form" action="#contact" method="post">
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
              <span className="m-field__label">What do you sell?</span>
              <select className="m-field__control" name="product">
                <option>Candles and home</option>
                <option>Skincare and beauty</option>
                <option>Food and drink</option>
                <option>Clothing and accessories</option>
                <option>Something else</option>
              </select>
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">How many boxes?</span>
              <select className="m-field__control" name="quantity">
                <option>50–100</option>
                <option>100–250</option>
                <option>250–1,000</option>
                <option>More than 1,000</option>
              </select>
            </label>
            {" "}
            <label className="m-field is-wide">
              <span className="m-field__label">Tell us about your product</span>
              <textarea className="m-field__control" name="message" rows={4} />
            </label>
            {" "}
            <div className="contact__send is-wide">
              <button className="m-btn" type="submit">
                <span className="m-btn__label">Send enquiry</span>
                <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </button>
              {" "}
              <p className="contact__status" role="status" hidden>Thank you. A packer will reply within one working day.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
