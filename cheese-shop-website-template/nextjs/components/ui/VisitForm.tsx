'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We’ll reply within a day, usually before the shop opens.';
const INVALID = 'Please add your name and a valid email address.';

/** visit form: checks the name and email, shows a thank-you or error line; sends nothing */
export default function VisitForm() {
  const [status, setStatus] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    const valid = !!(name && email && name.value.trim() && email.checkValidity() && email.value.trim());
    setStatus(valid ? SENT : INVALID);
    if (valid) form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="visit__form" action="#" method="post" noValidate onSubmit={submit}>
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
      <label className="m-field">
        <span className="m-field__label">What can we cut for you?</span>
        <textarea className="m-field__input" name="message" rows={3} />
      </label>
      {" "}
      <button className="m-btn-2" type="submit">
        <span className="m-btn-2__label">Send to the shop</span>
      </button>
      {" "}
      <p className="m-text visit__status" role="status" aria-live="polite" data-sent={SENT} data-invalid={INVALID}>{status}</p>
    </form>
  );
}
