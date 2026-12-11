import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-form cell cell--pale">
        <div className="ct-form__head">
          <h2 className="m-text-2" id="contact-title">Book an assessment</h2>
          <p className="m-text">Tell us a little and we'll call you back within one working day to find a time that suits.</p>
        </div>
        <ContactForm />
      </div>
      <div className="ct-details cell cell--lime">
        <div className="ct-block" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">The clinic</h3>
          <p className="m-text">1 Example Street, Lace Market, Nottingham NG1 0ZZ. Step-free entrance from the street.</p>
        </div>
        <div className="ct-block" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">Call or write</h3>
          <a data-8b-placeholder="phone" className="m-link m-text" href="tel:+441150000000">0115 000 0000</a>
          <a data-8b-placeholder="email" className="m-link m-text" href="mailto:hello@footnote.example">hello@footnote.example</a>
        </div>
        <div className="ct-block" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">Opening hours</h3>
          <dl className="ct-hours m-text">
            <dt>Monday to Friday</dt>
            <dd>8:00 to 19:00</dd>
            <dt>Saturday</dt>
            <dd>9:00 to 14:00</dd>
            <dt>Sunday</dt>
            <dd>Closed</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
