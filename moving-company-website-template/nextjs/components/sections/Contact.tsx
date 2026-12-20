import type { CSSProperties } from 'react';

/** contact: closing line Where to next? above a quote form, two contact cards and a checklist sign-up (animation: scene:contact-rise) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct__cover" aria-hidden="true" />
      <h2 className="ct__title m-text-3" style={{ '--len': "14" } as CSSProperties}>Where to next?</h2>
      <div className="ct__main">
        <p className="ct__lead m-text-2">Tell us where from, where to and roughly when. You get a fixed price within one working day.</p>
        <form data-8b-placeholder="form" className="ct__form" action="#contact" method="post">
          <div className="ct__field">
            <label className="m-text-4" htmlFor="ct-from">Moving from (postcode)</label>
            <input className="m-field" id="ct-from" name="from" type="text" autoComplete="postal-code" placeholder="EH9 1AA" required />
          </div>
          <div className="ct__field">
            <label className="m-text-4" htmlFor="ct-to">Moving to (postcode)</label>
            <input className="m-field" id="ct-to" name="to" type="text" placeholder="EH6 4BB" required />
          </div>
          <div className="ct__field">
            <label className="m-text-4" htmlFor="ct-date">Rough date</label>
            <input className="m-field" id="ct-date" name="date" type="text" placeholder="End of November" />
          </div>
          <div className="ct__field">
            <label className="m-text-4" htmlFor="ct-size">Size of home</label>
            <select className="m-field" id="ct-size" name="size">
              <option>Studio or one bedroom</option>
              <option>Two bedrooms</option>
              <option>Three bedrooms or more</option>
              <option>Office</option>
              <option>A single item</option>
            </select>
          </div>
          <div className="ct__field ct__field--wide">
            <label className="m-text-4" htmlFor="ct-email">Email</label>
            <input className="m-field" id="ct-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </div>
          <div className="ct__send">
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Send for a price</span>
            </button>
            <p className="ct__done m-text" role="status" hidden data-done="Thanks — a fixed price is on its way by tomorrow evening." />
          </div>
        </form>
      </div>
      <div className="ct__rail">
        <div className="m-surface">
          <p className="m-text-4">Office and depot</p>
          <p className="m-text">Example Street 1, Edinburgh EH0 0AA</p>
        </div>
        <div className="m-surface">
          <p className="m-text-4">Call or write</p>
          <p className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
            <br />
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@here-there.example">hello@here-there.example</a>
          </p>
        </div>
        <form data-8b-placeholder="form" className="m-surface" action="#contact" method="post">
          <label className="m-text-4" htmlFor="ct-list">Moving checklist by email</label>
          {" "}
          <p className="m-text">Eight weeks of reminders, from boxes to meter readings.</p>
          <div className="ct__sign">
            <input className="m-field" id="ct-list" name="list" type="email" placeholder="Your email" required />
            <button className="m-icon-btn" type="submit" aria-label="Send me the checklist">
              <svg className="m-icon-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 16L16 4M7 4h9v9" />
              </svg>
            </button>
          </div>
          <p className="ct__done m-text" role="status" hidden data-done="Done — the first reminder is on its way." />
        </form>
      </div>
    </section>
  );
}
