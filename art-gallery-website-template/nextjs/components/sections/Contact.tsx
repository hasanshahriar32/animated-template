import ContactForm from '@/components/ui/ContactForm';

/** contact: four info cells, the heading "Come late. Stay later." and a form with name, email and question, over a light-blue dawn disc (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-disc" aria-hidden="true" />
      <dl className="ct-info" data-8b-items=":scope > div">
        <div>
          <dt className="m-text-5">Address</dt>
          <dd className="m-text-6">Example Street 1, 3000 AA Rotterdam</dd>
        </div>
        <div>
          <dt className="m-text-5">Hours</dt>
          <dd className="m-text-6">Thursday – Sunday, 21:00 – 02:00</dd>
        </div>
        <div>
          <dt className="m-text-5">Email</dt>
          <dd className="m-text-6">
            <a data-8b-placeholder="email" href="mailto:hello@nocturna.example">hello@nocturna.example</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-5">Phone</dt>
          <dd className="m-text-6">
            <a data-8b-placeholder="phone" href="tel:+31100000000">+31 10 000 0000</a>
          </dd>
        </div>
      </dl>
      <div className="ct-main">
        <h2 className="m-text-4" id="contact-title" data-8b-motion="rise"><span className="m-text-4__ln">Come late.</span> <span className="m-text-4__ln m-text-4__b">Stay later.</span></h2>
        <ContactForm />
      </div>
    </section>
  );
}
