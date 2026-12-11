'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you — we will call you within two working days.';
const MISSING = 'Please add your name, email and postcode.';

/**
 * The site-visit form. It only checks the required fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post `new FormData(form)` to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const missing = [...form.querySelectorAll<HTMLInputElement>('[required]')].some(field => !field.value.trim());
    setStatus(missing ? MISSING : SENT);
    if (!missing) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct__form" action="#" method="post" noValidate onSubmit={submit}>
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
        <span className="m-field__label">Phone (optional)</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Postcode</span>
        <input className="m-field__input" name="postcode" type="text" autoComplete="postal-code" required />
      </label>
      {" "}
      <label className="m-field ct__wide">
        <span className="m-field__label">Roughly how big is the garden?</span>
        {" "}
        <select className="m-field__input" name="size">
          {" "}
          <option>Courtyard or small town garden</option>
          {" "}
          <option>Up to a quarter of an acre</option>
          {" "}
          <option>A quarter to one acre</option>
          {" "}
          <option>More than an acre</option>
          {" "}
        </select>
        {" "}
      </label>
      {" "}
      <label className="m-field ct__full">
        <span className="m-field__label">What would you like to change?</span>
        <textarea className="m-field__input" name="message" rows={4} />
      </label>
      {" "}
      <div className="ct__send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request a visit</span>
        </button>
        {" "}
        <p className="m-text-4 ct__status" role="status" aria-live="polite" data-sent={SENT} data-missing={MISSING}>{status}</p>
      </div>
    </form>
  );
}
