/** contact: a yellow panel to call (phone, hours, yard, email) beside a white form for non-urgent messages (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="ct" data-8b-section="contact">
      <div className="ct__panel">
        <h2 className="m-text-3">
          <span className="ct__tl">Stuck</span>
          <span className="ct__tl">right now?</span>
        </h2>
        <p className="ct__lead m-text-2">Call us. A person in Leeds answers, day or night, and a crew sets off while you are still talking.</p>
        {" "}
        <a data-8b-placeholder="phone" className="ct__phone m-link" href="tel:+441130000000">
          <span className="m-link__label">0113 000 0000</span>
          <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 13 13 3M5 3h8v8" />
          </svg>
        </a>
        {" "}
        <dl className="ct__facts">
          <div>
            <dt className="m-text-5">Open</dt>
            <dd className="m-text">Every hour of every day, bank holidays included</dd>
          </div>
          <div>
            <dt className="m-text-5">Yard</dt>
            <dd className="m-text">Unit 1, Example Yard, Armley, Leeds</dd>
          </div>
          <div>
            <dt className="m-text-5">Email</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:help@winch.example">help@winch.example</a>
            </dd>
          </div>
        </dl>
      </div>
      <form data-8b-placeholder="form" className="ct__form" id="write">
        <h3 className="m-text-6">Not urgent? Write to us</h3>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Phone or email</span>
          <input className="m-field__control" name="reach" type="text" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">It's about</span>
          <select className="m-field__control" name="topic">
            <option>Cover and plans</option>
            <option>Fleet cover for vans</option>
            <option>A past call-out</option>
            <option>Something else</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Message</span>
          <textarea className="m-field__control" name="message" rows={4} required />
        </label>
        {" "}
        <button className="m-btn ct__send" type="submit">
          <span className="m-btn__label">Send message</span>
        </button>
        {" "}
        <p className="ct__status m-text" aria-live="polite" />
        {" "}
        <template data-state="sent" dangerouslySetInnerHTML={{ __html: "Thanks, {name}. We reply within one working day. If you are stuck at the roadside, please call instead." }} />
        {" "}
        <template data-state="missing" dangerouslySetInnerHTML={{ __html: "Please fill in your name, a way to reach you and your message." }} />
      </form>
    </section>
  );
}
