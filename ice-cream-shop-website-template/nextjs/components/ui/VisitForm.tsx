'use client';

import { useState, type CSSProperties, type FormEvent } from 'react';

const SENT = 'Thank you! We’ll write back within a day.';

/**
 * The booking form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive bookings, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="visit__form m-surface" data-8b-motion="stick" action="#" method="post" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.12s" } as CSSProperties} data-8b-enter="90%" onSubmit={submit}>
      <h3 className="m-text-4">Book a birthday, a school Saturday or a pint</h3>
      {" "}
      <label className="visit__label">
        <span className="m-text-5">Your name</span>
        <input className="m-field" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="visit__label">
        <span className="m-text-5">Email</span>
        <input className="m-field" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="visit__label">
        <span className="m-text-5">What for?</span>
        {" "}
        <select className="m-field" name="topic">
          {" "}
          <option>A birthday at the counter</option>
          {" "}
          <option>Saturday churn school</option>
          {" "}
          <option>Joining the Pint Club</option>
          {" "}
          <option>Something else</option>
          {" "}
        </select>
        {" "}
      </label>
      {" "}
      <div className="visit__pair">
        <label className="visit__label">
          <span className="m-text-5">Date</span>
          <input className="m-field" type="date" name="date" />
        </label>
        {" "}
        <label className="visit__label">
          <span className="m-text-5">How many of you?</span>
          <input className="m-field" type="number" name="guests" min="1" max="20" inputMode="numeric" />
        </label>
      </div>
      {" "}
      <label className="visit__label">
        <span className="m-text-5">Anything we should know?</span>
        <textarea className="m-field" name="note" rows={3} />
      </label>
      {" "}
      <button className="m-btn-2" type="submit">
        <span className="m-btn-2__label">Send the booking</span>
      </button>
      {" "}
      <p className="m-text-5 visit__status" role="status" aria-live="polite" data-sent={SENT} hidden={!sent}>{sent ? SENT : ''}</p>
    </form>
  );
}
