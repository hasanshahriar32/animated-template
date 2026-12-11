'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

const DONE = "Thanks, we'll text you within the hour to confirm your slot.";
const MISSING = 'Please add your name and a mobile number so we can confirm.';

/** booking form: a status line after sending; an empty name or mobile asks for them, a full form is thanked and reset */
export default function BookForm() {
  const [status, setStatus] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';
    const ready = value('name') && value('mobile');
    setStatus(ready ? DONE : MISSING);
    if (ready) form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="book__form m-surface" action="#" method="post" data-done={DONE} data-missing={MISSING} onSubmit={onSubmit}>
      <h3 className="m-text-5">Tell us about the car</h3>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Mobile</span>
        <input className="m-field__control" name="mobile" type="tel" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Vehicle size</span>
        <select className="m-field__control" name="size" defaultValue="Family & estate">
          <option>Small car</option>
          <option>Family &amp; estate</option>
          <option>SUV &amp; van</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Service</span>
        <select className="m-field__control" name="service">
          <option>Hand wash</option>
          <option>Wash &amp; vac</option>
          <option>Mini valet</option>
          <option>Full valet</option>
          <option>Paint protection</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Preferred day</span>
        <input className="m-field__control" name="day" type="date" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Anything we should know?</span>
        <textarea className="m-field__control" name="notes" rows={3} />
      </label>
      {" "}
      <div className="book__send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request a slot</span>
          <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" />
          </svg>
        </button>
        {" "}
        <p className="book__status m-text-4" role="status">{status}</p>
      </div>
    </form>
  );
}
