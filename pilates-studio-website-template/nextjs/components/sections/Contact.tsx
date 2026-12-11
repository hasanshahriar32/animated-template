import ContactForm from '@/components/ui/ContactForm';

/** contact: contact details (address, hours, phone, email; placeholders) beside a short first-class form */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="co-info">
        <h2 className="m-text-3" id="contact-title" data-8b-motion="rise">Come in for a first class</h2>
        <p className="m-text-6" data-8b-motion="rise">Tell us a little about your body and we will suggest a class and a teacher. Or just ring: the front desk picks up between classes.</p>
        <dl className="co-details" data-8b-motion="rise">
          <div>
            <dt className="m-text-7">Studio</dt>
            <dd className="m-text">1 Example Street<br />Leith, Edinburgh EH6 0ZZ</dd>
          </div>
          <div>
            <dt className="m-text-7">Hours</dt>
            <dd className="m-text">Mon–Fri 06:45–20:30<br />Sat–Sun 08:15–12:45</dd>
          </div>
          <div>
            <dt className="m-text-7">Phone</dt>
            <dd className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-7">Email</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@hundred.example">hello@hundred.example</a>
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </section>
  );
}
