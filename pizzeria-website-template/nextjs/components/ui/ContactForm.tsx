'use client';

import { useState, type FormEvent } from 'react';

const SENT = "Thank you. We'll ring or write back today, between two pies.";
const ERROR = 'I need your name and a phone number or email to get back to you.';

const REASONS = ['Book a table', 'Order pies for a party', 'Join the dough school', 'Just say hello'];

/**
 * The request form. It only checks the name and the phone or email and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint (Formspree, Netlify Forms, your booking system) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const reach = form.elements.namedItem('reach') as HTMLInputElement | null;
    if (!name || !reach) return;
    if (!name.value.trim() || !reach.value.trim()) {
      setStatus(ERROR);
      (name.value.trim() ? reach : name).focus();
      return;
    }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" noValidate data-sent={SENT} data-error={ERROR} onSubmit={submit}>
      <div className="contact__field contact__field--wide">
        <label className="m-text-4" htmlFor="contact-reason">I'd like to</label>
        {" "}
        <select className="m-field" id="contact-reason" name="reason">
          {" "}
          {REASONS.map(reason => (
            <option key={reason}>{reason}</option>
          ))}
          {" "}
        </select>
      </div>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-name">Your name</label>
        <input className="m-field" id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-reach">Phone or email</label>
        <input className="m-field" id="contact-reach" name="reach" type="text" autoComplete="email" required />
      </div>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-date">Which day</label>
        <input className="m-field" id="contact-date" name="date" type="date" />
      </div>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-guests">How many of you</label>
        <input className="m-field" id="contact-guests" name="guests" type="number" min="1" max="40" inputMode="numeric" />
      </div>
      <div className="contact__field contact__field--wide">
        <label className="m-text-4" htmlFor="contact-note">Anything else</label>
        <textarea className="m-field" id="contact-note" name="note" rows={3} />
      </div>
      <div className="contact__send">
        <span className="contact__rings" aria-hidden="true">
          <span className="contact__ring m-ring" />
          <span className="contact__ring m-ring" />
          <span className="contact__ring m-ring" />
          <span className="contact__ring m-ring" />
          <span className="contact__ring m-ring" />
          <span className="contact__ring m-ring" />
        </span>
        {" "}
        <button className="m-round contact__submit" type="submit" aria-label="Send my request">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      <p className="contact__status m-text" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
