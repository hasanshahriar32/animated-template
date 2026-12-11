'use client';

import { useRef, useState } from 'react';

/** contact form: checks the fields, clears itself and shows the thank-you line; sends nothing */
export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  return (
    <form
      data-8b-placeholder="form"
      className="ct__form"
      action="#"
      method="post"
      ref={form}
      onSubmit={event => {
        event.preventDefault();
        if (!form.current?.reportValidity()) return;
        form.current.reset();
        setSent(true);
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
        <span className="m-field__label">Message</span>
        <textarea className="m-field__input" name="message" rows={4} required />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send to the box office</span>
      </button>
      {" "}
      <p className="ct__status m-text-5" role="status" hidden={!sent}>Thank you. The box office answers within a day.</p>
    </form>
  );
}
