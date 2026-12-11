'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

const SENT = 'Thanks. We read every message and write back within two working days.';

/** the contact form: three fields; submitted empty it shows the browser's messages, filled it shows the thank-you line and resets */
export default function ContactForm() {
  const [status, setStatus] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setStatus(SENT);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" data-8b-motion="feed" data-8b-items=":scope > *" onSubmit={onSubmit}>
      <label className="m-field">
        <span className="m-field__label">your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">what needs printing</span>
        <textarea className="m-field__input" name="message" rows={4} required />
      </label>
      {" "}
      <div className="contact__send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">send it</span>
        </button>
        {" "}
        <p className="m-text-3 contact__status" role="status" data-sent={SENT}>{status}</p>
      </div>
    </form>
  );
}
