import ContactForm from '@/components/ui/ContactForm';

/** contact: booking: heading, studio address, hours, phone and email beside a form for the free first class (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ct__grid">
          <div className="ct__side">
            <span className="ct__disc" aria-hidden="true">
              <svg className="ct__arc" viewBox="0 0 100 100">
                <path d="M6 56 A44 44 0 0 0 94 56" />
              </svg>
            </span>
            {" "}
            <span className="ct__plus m-plus" aria-hidden="true" />
            {" "}
            <h2 id="contact-title" className="ct__title m-text-2">See you on the floor</h2>
            <p className="m-text-4">Tell us which style and which night, and we will save you a place in your first class. It is free, and you only need trainers.</p>
            <dl className="ct__info m-text">
              <dt className="m-text-3">Studio</dt>
              <dd>Unit 1, Example Mills, Leeds LS9</dd>
              <dt className="m-text-3">Open</dt>
              <dd>Mon–Fri 17:30–22:00, Sat–Sun 10:00–16:00</dd>
              <dt className="m-text-3">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </dd>
              <dt className="m-text-3">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@twirl.example">hello@twirl.example</a>
              </dd>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
