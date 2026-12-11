'use client';

import { useState, type FormEvent } from 'react';

/**
 * The free-session form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" onSubmit={submit}>
      <h3 className="m-text-3">Book a free session</h3>
      <div className="contact__fields">
        <label className="m-field">
          <span className="m-field__label">Child’s first name</span>
          <input className="m-field__input" name="child" type="text" autoComplete="off" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Squad</span>
          <select className="m-field__input" name="squad" required>
            {" "}
            <option value="">Choose a squad</option>
            {" "}
            <option>Mini Colts, under 6 to under 8</option>
            {" "}
            <option>Juniors, under 9 to under 12</option>
            {" "}
            <option>Youth, under 13 to under 16</option>
            {" "}
            <option>Girls, under 10 to under 18</option>
            {" "}
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Parent’s email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Phone, if you prefer a call</span>
          <input className="m-field__input" name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Book the session</span>
        <span className="m-btn__mark" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M4 12 12 4M5.5 4H12v6.5" />
          </svg>
        </span>
      </button>
      {" "}
      <p className="m-text-6 contact__status" role="status" hidden={!sent}>Thank you. We’ll reply within a day with a time and your coach’s name.</p>
    </form>
  );
}
