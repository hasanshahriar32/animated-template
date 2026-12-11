'use client';

import { useState, type FormEvent } from 'react';

const OK = 'Thank you — the forecast is on its way to your inbox.';
const ERROR = 'Please enter a work email so we can send the PDF.';

/**
 * The report form. It only checks the email and shows a line: nothing is sent anywhere yet.
 * To receive requests, post `new FormData(form)` to your endpoint inside submit(), or remove the form.
 */
export default function ReportForm() {
  const [status, setStatus] = useState('');
  const [invalid, setInvalid] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    if (!email) return;
    if (!email.value.trim() || !email.checkValidity()) {
      setStatus(ERROR);
      setInvalid(true);
      email.focus();
      return;
    }
    setInvalid(false);
    setStatus(OK);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="report__form" action="#report" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Work email</span>
        <input className="m-field__control" type="email" name="email" autoComplete="email" required aria-invalid={invalid ? 'true' : undefined} />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your role</span>
        <select className="m-field__control" name="role">
          <option>Brand or marketing</option>
          <option>Agency</option>
          <option>Creator</option>
          <option>Research or teaching</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send me the forecast</span>
        <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
        </svg>
      </button>
      {" "}
      <p className="m-text report__status" role="status" data-ok={OK} data-error={ERROR}>{status}</p>
    </form>
  );
}
