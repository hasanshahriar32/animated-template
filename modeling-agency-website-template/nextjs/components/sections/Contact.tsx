import ContactForm from '@/components/ui/ContactForm';

const CELLS = Array.from({ length: 45 }, (_, i) => i);

/** contact: checker flag, "Apply to be spotted", studio details and an application form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-flag" aria-hidden="true">
        {CELLS.map(i => <span className="ct-cell" key={i} />)}
      </div>
      <div className="ct-grid">
        <div className="ct-intro">
          <h2 className="m-text-3" id="contact-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Apply to be spotted</h2>
          <p className="m-text">Send two phone photos and a few details. A scout replies within ten working days, yes or no.</p>
          <dl className="ct-details" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-4">Studio</dt>
              <dd className="m-text">Studio 4, 1 Example Street, London E1 0AA</dd>
            </div>
            <div>
              <dt className="m-text-4">Open call</dt>
              <dd className="m-text">Thursdays, 2 to 6 pm</dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:scouting@spotted.example">scouting@spotted.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
