import type { CSSProperties } from 'react';

/** contact: shop address, phone, email and hours note beside an enquiry form (placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-card m-surface u-wrap">
        <div className="ct-info">
          <h2 id="contact-title" className="m-text-3">Come and play</h2>
          <ul className="ct-list" data-8b-items=":scope > li">
            <li className="ct-item" style={{ '--contact-li-ct-item-translate-from': "70px", '--contact-li-ct-item-translate-from-2': "40px", '--contact-li-ct-item-rotate-from': "-9deg", '--contact-li-ct-item-translate-from-m': "21px" } as CSSProperties}>
              <span className="m-badge-3">Shop</span>
              <span className="m-text">1 Example Street, Brighton BN1 0ZZ</span>
            </li>
            <li className="ct-item" style={{ '--contact-li-ct-item-translate-from': "-24px", '--contact-li-ct-item-translate-from-2': "-10px", '--contact-li-ct-item-rotate-from': "8deg", '--contact-li-ct-item-translate-from-m': "-7.2px" } as CSSProperties}>
              <span className="m-badge-2">Call</span>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441630000000">01632 000 000</a>
            </li>
            <li className="ct-item" style={{ '--contact-li-ct-item-translate-from': "110px", '--contact-li-ct-item-translate-from-2': "-30px", '--contact-li-ct-item-rotate-from': "-13deg", '--contact-li-ct-item-translate-from-m': "33px" } as CSSProperties}>
              <span className="m-badge">Email</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@squiggle.example">hello@squiggle.example</a>
            </li>
            <li className="ct-item" style={{ '--contact-li-ct-item-translate-from': "30px", '--contact-li-ct-item-translate-from-2': "-70px", '--contact-li-ct-item-rotate-from': "11deg", '--contact-li-ct-item-translate-from-m': "9px" } as CSSProperties}>
              <span className="m-badge-4">Open</span>
              <span className="m-text">Every day of the week, hours above</span>
            </li>
          </ul>
        </div>
        <form data-8b-placeholder="form" className="ct-form" action="#" method="post">
          <p className="m-text-4 ct-form__lead">Looking for something? Ask us and we'll tell you if a kid has tested it.</p>
          {" "}
          <label className="m-text-5" htmlFor="ct-name">Your name</label>
          {" "}
          <input className="m-field" id="ct-name" name="name" type="text" autoComplete="name" required />
          {" "}
          <label className="m-text-5" htmlFor="ct-email">Email</label>
          {" "}
          <input className="m-field" id="ct-email" name="email" type="email" autoComplete="email" required />
          {" "}
          <label className="m-text-5" htmlFor="ct-message">What are you looking for?</label>
          {" "}
          <textarea className="m-field" id="ct-message" name="message" rows={4} required />
          {" "}
          <button className="m-btn-2" type="submit">
            <span className="m-btn-2__label">
              <span className="m-btn-2__text">Send it</span>
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
