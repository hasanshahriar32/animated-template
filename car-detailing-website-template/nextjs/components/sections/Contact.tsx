import ContactForm from '@/components/ui/ContactForm';

/** contact: booking form beside the studio details: address, hours, phone, email */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__grid">
        <div className="contact__head">
          <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">Book an inspection</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <h2 className="m-text-2">Forty minutes under the lamps.</h2>
          <p className="m-text">The inspection is free. You leave with paint readings, photos of anything we find and a fixed price. Tell us about the car and we will call to agree a time.</p>
        </div>
        <ContactForm />
        <dl className="contact__info">
          <div>
            <dt className="m-text-3">Studio</dt>
            <dd className="m-text">Unit 4, Example Works<br />Ancoats, Manchester M4 0ZZ</dd>
          </div>
          <div>
            <dt className="m-text-3">Hours</dt>
            <dd className="m-text">Monday to Friday, 8:00–18:00<br />Saturday by appointment</dd>
          </div>
          <div>
            <dt className="m-text-3">Phone</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">
                <span className="m-link__label">0161 000 0000</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="m-text-3">Email</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:studio@vernis.example">
                <span className="m-link__label">studio@vernis.example</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
