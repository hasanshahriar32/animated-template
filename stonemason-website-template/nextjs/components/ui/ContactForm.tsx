'use client';

import { useState, type FormEvent } from 'react';

/**
 * The enquiry form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    form.reset();
    setSent(true);
  };
  return (
    <form data-8b-placeholder="form" className="ct-form m-surface" action="#" method="post" onSubmit={submit}>
      <div className="ct-field">
        <label className="m-text-4" htmlFor="ct-name">Your name</label>
        <input className="m-field" id="ct-name" name="name" autoComplete="name" required />
      </div>
      <div className="ct-field">
        <label className="m-text-4" htmlFor="ct-contact">Email or phone</label>
        <input className="m-field" id="ct-contact" name="contact" autoComplete="email" required />
      </div>
      <div className="ct-field">
        <label className="m-text-4" htmlFor="ct-job">The job</label>
        {" "}
        <select className="m-field" id="ct-job" name="job">
          {" "}
          <option>Restoration or repointing</option>
          {" "}
          <option>New stonework</option>
          {" "}
          <option>Lettering or a memorial</option>
          {" "}
          <option>Not sure yet</option>
          {" "}
        </select>
      </div>
      <div className="ct-field">
        <label className="m-text-4" htmlFor="ct-message">What needs doing</label>
        <textarea className="m-field" id="ct-message" name="message" rows={4} />
      </div>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send to the yard</span>
      </button>
      {" "}
      <p className="ct-status m-text-4" role="status" hidden={!sent}>Thank you. Your note is with the yard; we will reply within two working days.</p>
    </form>
  );
}
