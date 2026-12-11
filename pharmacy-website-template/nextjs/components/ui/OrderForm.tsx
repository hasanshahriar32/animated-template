'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

/** the repeat order form: a valid submit shows the thank-you line and clears the fields */
export default function OrderForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="contact__form m-surface" id="order" action="#order" method="post" data-8b-motion="rule" onSubmit={onSubmit}>
      <h3 className="m-text-3">Order a repeat</h3>
      <p className="m-text-5">We reply within one working day. For anything urgent, ring the counter.</p>
      <div className="contact__pair">
        <label className="m-field">
          <span className="m-field__label">Full name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Date of birth</span>
          <input className="m-field__input" name="birthdate" type="text" inputMode="numeric" placeholder="DD / MM / YYYY" autoComplete="bday" />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Mobile number</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Medicines you need</span>
        <textarea className="m-field__input" name="medicines" rows={3} />
      </label>
      {" "}
      <fieldset className="contact__choice">
        <legend className="m-field__label">How should it reach you?</legend>
        {" "}
        <label className="m-text"><input type="radio" name="handover" defaultValue="collect" defaultChecked /> Collect at the counter</label>
        {" "}
        <label className="m-text"><input type="radio" name="handover" defaultValue="bike" /> Bike delivery</label>
      </fieldset>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send to the counter</span>
      </button>
      {" "}
      <p className="m-text-5 contact__status" role="status" hidden={!sent}>Thank you. A pharmacist will check your order and text you when it is packed.</p>
    </form>
  );
}
