'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. The next letter leaves the harbour in spring.';

/** The letter sign-up: it only shows a line; nothing is sent anywhere yet. */
export default function NewsForm() {
  const [sent, setSent] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="footer__news" action="#" method="post" data-sent={SENT} onSubmit={submit}>
      <p className="m-text-3">Letters from the harbour, four a year.</p>
      <div className="footer__news-row">
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
        {" "}
        <button className="m-btn-2" type="submit">
          <span className="m-btn-2__label">Subscribe</span>
        </button>
      </div>
      <p className="footer__sent m-text-4" aria-live="polite">{sent}</p>
    </form>
  );
}
