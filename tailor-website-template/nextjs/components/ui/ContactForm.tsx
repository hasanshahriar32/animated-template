'use client';

import { useState } from 'react';

const DONE = "Thank you. A cutter will reply within one working day with fitting times.";

/** the fitting request form: submitted empty it shows the browser's validation, filled it clears and shows a thank-you line */
export default function ContactForm() {
  const [status, setStatus] = useState('');

  return (
    <form
      data-8b-placeholder="form"
      className="co-form"
      action="#contact"
      method="post"
      onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        setStatus(DONE);
        form.reset();
      }}
    >
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Where</span>
        <select className="m-field__input" name="where">
          <option>The Edinburgh workroom</option>
          <option>A trunk show</option>
          <option>Cuttings by post first</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone (optional)</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" />
      </label>
      {" "}
      <label className="m-field co-wide">
        <span className="m-field__label">What would you like made?</span>
        <textarea className="m-field__input" name="message" rows={3} />
      </label>
      {" "}
      <div className="co-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request a fitting</span>
        </button>
        {" "}
        <p className="m-text-7 co-status" role="status">{status}</p>
        {" "}
        <template className="co-done" dangerouslySetInnerHTML={{ __html: DONE }} />
      </div>
    </form>
  );
}
