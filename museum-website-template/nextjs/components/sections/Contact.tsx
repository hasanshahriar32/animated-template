import type { CSSProperties } from 'react';
import StatusForm from '@/components/ui/StatusForm';

/** contact: four ways to reach the museum: a message form, phone, address with email and a newsletter form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head">
        <h2 className="m-text-4">Write to the curators.</h2>
        <p className="m-text-5">Questions about a visit, a specimen or a session: a person reads every message.</p>
      </div>
      <div className="ct-grid" data-8b-items=":scope > .ct-col">
        <div className="ct-col" style={{ '--contact-div-ct-col-translate-from-2': "9vh", '--contact-div-ct-col-translate-from-2-m': "3.15vh" } as CSSProperties}>
          <h3 className="m-text-4">Send a message</h3>
          <StatusForm className="ct-form" sent="Thank you. A curator will reply within two working days." missing="Please add your name, a valid email and a message.">
            <label className="m-field">
              <span className="m-field__label">Your name</span>
              <input className="m-field__input" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__input" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Message</span>
              <textarea className="m-field__input" name="message" rows={4} required />
            </label>
            {" "}
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </span>
              <span className="m-btn-2__label">Send</span>
            </button>
            {" "}
          </StatusForm>
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-translate-from-2': "18vh", '--contact-div-ct-col-translate-from-2-m': "6.3vh" } as CSSProperties}>
          <h3 className="m-text-4">Call</h3>
          {" "}
          <a data-8b-placeholder="phone" className="ct-big" href="tel:+441632000000">+44 1632 000 000</a>
          {" "}
          <p className="m-text">Tuesday to Sunday, 10:00 to 17:00. Group and school bookings on extension 2.</p>
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-translate-from-2': "27vh", '--contact-div-ct-col-translate-from-2-m': "9.45vh" } as CSSProperties}>
          <h3 className="m-text-4">Find us</h3>
          <address className="m-text">Wrenfield Museum of Natural History<br />1 Example Street<br />Kingsbridge KB1 0ZZ</address>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@wrenfield.example">
            <span className="m-link__label">hello@wrenfield.example</span>
          </a>
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-translate-from-2': "36vh", '--contact-div-ct-col-translate-from-2-m': "12.6vh" } as CSSProperties}>
          <h3 className="m-text-4">Field notes</h3>
          <p className="m-text">One letter a month: what came out of the drawers, and the Lates before they sell out.</p>
          <StatusForm className="ct-news" sent="Subscribed. The next letter goes out on the first of the month." missing="Please add a valid email.">
            <label className="m-field">
              <span className="m-field__label">Email for field notes</span>
              <input className="m-field__input" type="email" name="newsletter" autoComplete="email" required />
            </label>
            {" "}
            <button className="m-btn" type="submit">
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </span>
              <span className="m-btn__label">Subscribe</span>
            </button>
            {" "}
          </StatusForm>
        </div>
      </div>
    </section>
  );
}
