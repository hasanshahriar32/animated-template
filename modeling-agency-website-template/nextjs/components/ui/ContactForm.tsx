'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. A scout will reply within ten working days.';
const MISSING = 'Please fill in your name, age and email.';

/** The application form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const ok = ['name', 'age', 'email'].every(name => String(data.get(name) ?? '').trim());
    setStatus(ok ? SENT : MISSING);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Full name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Age</span>
        <input className="m-field__input" name="age" type="number" min="14" max="99" inputMode="numeric" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">City</span>
        <input className="m-field__input" name="city" type="text" autoComplete="address-level2" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Instagram or photo link</span>
        <input className="m-field__input" name="photos" type="url" placeholder="https://" />
      </label>
      {" "}
      <label className="ct-check">
        <input type="checkbox" name="guardian" />
        <span>I'm under 18 and a parent or guardian knows I'm applying.</span>
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send application</span>
          <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 5v7H5" />
          </svg>
        </button>
        {" "}
        <p className="m-text ct-status" role="status" aria-live="polite" data-sent={SENT} data-missing={MISSING}>{status}</p>
      </div>
    </form>
  );
}
