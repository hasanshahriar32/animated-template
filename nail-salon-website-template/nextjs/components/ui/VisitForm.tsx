'use client';

import { useRef, useState } from 'react';

const SENT = 'Thank you. We will call you within the day to fix a time.';

/** The booking request form: checks the fields, shows the thank-you line and clears the form. Sends nothing. */
export default function VisitForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('');

  return (
    <form
      data-8b-placeholder="form"
      className="visit__form"
      action="#"
      method="post"
      data-sent={SENT}
      ref={form}
      onSubmit={event => {
        event.preventDefault();
        if (!form.current?.reportValidity()) return;
        setStatus(SENT);
        form.current.reset();
      }}
    >
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__control" name="phone" type="tel" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Finish</span>
        <select className="m-field__control" name="finish">
          <option>Not sure yet</option>
          <option>Glass</option>
          <option>Chrome</option>
          <option>Milk</option>
          <option>Bare</option>
          <option>Duo</option>
          <option>Sculpt</option>
          <option>Pedicure</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Best day</span>
        <select className="m-field__control" name="day">
          <option>Any day</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
          <option>Saturday</option>
          <option>Sunday</option>
        </select>
      </label>
      {" "}
      <label className="m-field visit__wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__control" name="note" rows={3} />
      </label>
      {" "}
      <button className="m-btn-2" type="submit">
        <span className="m-btn-2__label">Request a time</span>
      </button>
      {" "}
      <p className="visit__status m-text visit__wide" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
