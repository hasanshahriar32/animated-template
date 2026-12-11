'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thanks! We usually answer within two days.';
const ERROR = 'Please fill in your name, a valid email and a message.';

/**
 * The message form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint (Formspree, a route handler on a server build,
 * your own API) inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { setStatus(ERROR); form.reportValidity(); return; }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="vs-tile vs-tile--form m-surface-4" action="#" method="post" data-sent={SENT} data-error={ERROR} onSubmit={submit}>
      <h3 className="m-text-4">Ask us anything</h3>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Message</span>
        <textarea className="m-field__control" name="message" rows={4} required />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send message</span>
      </button>
      {" "}
      <p className="vs-status m-text-5" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
