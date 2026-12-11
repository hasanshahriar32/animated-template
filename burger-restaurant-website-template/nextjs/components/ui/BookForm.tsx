'use client';

import { useState, type FormEvent } from 'react';

const SENT = "Thanks. We'll text you within the hour to confirm the booth.";
const ERROR = 'Please add your name, mobile, date, time and how many of you are coming.';

/**
 * The booth booking form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive bookings, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function BookForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { setStatus(ERROR); form.reportValidity(); return; }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" id="book" className="vs-form m-surface" action="#book" method="post" noValidate onSubmit={submit}>
      <div className="vs-form__intro">
        <h3 className="m-text-4">Book a booth</h3>
        <p className="m-text-5">For six to twelve people. We text you to confirm within the hour.</p>
      </div>
      <div className="vs-form__grid">
        <label className="m-field">
          <span className="m-field__label">Name</span>
          <input className="m-field__control" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Mobile</span>
          <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Date</span>
          <input className="m-field__control" type="date" name="date" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Time</span>
          <select className="m-field__control" name="time" required>
            <option value="">Choose a time</option>
            {['17:00', '18:00', '19:00', '20:00', '21:00'].map(time => <option key={time}>{time}</option>)}
          </select>
        </label>
        {" "}
        <label className="m-field vs-form__wide">
          <span className="m-field__label">How many of you</span>
          <select className="m-field__control" name="party" required>
            <option value="">Choose a number</option>
            {['6', '7', '8', '9', '10', '11', '12'].map(count => <option key={count}>{count}</option>)}
          </select>
        </label>
        {" "}
        <label className="m-field vs-form__wide">
          <span className="m-field__label">Anything we should know</span>
          <textarea className="m-field__control" name="note" rows={3} />
        </label>
      </div>
      <div className="vs-form__foot">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request the booth</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
        {" "}
        <p className="vs-form__status m-text-5" role="status" data-sent={SENT} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}
