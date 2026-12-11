import ContactForm from '@/components/ui/ContactForm';

/** contact: details on the left (email, phone, studio, hours) and a form with a topic select on the right */
export default function Contact() {
  return (
    <section id="contact" className="ct" data-8b-section="contact">
      <div className="ct-info">
        <h2 className="m-text-2 ct-h2" data-8b-motion="step"><span className="m-text-2__line">Say it</span> <span className="m-text-2__line">to us first</span></h2>
        <p className="m-text ct-lead">Tell us what you want to work on. We answer within two working days, usually with a question.</p>
        <ul className="ct-lines" data-8b-items=":scope > li">
          <li>
            <span className="m-text-5 ct-k">Email</span>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@senti.example">hello@senti.example</a>
          </li>
          <li>
            <span className="m-text-5 ct-k">Phone</span>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+15550000000">+1 555 000 0000</a>
          </li>
          <li>
            <span className="m-text-5 ct-k">Studio</span>
            <span>1 Example Street, Studio 3</span>
          </li>
          <li>
            <span className="m-text-5 ct-k">Hours</span>
            <span>Mon–Thu, 10:00–21:00</span>
          </li>
        </ul>
        <p className="m-text-5 ct-note">
          <svg className="m-ast" data-8b-motion="tick" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false" data-8b-enter="92%">
            <path d="M-8-48h16v96h-16z" />
            <path d="M-8-48h16v96h-16z" transform="rotate(60)" />
            <path d="M-8-48h16v96h-16z" transform="rotate(-60)" />
          </svg>
          <span>A person reads every message. No bots, no newsletters unless you ask.</span>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
