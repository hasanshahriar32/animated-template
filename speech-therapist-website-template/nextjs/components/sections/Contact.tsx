import ContactForm from '@/components/ui/ContactForm';

/** contact: a sky panel that opens from a stadium window, with details and a call request form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__sky" aria-hidden="true" />
      <div className="contact__grid l-wrap">
        <div className="contact__intro">
          <h2 className="m-text-2">Book a free call</h2>
          <p className="m-text-5">Tell us a little about your child and we'll ring you back within one working day. Nothing to prepare, nothing to commit to.</p>
          <dl className="contact__details">
            <div>
              <dt className="m-text-4">Clinic</dt>
              <dd>1 Example Street<br />Exeter EX2 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441630000000">01632 000 000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@pipit.example">hello@pipit.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd>Monday to Friday, 8:30–18:00<br />Saturday mornings by arrangement</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
