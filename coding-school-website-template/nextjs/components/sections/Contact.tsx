import ContactForm from '@/components/ui/ContactForm';

/** contact: colour planes falling into bands behind a contact form and details (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__planes planes" aria-hidden="true">
        <div className="plane plane--orange">
          <div className="plane__fill" />
        </div>
        <div className="plane plane--plum">
          <div className="plane__fill" />
        </div>
        <div className="plane plane--ice">
          <div className="plane__fill" />
        </div>
      </div>
      <div className="wrap contact__grid">
        <div className="contact__info">
          <h2 id="contact-title" className="m-text-3">Book a taster, or just ask.</h2>
          <p className="m-text-6">Tell us which evening suits you, or what you're unsure about. A mentor calls back within two working days.</p>
          <dl className="contact__details">
            <div>
              <dt className="m-text-4">Campus</dt>
              <dd className="m-text">2nd floor, 1 Example Street, Sheffield S3 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@refactor.example">hello@refactor.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Open</dt>
              <dd className="m-text">Tue and Thu 17:00–21:30, Sat 09:30–15:30</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
