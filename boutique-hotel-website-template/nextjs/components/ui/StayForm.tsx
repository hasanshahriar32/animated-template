'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. Your request is with Rosa; expect a letter within a day.';

/** The stay request form: it only shows a line; nothing is sent anywhere yet. */
export default function StayForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form m-surface" action="#" method="post" data-sent={SENT} onSubmit={submit}>
      <p className="m-text-3">A request for a stay</p>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Arriving</span>
        <input className="m-field__input" name="arrive" type="date" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Leaving</span>
        <input className="m-field__input" name="leave" type="date" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Guests</span>
        <select className="m-field__input" name="guests" defaultValue="Two">
          <option>One</option>
          <option>Two</option>
          <option>Three</option>
          <option>Four</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Room</span>
        <select className="m-field__input" name="room" defaultValue="Whichever is free">
          <option>A sea room</option>
          <option>A harbour room</option>
          <option>The tower</option>
          <option>Whichever is free</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="message" rows={3} />
      </label>
      {" "}
      <div className="contact__send contact__wide">
        <button className="m-btn-2" type="submit">
          <span className="m-btn-2__label">Send the request</span>
        </button>
        {" "}
        <p className="m-text-4 contact__status" aria-live="polite">{status}</p>
      </div>
    </form>
  );
}
