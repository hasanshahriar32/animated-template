import ContactForm from '@/components/ui/ContactForm';

/** contact: large title with an orange streak band, email, address, phone and a brief form (animation: scene:contact-streak) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ct-top">
          <h2 id="contact-title" className="m-text-3 ct-title">
            <span className="m-dot" aria-hidden="true" />
            <span className="ct-title__text" data-8b-split="words">Set something in motion</span>
          </h2>
          <div className="ct-band" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1774317255269-3abe620eb50c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60" alt="" width="5184" height="3456" />
          </div>
        </div>
        <div className="ct-grid">
          <div className="ct-info">
            <a data-8b-placeholder="email" className="m-link ct-mail" href="mailto:hello@inertia.example">hello@inertia.example</a>
            {" "}
            <p className="m-text">1 Example Street<br />0000 AA Rotterdam<br />The Netherlands</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+31100000000">+31 10 000 00 00</a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
