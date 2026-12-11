import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: address, phone, e-mail and hours beside a booking form, over a night photo with a scattered stand line (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Book a bike</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Send a request and we confirm by e-mail within the hour, 8:00–20:00. Same-day bookings are fine.</p>
        </div>
      </header>
      <div className="contact__body l-wrap">
        <address className="contact__details">
          <p className="m-text-4 contact__label">Stand A and office</p>
          <p className="m-text-5">1 Example Street<br />Sheffield S1 0ZZ</p>
          <p className="m-text-4 contact__label">Phone</p>
          <p className="m-text-5">
            <a data-8b-placeholder="phone" className="m-link contact__big" href="tel:+441140000000">0114 000 0000</a>
          </p>
          <p className="m-text-4 contact__label">E-mail</p>
          <p className="m-text-5">
            <a data-8b-placeholder="email" className="m-link contact__big" href="mailto:ride@kickstand.example">ride@kickstand.example</a>
          </p>
          <p className="m-text-4 contact__label">Hours</p>
          <p className="m-text">Every day 8:00–20:00, March to October; 8:00–18:00 in winter.</p>
        </address>
        <ContactForm />
      </div>
      <div className="contact__band on-dark">
        <img src="https://images.unsplash.com/photo-1729767616557-3b29c5e08a1e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJpY3ljbGUlMjBvdmVycGFzcyUyMGNpdHl8ZW58MXwwfHx8MTc5MTU2NzY3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1540&amp;q=60" width="1600" height="1067" alt="A cyclist passing a lit station at night, blurred by the long exposure" loading="lazy" />
        {" "}
        <span className="contact__tint" aria-hidden="true" />
        {" "}
        <div className="contact__marks" aria-hidden="true">
          <span className="contact__m contact__m--dash" />
          {" "}
          <span className="contact__m contact__m--bar" />
          {" "}
          <span className="contact__m m-text-6">A</span>
          {" "}
          <span className="contact__m m-text-6">B</span>
          {" "}
          <span className="contact__m contact__m--dot" />
          {" "}
          <span className="contact__m m-text-6">C</span>
          {" "}
          <span className="contact__m m-text-6">D</span>
          {" "}
          <span className="contact__m m-text-6">E</span>
        </div>
        {" "}
        <a className="m-disc contact__top" href="#start" aria-label="Back to the top">
          <span className="m-disc__face">
            <svg className="m-disc__arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6 18 18M18 8.5V18H8.5" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
