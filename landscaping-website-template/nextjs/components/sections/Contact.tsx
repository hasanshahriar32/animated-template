import ContactForm from '@/components/ui/ContactForm';

/** contact: a site-visit form on a panel with a notched tab holding phone, email, yard address and hours (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__plot">
        <div className="ct__panel m-plot m-surface">
          <div className="ct__intro">
            <h2 className="m-text-2 ct__title" id="contact-title">Let’s walk your garden</h2>
            <p className="m-text-5">Tell us a little about the space. One of our designers will call within two working days to arrange a site visit.</p>
          </div>
          <ContactForm />
        </div>
        <dl className="ct__tab m-plot__tab m-plot__tab--tr">
          <div>
            <dt className="m-text-4">Call</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441273000000">01273 000 000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Write</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@loam.example">hello@loam.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Yard</dt>
            <dd>1 Example Street, Lewes BN7 0ZZ</dd>
          </div>
          <div>
            <dt className="m-text-4">Hours</dt>
            <dd>Monday to Friday, 8 to 5</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
