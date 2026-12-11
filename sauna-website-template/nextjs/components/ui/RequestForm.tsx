'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

const OK = 'Thank you. We will confirm your day by email within a few hours.';
const ERROR = 'Please add a date, your name and an email address.';

/** The day-request form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function RequestForm() {
  const dateRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toISOString().slice(0, 10);
  }, []);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setStatus(ok ? OK : ERROR);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="vs-form m-surface" action="#" method="post" noValidate data-ok={OK} data-error={ERROR} onSubmit={submit}>
      <h3 className="m-text-7 is-wide">Request a day</h3>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Date</span>
        <input ref={dateRef} className="m-field__input" type="date" name="date" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Guests</span>
        <select className="m-field__input" name="guests" defaultValue="2">
          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>
          <option>6</option>
        </select>
      </label>
      {" "}
      <label className="m-field is-wide">
        <span className="m-field__label">Pass</span>
        <select className="m-field__input" name="pass" defaultValue="Full day, 08:00–22:00">
          <option>Morning, 08:00–12:00</option>
          <option>Full day, 08:00–22:00</option>
          <option>Evening, 17:00–22:00</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__input" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field is-wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="note" rows={3} />
      </label>
      {" "}
      <div className="is-wide">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send request</span>
        </button>
      </div>
      <p className="vs-status m-text" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
