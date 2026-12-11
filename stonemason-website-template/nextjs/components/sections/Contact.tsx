import ContactForm from '@/components/ui/ContactForm';

/** contact: a two-line heading, yard details (address, phone, email, hours) and an enquiry form over a quarry photo (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="l-wrap">
        <h2 className="ct-title m-text-2" id="contact-title"><span className="ct-line">Bring us the stone,</span> <span className="ct-line">or the problem.</span></h2>
        <div className="ct-grid">
          <div className="ct-info">
            <p className="m-text-5">Send a photo of the wall, the step or the stone you want cut. We reply within two working days and visit for free within thirty miles.</p>
            <dl className="ct-details m-text" data-8b-items=":scope > div">
              <div>
                <dt className="m-text-4">The yard</dt>
                <dd>1 Example Yard, Corsham, Wiltshire SN13 0AA</dd>
              </div>
              <div>
                <dt className="m-text-4">Phone</dt>
                <dd>
                  <a data-8b-placeholder="phone" className="m-link" href="tel:+441249000000">
                    <span className="m-link__label">01249 000 000</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="m-text-4">Email</dt>
                <dd>
                  <a data-8b-placeholder="email" className="m-link" href="mailto:yard@bankermark.example">
                    <span className="m-link__label">yard@bankermark.example</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="m-text-4">Hours</dt>
                <dd>Monday to Friday, 7.30 to 4.30. Saturday visits by appointment.</dd>
              </div>
            </dl>
          </div>
          <div className="ct-formwrap">
            <figure className="ct-photo">
              <img src="https://images.unsplash.com/photo-1643800265662-da56c937ccdd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bGltZXN0b25lJTIwcXVhcnJ5fGVufDF8MHx8fDE3OTE0MDg2MjR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1066" alt="" loading="lazy" />
            </figure>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
