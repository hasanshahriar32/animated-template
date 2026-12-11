'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

const SENT = 'Thank you. A partner will call you within one working day.';

/**
 * The contact form: it checks the fields and shows a thank-you line, nothing is sent anywhere yet.
 * To receive messages, post new FormData(form) to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#contact" method="post" onSubmit={submit}>
      {children}
      {" "}
      <div className="contact__send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send to a partner</span>
        </button>
        {" "}
        <p className="m-text-7 contact__status" role="status" data-sent={SENT}>{status}</p>
      </div>
    </form>
  );
}
