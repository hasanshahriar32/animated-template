import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: contact form and address block under a long arrow that extends across the section (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__head">
        <h2 id="contact-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">Point us somewhere</h2>
        <p className="m-text-6 contact__lead">Briefs, invitations and arguments with the forecast are all welcome. We answer within two working days.</p>
      </div>
      <div className="contact__line">
        <div className="m-arrow contact__arrow" aria-hidden="true">
          <span className="m-arrow__part m-arrow__shaft">
            <span className="m-arrow__flow">
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
          </span>
          <span className="m-arrow__part m-arrow__upper">
            <i />
            <i />
            <i />
          </span>
          <span className="m-arrow__part m-arrow__lower">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="contact__grid">
        <ContactForm />
        <address className="contact__details">
          <p className="m-text-5">
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@halyard.example">hello@halyard.example</a>
          </p>
          <p className="m-text-6">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">+44 117 000 0000</a>
          </p>
          <p className="m-text">Halyard Studio, 1 Example Street, Bristol BS1 0ZZ</p>
          <p className="m-text">Studio hours: Monday to Friday, 9:30–18:00</p>
        </address>
      </div>
      {" "}
      <i className="m-bit contact__bit" data-paper="pink" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "90px", '--drift-translate-y-to': "-90px", '--drift-rotate-from': "-8deg", '--drift-rotate-to': "8deg" } as CSSProperties} />
    </section>
  );
}
