'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'You’re on the list. We’ll email you a Monday within three weeks.';
const INVALID = 'We need your name and an email address we can write to.';

/**
 * The open-mic sign-up form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive sign-ups, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function OpenmicForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const valid = form.checkValidity();
    setStatus(valid ? SENT : INVALID);
    if (valid) form.reset();
    else form.querySelector<HTMLElement>(':invalid')?.focus();
  };
  return (
    <form data-8b-placeholder="form" className="om__form" action="#openmic" data-sent={SENT} data-invalid={INVALID} noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your best line (optional)</span>
        <input className="m-field__input" name="line" />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Put me on the list</span>
      </button>
      {" "}
      <p className="m-text-3 om__status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
