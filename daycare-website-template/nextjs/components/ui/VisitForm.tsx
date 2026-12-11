'use client';

import { useState, type FormEvent } from 'react';

/** The booking form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive bookings, post the form data to your endpoint inside submit(), or remove the form. */
export default function VisitForm() {
  const [done, setDone] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setDone(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="vi-form m-surface-3" action="#visit" method="post" data-8b-motion="press" onSubmit={submit}>
      <h3 className="m-text-4">Book your place</h3>
      <div className="vi-pair">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your child's age</span>
        <select className="m-field__control" name="age" defaultValue="Two">
          <option>Under one</option>
          <option>One</option>
          <option>Two</option>
          <option>Three</option>
          <option>Four</option>
        </select>
      </label>
      {" "}
      <fieldset className="vi-dates">
        <legend className="m-text-7">Which morning?</legend>
        {" "}
        <label className="vi-date">
          <input type="radio" name="morning" defaultValue="2026-10-10" defaultChecked />
          <span className="m-text-7">Sat 10 October</span>
        </label>
        {" "}
        <label className="vi-date">
          <input type="radio" name="morning" defaultValue="2026-10-17" />
          <span className="m-text-7">Sat 17 October</span>
        </label>
        {" "}
        <label className="vi-date">
          <input type="radio" name="morning" defaultValue="2026-10-24" />
          <span className="m-text-7">Sat 24 October</span>
        </label>
      </fieldset>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Anything we should know? (optional)</span>
        <textarea className="m-field__control" name="notes" rows={3} />
      </label>
      {" "}
      <div>
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Book my place</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
      <p className="m-text-5">We reply within one working day to confirm your place.</p>
      <p className="vi-done m-text-7" role="status" hidden={!done}>Thank you! We will email you within one working day to confirm your morning.</p>
    </form>
  );
}
