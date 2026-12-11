import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: three huge drifting rows of text, a free-session form and the ground, phone, email and hours (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 className="contact__rows" id="contact-title">
        <span className="contact__row contact__row--1" style={{ '--len': "14" } as CSSProperties}>
          <span className="contact__text">Come and play.</span>
        </span>
        {" "}
        <span className="contact__row contact__row--2" style={{ '--len': "19" } as CSSProperties}>
          <span className="contact__text">First session free.</span>
        </span>
        {" "}
        <span className="contact__row contact__row--3" style={{ '--len': "17" } as CSSProperties}>
          <span className="contact__text">See you Saturday.</span>
        </span>
      </h2>
      <div className="contact__body">
        <ContactForm />
        <div className="contact__info">
          <div>
            <p className="m-text-4 contact__label">The ground</p>
            <address className="m-text">Kilnfield Recreation Ground<br />Example Lane, Armley<br />Leeds LS0 0AA</address>
          </div>
          <div>
            <p className="m-text-4 contact__label">Talk to us</p>
            <p className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
            </p>
            <p className="m-text">
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@kilnfield.example">hello@kilnfield.example</a>
            </p>
          </div>
          <div>
            <p className="m-text-4 contact__label">Clubhouse hours</p>
            <ul className="m-text contact__times">
              <li>Monday to Friday, 17:00 to 21:00</li>
              <li>Saturday, 8:30 to 15:00</li>
              <li>Sunday, 9:30 to 14:00</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
