'use client';

import { useState, type FormEvent } from 'react';

/** The newsletter form of the visit section. It only checks the email and shows a thank-you line: nothing is sent anywhere yet. */
export default function VisitForm() {
  const [done, setDone] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setDone(true);
  };
  return (
    <form data-8b-placeholder="form" className="visit__form" action="#visit" method="post" onSubmit={submit}>
      <p className="m-text-7">The Saturday note</p>
      <p className="m-text-8">One email a month: what came in, what is on at the bench, nothing else.</p>
      <div className="visit__fields" hidden={done}>
        <label className="m-field">
          <span className="m-field__label">Your email</span>
          <input className="m-field__input" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <button className="m-btn-2" type="submit">
          <span className="m-btn__dot" aria-hidden="true" />
          <span className="m-btn__label">Sign me up</span>
        </button>
      </div>
      <p className="m-text visit__done" role="status" hidden={!done}>Thank you. The next note goes out on the first Saturday of the month.</p>
    </form>
  );
}
