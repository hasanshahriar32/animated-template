'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will reply within a day with a time at the table.';
const ERROR = 'Please add your name, an email address and tick the box.';

/**
 * The booking request form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    const consent = form.elements.namedItem('consent') as HTMLInputElement | null;
    const valid = Boolean(name && email && consent && name.value.trim() && email.value.trim() && email.validity.valid && consent.checked);
    setStatus(valid ? SENT : ERROR);
    if (valid) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="vs-form" action="#visit" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">
          <span>Full</span>
          <span>name</span>
        </span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" placeholder="Alex Moray" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">
          <span>Email</span>
          <span>address</span>
        </span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" placeholder="alex@example.com" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">
          <span>Preferred</span>
          <span>day</span>
        </span>
        <select className="m-field__input" name="day">
          <option>Thursday</option>
          <option>Friday</option>
          <option>Saturday</option>
          <option>Any of the three</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">
          <span>What you</span>
          <span>reach for /</span>
        </span>
        <textarea className="m-field__input" name="notes" rows={2} placeholder="Smoke, old books, nothing too sweet" />
      </label>
      {" "}
      <label className="vs-consent">
        <input type="checkbox" name="consent" required />
        <span className="m-text-4">I understand that sessions are booked by hand and a reply may take a day.</span>
      </label>
      {" "}
      <div className="vs-send">
        <button className="m-btn-2" type="submit">
          <span className="m-btn-2__label">Send request</span>
          <span className="m-btn-2__dot" aria-hidden="true" />
        </button>
        {" "}
        <p className="vs-status m-text-4" role="status" aria-live="polite" data-sent={SENT} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}
