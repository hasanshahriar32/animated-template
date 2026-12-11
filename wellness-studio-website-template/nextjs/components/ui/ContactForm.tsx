'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will write back within two working days.';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#" method="post" onSubmit={submit}>
      <label className="ct-field">
        <span className="m-text-5 ct-label">Your name</span>
        <input className="m-field" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="ct-field">
        <span className="m-text-5 ct-label">Email</span>
        <input className="m-field" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="ct-field ct-field--wide">
        <span className="m-text-5 ct-label">I want to</span>
        <select className="m-field" name="topic">
          <option>Join the six-week course</option>
          <option>Book a session for my team</option>
          <option>Ask about the journal</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="ct-field ct-field--wide">
        <span className="m-text-5 ct-label">Message</span>
        <textarea className="m-field" name="message" rows={4} />
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3.5 11.5 20.5 4l-7.5 17-2.2-7.3z" />
          </svg>
          <span className="m-btn__label">Send</span>
        </button>
        {" "}
        <p className="m-text-5 ct-status" role="status" data-sent-text={SENT}>{status}</p>
      </div>
    </form>
  );
}
