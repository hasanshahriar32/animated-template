'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

/** The message form of the visit section: a valid submit shows the thank-you line and clears the fields. */
export default function VisitForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="m-surface-4 visit__form" action="#" method="post" onSubmit={onSubmit}>
      <h3 className="m-text-4">Write to us</h3>
      {" "}
      <label className="visit__field">
        <span className="m-text-5">Name</span>
        <input type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="visit__field">
        <span className="m-text-5">Email</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="visit__field">
        <span className="m-text-5">Message</span>
        <textarea name="message" rows={3} required />
      </label>
      {" "}
      <label className="visit__check">
        <input type="checkbox" name="newsletter" />
        <span className="m-text-5">Send me the monthly programme</span>
      </label>
      {" "}
      <button className="m-btn-2" type="submit">
        <span className="m-btn-2__label">Send</span>
      </button>
      {" "}
      <p className="visit__status m-text-5" role="status" hidden={!sent}>Thank you. We answer within two days.</p>
    </form>
  );
}
