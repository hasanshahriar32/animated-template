'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We answer before the next evening opens.';

/** The contact form: checks the fields, shows the thank-you line and sends nothing. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Your question</span>
        <textarea className="m-field__input" name="message" rows={3} required />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send</span>
      </button>
      {" "}
      <p className="m-text-2 ct-status" role="status" data-sent={SENT} hidden={!sent}>{sent ? SENT : null}</p>
    </form>
  );
}
