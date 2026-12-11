'use client';

import { useState, type FormEvent } from 'react';

/** contact form: submitted empty it shows the browser's validation, filled it shows the thank-you line and clears */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="co-form" action="#" method="post" data-8b-motion="rise" onSubmit={onSubmit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field co-wide">
        <span className="m-field__label">Class you are curious about</span>
        <select className="m-field__input" name="class">
          <option>Reformer</option>
          <option>Tower</option>
          <option>Mat</option>
          <option>Ring</option>
          <option>Not sure yet</option>
        </select>
      </label>
      {" "}
      <label className="m-field co-wide">
        <span className="m-field__label">Anything we should know about your body</span>
        <textarea className="m-field__input" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send</span>
      </button>
      {" "}
      <p className="co-status m-text-7" role="status" hidden={!sent}>Thank you. We will reply within a working day with a time for your first class.</p>
    </form>
  );
}
