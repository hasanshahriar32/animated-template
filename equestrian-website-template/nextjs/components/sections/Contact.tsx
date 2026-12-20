/** contact: heading with a ray burst, address, phone, email and hours, and an enquiry form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__head">
        <svg className="ct__rays" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
          {" "}
          <g className="ct__burst">
            {" "}
            <line x1="0" y1="-16" x2="0" y2="-100" pathLength="1" />
            {" "}
            <line x1="3.44" y1="-21.73" x2="13.14" y2="-82.97" pathLength="1" />
            {" "}
            <line x1="4.94" y1="-15.22" x2="25.96" y2="-79.89" pathLength="1" />
            {" "}
            <line x1="9.99" y1="-19.6" x2="38.14" y2="-74.84" pathLength="1" />
            {" "}
            <line x1="9.4" y1="-12.94" x2="58.78" y2="-80.9" pathLength="1" />
            {" "}
            <line x1="15.56" y1="-15.56" x2="59.4" y2="-59.4" pathLength="1" />
            {" "}
            <line x1="12.94" y1="-9.4" x2="67.96" y2="-49.37" pathLength="1" />
            {" "}
            <line x1="19.6" y1="-9.99" x2="74.84" y2="-38.14" pathLength="1" />
            {" "}
            <line x1="15.22" y1="-4.94" x2="95.11" y2="-30.9" pathLength="1" />
            {" "}
            <line x1="21.73" y1="-3.44" x2="82.97" y2="-13.14" pathLength="1" />
            {" "}
            <line x1="16" y1="0" x2="84" y2="0" pathLength="1" />
            {" "}
            <line x1="21.73" y1="3.44" x2="82.97" y2="13.14" pathLength="1" />
            {" "}
            <line x1="15.22" y1="4.94" x2="95.11" y2="30.9" pathLength="1" />
            {" "}
            <line x1="19.6" y1="9.99" x2="74.84" y2="38.14" pathLength="1" />
            {" "}
            <line x1="12.94" y1="9.4" x2="67.96" y2="49.37" pathLength="1" />
            {" "}
            <line x1="15.56" y1="15.56" x2="59.4" y2="59.4" pathLength="1" />
            {" "}
            <line x1="9.4" y1="12.94" x2="58.78" y2="80.9" pathLength="1" />
            {" "}
            <line x1="9.99" y1="19.6" x2="38.14" y2="74.84" pathLength="1" />
            {" "}
            <line x1="4.94" y1="15.22" x2="25.96" y2="79.89" pathLength="1" />
            {" "}
            <line x1="3.44" y1="21.73" x2="13.14" y2="82.97" pathLength="1" />
            {" "}
            <line x1="0" y1="16" x2="0" y2="100" pathLength="1" />
            {" "}
            <line x1="-3.44" y1="21.73" x2="-13.14" y2="82.97" pathLength="1" />
            {" "}
            <line x1="-4.94" y1="15.22" x2="-25.96" y2="79.89" pathLength="1" />
            {" "}
            <line x1="-9.99" y1="19.6" x2="-38.14" y2="74.84" pathLength="1" />
            {" "}
            <line x1="-9.4" y1="12.94" x2="-58.78" y2="80.9" pathLength="1" />
            {" "}
            <line x1="-15.56" y1="15.56" x2="-59.4" y2="59.4" pathLength="1" />
            {" "}
            <line x1="-12.94" y1="9.4" x2="-67.96" y2="49.37" pathLength="1" />
            {" "}
            <line x1="-19.6" y1="9.99" x2="-74.84" y2="38.14" pathLength="1" />
            {" "}
            <line x1="-15.22" y1="4.94" x2="-95.11" y2="30.9" pathLength="1" />
            {" "}
            <line x1="-21.73" y1="3.44" x2="-82.97" y2="13.14" pathLength="1" />
            {" "}
            <line x1="-16" y1="0" x2="-84" y2="0" pathLength="1" />
            {" "}
            <line x1="-21.73" y1="-3.44" x2="-82.97" y2="-13.14" pathLength="1" />
            {" "}
            <line x1="-15.22" y1="-4.94" x2="-95.11" y2="-30.9" pathLength="1" />
            {" "}
            <line x1="-19.6" y1="-9.99" x2="-74.84" y2="-38.14" pathLength="1" />
            {" "}
            <line x1="-12.94" y1="-9.4" x2="-67.96" y2="-49.37" pathLength="1" />
            {" "}
            <line x1="-15.56" y1="-15.56" x2="-59.4" y2="-59.4" pathLength="1" />
            {" "}
            <line x1="-9.4" y1="-12.94" x2="-58.78" y2="-80.9" pathLength="1" />
            {" "}
            <line x1="-9.99" y1="-19.6" x2="-38.14" y2="-74.84" pathLength="1" />
            {" "}
            <line x1="-4.94" y1="-15.22" x2="-25.96" y2="-79.89" pathLength="1" />
            {" "}
            <line x1="-3.44" y1="-21.73" x2="-13.14" y2="-82.97" pathLength="1" />
            {" "}
          </g>
          {" "}
        </svg>
        {" "}
        <h2 className="m-text-6 ct__title" id="contact-title">Visit the Yard</h2>
        <p className="m-text-4 ct__lead">Lessons run Tuesday to Sunday. Ring, write or send the form and we will match you to a horse and a time.</p>
      </div>
      <div className="ct__grid">
        <dl className="ct__info">
          <div>
            <dt className="m-text-5">Address</dt>
            <dd className="m-text">1 Example Lane, Thornham, Norfolk PE36 0ZZ</dd>
          </div>
          <div>
            <dt className="m-text-5">Telephone</dt>
            <dd className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441485000000">01485 000 000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Email</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" className="m-link" href="mailto:yard@marram.example">yard@marram.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Hours</dt>
            <dd className="m-text">Tuesday to Sunday, 8am to 6pm. Mondays are the horses' day off.</dd>
          </div>
        </dl>
        <form data-8b-placeholder="form" className="ct__form" action="#" method="post">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__control" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__control" name="email" type="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Telephone</span>
            <input className="m-field__control" name="phone" type="tel" autoComplete="tel" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">I would like</span>
            <select className="m-field__control" name="topic">
              <option>A first lesson</option>
              <option>Lessons for a child</option>
              <option>A beach or marsh ride</option>
              <option>A livery space</option>
              <option>A clinic or arena hire</option>
            </select>
          </label>
          {" "}
          <label className="m-field ct__wide">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="message" rows={3} />
          </label>
          {" "}
          <div className="ct__send">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Send enquiry</span>
              <span className="m-btn__disc" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </button>
            {" "}
            <p className="m-text-7 ct__status" role="status" data-error="Please add your name and a valid email address." data-done="Thank you. We answer every enquiry within one working day." />
          </div>
        </form>
      </div>
    </section>
  );
}
