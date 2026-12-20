/** contact: contact details beside a letter-style form (demo: two email addresses, a telephone number and an office address) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__side">
        <h2 className="contact__title m-text-2" id="contact-title" data-8b-motion="gather" data-8b-split="words">Write to us.</h2>
        <dl className="contact__details">
          <div>
            <dt className="m-text-4">Manuscripts</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:pages@octavo.example">pages@octavo.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Everything else</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@octavo.example">hello@octavo.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Telephone</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Office</dt>
            <dd>Unit 1, Example Works, 1 Example Street, Sheffield S1 0ZZ</dd>
          </div>
        </dl>
      </div>
      <form data-8b-placeholder="form" className="letter" action="#" method="post">
        <p className="letter__line">Hello Octavo, <label htmlFor="letter-name">my name is</label> <input className="m-field" id="letter-name" name="name" autoComplete="name" placeholder="your name" required /> <label htmlFor="letter-email">and you can write back to</label> <input className="m-field" id="letter-email" name="email" type="email" autoComplete="email" placeholder="your email" required />.</p>
        <p className="letter__line"><label htmlFor="letter-topic">I'm writing about</label> <select className="m-field" id="letter-topic" name="topic"><option>a manuscript</option><option>a subscription</option><option>stocking your books</option><option>something else</option></select> <label htmlFor="letter-message">and here is what I'd like to say:</label></p>
        {" "}
        <textarea className="m-field" id="letter-message" name="message" rows={5} required />
        {" "}
        <div className="letter__end">
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send the letter</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </button>
          {" "}
          <p className="m-text-5">We reply to every letter within a fortnight. For manuscripts, please read the questions above first.</p>
        </div>
      </form>
    </section>
  );
}
