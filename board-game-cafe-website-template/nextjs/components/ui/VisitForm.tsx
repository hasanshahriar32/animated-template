'use client';

import { useState, type FormEvent } from 'react';

const DONE = "Thanks — we'll confirm your table by email within the hour.";
const ERROR = 'Please fill in the marked fields.';

/**
 * The table request form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { setStatus(ERROR); form.reportValidity(); return; }
    setStatus(DONE);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="vs-form" action="#" method="post" aria-labelledby="visit-form-title" onSubmit={submit}>
      <h3 className="m-text-5" id="visit-form-title">Request a table</h3>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Date</span>
        <input name="date" type="date" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Time</span>
        <select name="time" required>
          <option value="">Choose a time</option>
          <option>11:00</option>
          <option>13:00</option>
          <option>15:00</option>
          <option>17:00</option>
          <option>19:00</option>
          <option>21:00</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Players</span>
        <input name="players" type="number" min="1" max="24" defaultValue="4" required />
      </label>
      {" "}
      <label className="m-field vs-wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea name="note" rows={3} />
      </label>
      {" "}
      <div className="vs-send vs-wide">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send the request</span>
        </button>
        {" "}
        <p className="m-text-2 vs-status" role="status" aria-live="polite" data-done={DONE} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}
