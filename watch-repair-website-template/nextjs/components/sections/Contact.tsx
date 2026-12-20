import type { CSSProperties } from 'react';

/** contact: contact details, a photo and a repair ticket form, with the wordmark repeated below (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="l-cut" data-8b-section="contact">
      <div className="contact__inner l-wrap l-grid">
        <h2 className="contact__title m-text-3"><span>Bring it in,</span> <span className="m-tone">or post it.</span></h2>
        <dl className="contact__details m-text">
          <div>
            <dt className="m-text-6">Workshop</dt>
            <dd>1 Example Close<br />Edinburgh EH1 0AA</dd>
          </div>
          <div>
            <dt className="m-text-6">Hours</dt>
            <dd>Tuesday to Friday, 10:00–17:30<br />Saturday, 10:00–14:00</dd>
          </div>
          <div>
            <dt className="m-text-6">Phone</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-6">Email</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:bench@mainspring.example">bench@mainspring.example</a>
            </dd>
          </div>
        </dl>
        <figure className="contact__photo" data-8b-motion="sweep">
          <img src="https://images.unsplash.com/photo-1649803091689-0e65c4e9581f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2F0Y2htYWtlcnxlbnwxfDB8fHwxNzkxNDcxMTI3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=690&q=60" alt="Hands holding fine tweezers over an open watch movement" width="1600" height="1067" loading="lazy" />
        </figure>
        <form data-8b-placeholder="form" className="contact__form m-surface" action="#contact" method="post">
          <h3 className="m-text-5">Open a repair ticket</h3>
          <div>
            <label className="m-text-6" htmlFor="ticket-name">Your name</label>
            <input className="m-field" id="ticket-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div>
            <label className="m-text-6" htmlFor="ticket-email">Email</label>
            <input className="m-field" id="ticket-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div>
            <label className="m-text-6" htmlFor="ticket-watch">The watch, and roughly its age</label>
            <input className="m-field" id="ticket-watch" name="watch" type="text" />
          </div>
          <div>
            <label className="m-text-6" htmlFor="ticket-fault">What is it doing, or not doing?</label>
            <textarea className="m-field" id="ticket-fault" name="fault" rows={4} />
          </div>
          <div>
            <label className="m-text-6" htmlFor="ticket-route">How it reaches us</label>
            <select className="m-field" id="ticket-route" name="route">
              <option>I’ll bring it to the workshop</option>
              <option>Please send me a postal kit</option>
              <option>I’ll post it myself</option>
            </select>
          </div>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send the ticket</span>
            <span className="m-btn__icon" aria-hidden="true">→</span>
          </button>
          {" "}
          <p className="contact__status m-text-6" role="status" hidden>Thank you. Ines will reply within one working day.</p>
        </form>
      </div>
      <div className="contact__mark l-wrap" aria-hidden="true">
        <span className="contact__line contact__line--1 m-text-2" style={{ '--len': "4" } as CSSProperties}>Main</span>
        <span className="contact__line contact__line--2 m-text-2" style={{ '--len': "6" } as CSSProperties}>spring</span>
      </div>
    </section>
  );
}
