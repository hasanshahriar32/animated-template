import type { CSSProperties } from 'react';

/** contact: white panel over a door photo cut into five columns: contact details and a form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-photo" aria-hidden="true" data-8b-items="" data-8b-fixed="5">
        <div className="ct-col" style={{ '--contact-div-ct-col-img-translate-from-2': "-9%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1671209087276-8668fbdfd101?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fG9wZW4lMjBmcm9udCUyMGRvb3IlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxNTUyOTc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-img-translate-from-2': "7%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1671209087276-8668fbdfd101?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fG9wZW4lMjBmcm9udCUyMGRvb3IlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxNTUyOTc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-img-translate-from-2': "-11%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1671209087276-8668fbdfd101?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fG9wZW4lMjBmcm9udCUyMGRvb3IlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxNTUyOTc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-img-translate-from-2': "5%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1671209087276-8668fbdfd101?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fG9wZW4lMjBmcm9udCUyMGRvb3IlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxNTUyOTc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="ct-col" style={{ '--contact-div-ct-col-img-translate-from-2': "10%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1671209087276-8668fbdfd101?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fG9wZW4lMjBmcm9udCUyMGRvb3IlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxNTUyOTc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
        </div>
      </div>
      <div className="wrap">
        <div className="ct-panel m-surface-6">
          <div className="ct-info">
            <div className="ct-title">
              <h2 className="m-text-3">Ready when you are</h2>
              {" "}
              <span className="m-badge" data-8b-motion="ellipse">
                <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
                  <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
                </svg>
                <span className="m-badge__label">Chat soon</span>
              </span>
            </div>
            <dl className="ct-details">
              <div>
                <dt className="m-text-2">Phone, any hour</dt>
                <dd className="m-text">
                  <a data-8b-placeholder="phone" className="m-link" href="tel:+61800000000">08 0000 0000</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-2">Email</dt>
                <dd className="m-text">
                  <a data-8b-placeholder="email" className="m-link" href="mailto:hello@bowandbit.example">hello@bowandbit.example</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-2">Workshop</dt>
                <dd className="m-text">1 Example Street, Unley SA 5000<br />Monday to Saturday, 8 to 5</dd>
              </div>
            </dl>
          </div>
          <form data-8b-placeholder="form" className="ct-form" action="#" method="post">
            <label className="m-field">
              <span className="m-field__label">Name</span>
              <input className="m-field__control" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Phone</span>
              <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__control" type="email" name="email" autoComplete="email" />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Suburb</span>
              <input className="m-field__control" type="text" name="suburb" autoComplete="address-level2" />
            </label>
            {" "}
            <label className="m-field is-wide">
              <span className="m-field__label">What do you need?</span>
              <select className="m-field__control" name="service">
                <option>A lockout</option>
                <option>Rekeying</option>
                <option>New locks fitted</option>
                <option>A safe opened</option>
                <option>Keyless entry</option>
                <option>Something else</option>
              </select>
            </label>
            {" "}
            <label className="m-field is-wide">
              <span className="m-field__label">Message</span>
              <textarea className="m-field__control" name="message" rows={4} />
            </label>
            {" "}
            <div className="ct-send is-wide">
              <button className="m-btn-2" type="submit">
                <span className="m-btn-2__plate" aria-hidden="true" />
                <span className="m-btn-2__label">Send it</span>
                <span className="m-btn-2__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h13M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
              {" "}
              <p className="m-text ct-status" role="status" data-sent="Thanks. One of us will call you back within the hour." data-invalid="Please add your name and a phone number we can call." />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
