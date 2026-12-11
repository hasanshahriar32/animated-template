import ContactForm from '@/components/ui/ContactForm';

/** contact: a glowing disc behind a house photo, the contact details and a call-back form on a dark ground (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact" data-ground="dark" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__visual">
          <div className="contact__disc">
            <div className="contact__glow" />
          </div>
          <div className="contact__photo">
            <img src="https://images.unsplash.com/photo-1736517425687-617ef7150e99?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2lsaG91ZXR0ZSUyMGNvdXBsZSUyMHdpbmRvdyUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ0MzUxOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
        <div className="contact__copy">
          <h2 id="contact-title" className="m-text-3 contact__title">The keys are closer than they look.</h2>
          <p className="m-text">Book a free call and speak to an adviser today, or come and see us in Leeds. We'll tell you on the first call whether we can help.</p>
          <dl className="contact__details">
            <div>
              <dt className="m-text-7">Call</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-7">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@keylight.example">hello@keylight.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-7">Visit</dt>
              <dd>1 Example Street, Leeds LS1 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-7">Hours</dt>
              <dd>Weekdays 8am to 8pm, Saturdays 10 to 4</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
