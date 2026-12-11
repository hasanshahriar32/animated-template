'use client';

import { useState, type FormEvent } from 'react';

const SENT = "Thank you. We'll call you within one working day.";
const MISSING = 'Please add your name and a phone number so we can call you back.';

/** The contact form: checks name and phone, shows a line and clears the form. Nothing is sent anywhere. */
export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';
    const ok = field('name') && field('phone');
    setStatus(ok ? SENT : MISSING);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" action="#" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__control" name="phone" type="tel" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" name="email" type="email" autoComplete="email" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What is it about?</span>
        <select className="m-field__control" name="topic">
          <option>Heel or arch pain</option>
          <option>A nail problem</option>
          <option>Corns, calluses or verrucas</option>
          <option>A sports injury</option>
          <option>My child's feet</option>
          <option>A diabetic foot check</option>
          <option>Custom insoles</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Best time to call</span>
        <select className="m-field__control" name="time">
          <option>Any time</option>
          <option>Weekday morning</option>
          <option>Weekday afternoon</option>
          <option>Weekday evening</option>
          <option>Saturday morning</option>
        </select>
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Anything we should know?</span>
        <textarea className="m-field__control" name="message" rows={3} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Request a call back</span>
        <span className="m-btn__cap" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M4 12 12 4M5 4h7v7" />
          </svg>
        </span>
      </button>
      {" "}
      <p className="ct-status m-text-4" role="status" hidden={status === null} data-sent={SENT} data-missing={MISSING}>{status}</p>
    </form>
  );
}
