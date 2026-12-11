import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: booking: the title filling the width, a next free table note, contacts and hours, and a table request form (placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" className="l-rules l-rules--dark" aria-labelledby="contact-title">
      <div className="l-wrap ct-head">
        <div className="ct-titlebox">
          <h2 id="contact-title" className="ct-title" style={{ '--len': "13" } as CSSProperties}>Book a grill.</h2>
        </div>
        <p className="ct-next m-text-4">Next free table · tonight 21:30</p>
      </div>
      <div className="l-wrap ct-grid">
        <div className="ct-info">
          <p className="m-text">Tables open six weeks ahead. For seven or more, or the back room, call us and we will set it up.</p>
          <dl className="ct-list">
            <div>
              <dt className="m-text-4">Call</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link m-text-3" href="tel:+441610000000">+44 161 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:tables@hwaro.example">tables@hwaro.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Find us</dt>
              <dd className="m-text">1 Example Street, Ancoats, Manchester M4 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd className="m-text">Mon–Thu 17:00–00:00<br />Fri–Sun 12:00–01:00</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
