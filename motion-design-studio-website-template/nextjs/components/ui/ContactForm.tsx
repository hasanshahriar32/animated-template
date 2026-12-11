'use client';

import { useState, type FormEvent } from 'react';

const STREAK = 'https://images.unsplash.com/photo-1774317255269-3abe620eb50c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YWJzdHJhY3QlMjBvcmFuZ2UlMjBsaWdodCUyMHN0cmVhayUyMGJsdXJ8ZW58MXwwfHx8MTc5MTIzMjEwOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=140&q=60';

/**
 * The contact form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#" method="post" onSubmit={submit}>
      <div className="ct-pair">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What should move?</span>
        <textarea className="m-field__input" name="message" rows={3} required />
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__streak">
            <img src={STREAK} alt="" width="5184" height="3456" />
          </span>
          <span className="m-btn__label">Send the brief</span>
        </button>
        {" "}
        <p className="m-text-2 ct-status" role="status" hidden={!sent}>Thank you. We reply within two working days.</p>
      </div>
    </form>
  );
}
