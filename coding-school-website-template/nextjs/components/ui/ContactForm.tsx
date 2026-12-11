'use client';

import { useState, type FormEvent } from 'react';

/**
 * The contact form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive messages, post `new FormData(form)` to your endpoint (Formspree, your own API) inside submit(),
 * or remove the form.
 */
export default function ContactForm() {
  const [done, setDone] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setDone(true);
  };
  return (
    <form data-8b-placeholder="form" className="m-surface contact__form" action="#" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone, if you&apos;d rather we called</span>
        <input className="m-field__control" name="phone" type="tel" autoComplete="tel" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What would you like?</span>
        <select className="m-field__control" name="topic">
          <option>Book a taster evening</option>
          <option>Apply for January</option>
          <option>Ask about funding</option>
          <option>Ask something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Anything we should know?</span>
        <textarea className="m-field__control" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn" type="submit" disabled={done}>
        <span className="m-btn__label">Send</span>
      </button>
      {" "}
      <p className="m-text-5 contact__done" role="status" hidden={!done}>Thank you. A mentor will call or email within two working days.</p>
    </form>
  );
}
