import type { CSSProperties } from 'react';

/** contact: a giant greeting over a bundle of lines that spread open, contact details and a message form (animation: scene:hello-lines) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="m-text-2 hello-title" style={{ '--len': "9" } as CSSProperties}>Say hello</h2>
      <div className="hello-lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hello-grid">
        <div className="hello-info">
          <p className="m-text-5">Questions about sizes, a mend that cannot wait, or a box for a new baby brother: we answer within a day.</p>
          <dl className="hello-list">
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441273000000">01273 000 000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@tumbli.example">hello@tumbli.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Instagram</dt>
              <dd>
                <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">@tumbli.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="m-surface hello-form" action="#contact" method="post">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__input" type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Your email</span>
            <input className="m-field__input" type="email" name="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field hello-form__wide">
            <span className="m-field__label">Your child's age</span>
            <select className="m-field__input" name="age">
              <option>Under two</option>
              <option>Two to four</option>
              <option>Five to seven</option>
              <option>Eight to ten</option>
            </select>
          </label>
          {" "}
          <label className="m-field hello-form__wide">
            <span className="m-field__label">Message</span>
            <textarea className="m-field__input" name="message" rows={4} required />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send message</span>
            <span className="m-btn__chip" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
              </svg>
            </span>
          </button>
          {" "}
          <p className="m-text hello-form__done" role="status" hidden>Thank you. We will write back within a day.</p>
        </form>
      </div>
    </section>
  );
}
