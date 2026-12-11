import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: heading, email, phone, address and print room hours beside a three-field form */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" className="contact">
      <div className="contact__grid">
        <div className="contact__lead">
          <h2 className="m-text-2" data-8b-motion="register">say something imperfect</h2>
          {" "}
          <a data-8b-placeholder="email" className="m-link contact__mail" href="mailto:hello@misprint.example" style={{ '--len': "22" } as CSSProperties}>hello@misprint.example</a>
          {" "}
          <dl className="contact__lines" data-8b-motion="feed" data-8b-items=":scope > *">
            <div>
              <dt className="m-text-3">call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+31100000000">+31 10 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">visit</dt>
              <dd className="m-text">Example Street 1, Rotterdam</dd>
            </div>
            <div>
              <dt className="m-text-3">print room</dt>
              <dd className="m-text">Tuesday to Saturday, ten to six</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
