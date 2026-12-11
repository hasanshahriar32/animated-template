'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you — we will call within one working day to agree a time.';
const ERROR = 'Please add your name and a phone number or an email address.';

/**
 * The booking form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) || '').trim();
    const ok = text('name') && (text('phone') || text('email'));
    setStatus(ok ? SENT : ERROR);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Car — make, model, year</span>
        <input className="m-field__input" name="car" type="text" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Treatment</span>
        <select className="m-field__input" name="treatment">
          <option>Not sure yet</option>
          <option>Paint correction</option>
          <option>Ceramic coating</option>
          <option>Interior care</option>
          <option>Full five-day treatment</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">When</span>
        <select className="m-field__input" name="when">
          <option>As soon as possible</option>
          <option>Next month</option>
          <option>In two to three months</option>
        </select>
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="notes" rows={4} />
      </label>
      {" "}
      <div className="contact__send contact__wide">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request an inspection</span>
        </button>
        {" "}
        <p className="m-text contact__status" role="status" data-sent={SENT} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}
