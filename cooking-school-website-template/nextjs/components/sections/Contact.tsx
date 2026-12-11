import type { CSSProperties } from 'react';

/** contact: three contact rows: the school, the shop, private hire */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <h2 className="contact__title m-display justify wrap" data-8b-motion="spread" data-8b-split="words" style={{ '--len': "7" } as CSSProperties}>Find Us</h2>
      <div className="contact__table wrap" data-8b-items=":scope > .contact__row" data-8b-motion="rule" data-8b-enter="90%">
        <div className="contact__row">
          <h3 className="m-label">The school</h3>
          <p className="m-text-3">Phone <a data-8b-placeholder="phone" className="m-link" href="tel:+441380000000">01382 000 000</a></p>
          <p className="m-text-3">Classes Tuesday to Saturday<br />9:30 to 21:30</p>
          <p className="m-text-3">1 Example Street<br />Dundee DD1 0ZZ</p>
        </div>
        <div className="contact__row">
          <h3 className="m-label">The shop</h3>
          <p className="m-text-3">Phone <a data-8b-placeholder="phone" className="m-link" href="tel:+441380000001">01382 000 001</a></p>
          <p className="m-text-3">Tuesday to Saturday<br />10:00 to 18:00</p>
          <p className="m-text-3">1 Example Street, ground floor<br />Dundee DD1 0ZZ</p>
        </div>
        <div className="contact__row">
          <h3 className="m-label">Private hire and gifts</h3>
          <p className="m-text-3">Email <a data-8b-placeholder="email" className="m-link" href="mailto:hire@grist.example">hire@grist.example</a></p>
          <p className="m-text-3">Replies within two working days</p>
          <p className="m-text-3">The long table seats up to twenty-two</p>
        </div>
      </div>
      <p className="contact__mail m-text-2 wrap">Or write to <a data-8b-placeholder="email" className="m-link" href="mailto:hello@grist.example">hello@grist.example</a> and a teacher will answer.</p>
    </section>
  );
}
