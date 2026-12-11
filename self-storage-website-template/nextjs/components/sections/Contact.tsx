import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: a giant halftone COME BY, then address, phone, email and a reservation form (animation: scene:contact-develop) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <p className="ct__giant" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}><span>C</span><span>o</span><span>m</span><span>e</span> <span>b</span><span>y</span></p>
      <div className="ct__grid">
        <div className="ct__info">
          <h2 className="m-text-6">Come and stand in a unit</h2>
          <p className="m-text">Walk in any day between 7:00 and 21:00 and we will show you three sizes in ten minutes. Or reserve one here and we hold it for a week, free.</p>
          <address className="ct__address m-text">Example Wharf, Unit 4<br />Example Road, Salford M5 0AA</address>
          <p className="ct__lines m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@elbowroom.example">hello@elbowroom.example</a>
          </p>
          <p className="m-text-5 ct__note">Free parking by the loading doors.</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
