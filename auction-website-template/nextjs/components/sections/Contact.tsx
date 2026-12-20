import type { CSSProperties } from 'react';

/** contact: ink bar "Write to the rooms", then three columns: hall photo and address, phone, email and hours, and a valuation form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="page-wrap">
        <h2 className="contact__bar m-surface-2">
          <span className="contact__word m-text-2" style={{ '--len': "18" } as CSSProperties}>Write to the rooms</span>
        </h2>
        <div className="contact__grid">
          <div className="contact__col">
            <img className="contact__photo" src="https://images.unsplash.com/photo-1783342285541-f78cd7db2573?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmljdG9yaWFuJTIwYnJpY2slMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfDF8fHwxNzkxNDQ2ODcxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="2400" alt="A red-brick Victorian hall with tall arched windows among trees" loading="lazy" />
            {" "}
            <h3 className="m-text-3">The Corn Hall</h3>
            <address className="m-text">1 Example Street<br />Norwich NR1 0ZZ</address>
            {" "}
            <a data-8b-placeholder="map" className="m-link m-text-3" href="https://www.openstreetmap.org/search?query=Norwich">Find us on the map</a>
          </div>
          <div className="contact__col">
            <h3 className="m-text-3">Ring or write</h3>
            {" "}
            <a data-8b-placeholder="phone" className="contact__big m-link m-text-2" href="tel:+441630000000">01632 000 000</a>
            {" "}
            <a data-8b-placeholder="email" className="m-link m-text" href="mailto:rooms@pellbridge.example">rooms@pellbridge.example</a>
            {" "}
            <div className="hours">
              <div>
                <span className="m-text-3">Office</span>
                <span className="m-text-4">Monday to Friday, 9–5</span>
              </div>
              <div>
                <span className="m-text-3">Viewing</span>
                <span className="m-text-4">Tuesday &amp; Wednesday, 10–6</span>
              </div>
              <div>
                <span className="m-text-3">Valuations</span>
                <span className="m-text-4">Tuesday, 9–1, no appointment</span>
              </div>
              <div>
                <span className="m-text-3">Sale days</span>
                <span className="m-text-4">Thursday, doors at 8</span>
              </div>
            </div>
          </div>
          <div className="contact__col">
            <form data-8b-placeholder="form" className="form m-surface" action="#contact" method="post">
              <h3 className="m-text-3">Ask for a valuation</h3>
              <div className="form__row">
                <label className="m-field">
                  <span className="m-field__label">Your name</span>
                  <input className="m-field__input" name="name" type="text" autoComplete="name" required />
                </label>
                {" "}
                <label className="m-field">
                  <span className="m-field__label">Email</span>
                  <input className="m-field__input" name="email" type="email" autoComplete="email" required />
                </label>
              </div>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Department</span>
                <select className="m-field__input" name="department">
                  <option>Not sure yet</option>
                  <option>Furniture</option>
                  <option>Silver</option>
                  <option>Pictures</option>
                  <option>Books &amp; maps</option>
                  <option>Ceramics &amp; glass</option>
                  <option>Jewellery &amp; watches</option>
                </select>
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">What is it?</span>
                <textarea className="m-field__input" name="message" rows={3} required />
              </label>
              {" "}
              <div className="form__foot">
                <button className="m-btn-2" type="submit">
                  <span className="m-btn-2__label">Send to the specialists</span>
                </button>
                {" "}
                <p className="form__status m-text-4" role="status" data-sent="Thank you — a specialist will write back within two working days." />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
