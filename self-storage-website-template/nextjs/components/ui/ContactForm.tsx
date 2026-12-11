'use client';

import { useState, type FormEvent } from 'react';

const DONE = 'Thank you. We will call you within the hour to confirm your unit.';
const MISSING = 'Please add your name and a phone number or email.';

/**
 * The reservation form. It only checks the name and contact fields and shows a line: nothing is sent anywhere yet.
 * To receive reservations, post `new FormData(form)` to your service inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement | null)?.value.trim() ?? '';
    const contact = (form.elements.namedItem('contact') as HTMLInputElement | null)?.value.trim() ?? '';
    const done = Boolean(name && contact);
    setStatus(done ? DONE : MISSING);
    if (done) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct__form m-surface" action="#" method="post" noValidate onSubmit={submit}>
      <h3 className="ct__formtitle m-text-6">Reserve a unit</h3>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone or email</span>
        <input className="m-field__input" name="contact" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Size</span>
        {" "}
        <select className="m-field__input" name="size" defaultValue="Spare room, 75 sq ft">
          {" "}
          <option>Locker, 15 sq ft</option>
          {" "}
          <option>Box room, 35 sq ft</option>
          {" "}
          <option>Spare room, 75 sq ft</option>
          {" "}
          <option>Garage, 150 sq ft</option>
          {" "}
          <option>Not sure yet</option>
          {" "}
        </select>
        {" "}
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Move-in date</span>
        <input className="m-field__input" type="date" name="date" />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Hold it for a week</span>
      </button>
      {" "}
      <p className="ct__status m-text-2" role="status" aria-live="polite" data-done={DONE} data-missing={MISSING}>{status}</p>
    </form>
  );
}
