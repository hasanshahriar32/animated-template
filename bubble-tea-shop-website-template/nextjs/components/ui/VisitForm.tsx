'use client';

import { useState, type FormEvent } from 'react';

/** The group order form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive orders, post the form data to your endpoint inside submit(), or remove the form. */
export default function VisitForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="visit__form m-surface" action="#visit" method="post" onSubmit={submit}>
      <h3 className="m-text-4">Group orders</h3>
      <p className="m-text">Ten cups or more for an office, a party or a study group? Tell us when, and we will have them shaken and sealed.</p>
      <div className="visit__pair">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="visit__pair">
        <label className="m-field">
          <span className="m-field__label">How many cups</span>
          <input className="m-field__control" name="cups" type="number" min="10" max="200" inputMode="numeric" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Day and time</span>
          <input className="m-field__control" name="when" type="text" />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__control" name="message" rows={3} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send the order</span>
      </button>
      {" "}
      <p className="visit__status m-text" role="status" hidden={!sent}>Thanks, your order is with us. We will confirm by email within a day.</p>
    </form>
  );
}
