'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We reply within two working days.';
const INVALID = 'Please fill in your name, a valid email and a message.';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus(INVALID);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__control" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">I am asking about</span>
        {" "}
        <select className="m-field__control" name="topic">
          {" "}
          <option>A class</option>
          {" "}
          <option>A commission</option>
          {" "}
          <option>Membership</option>
          {" "}
          <option>Something else</option>
          {" "}
        </select>
        {" "}
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Message</span>
        <textarea className="m-field__control" name="message" rows={3} required />
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__fill" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="m-btn__label">Send message</span>
        </button>
        {" "}
        <p className="ct-status m-text" role="status" data-sent={SENT} data-invalid={INVALID}>{status}</p>
      </div>
    </form>
  );
}
