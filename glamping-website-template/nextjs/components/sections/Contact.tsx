import ContactForm from '@/components/ui/ContactForm';

/** contact: a booking request form on a card beside phone, email and office; the ground turns from night to dawn rose (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__ground" aria-hidden="true" />
      <div className="contact__inner">
        <div className="contact__side">
          <div className="contact__horizon">
            <h2 className="m-text-3 contact__title" id="contact-title">Book<br /> The Quiet</h2>
          </div>
          <p className="m-text-6">Tell us the ridge, the roof and the nights. A host writes back within a day with dates, the gate code and the name of the last town.</p>
          <ul className="contact__ways" data-8b-items=":scope > li">
            <li>
              <span className="m-text-5">Call a host</span>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+17600000000">+1 760 000 0000</a>
            </li>
            <li>
              <span className="m-text-5">Write</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:stay@farlight.example">stay@farlight.example</a>
            </li>
            <li>
              <span className="m-text-5">Office</span>
              <span className="m-text">1 Example Street, Bishop, California</span>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
