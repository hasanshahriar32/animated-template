'use client';

import { useState, type FormEvent } from 'react';

/**
 * The free-lesson form. It only checks the required fields and shows the thank-you line: nothing is sent anywhere yet.
 * To receive bookings, post `new FormData(form)` to your form service inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#contact" method="post" onSubmit={submit}>
      <label className="m-field__wrap">
        <span className="m-text-6">Your name</span>
        <input className="m-field" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field__wrap">
        <span className="m-text-6">Email</span>
        <input className="m-field" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field__wrap span-2">
        <span className="m-text-6">Instrument</span>
        {" "}
        <select className="m-field" name="instrument">
          {" "}
          <option>Piano</option>
          <option>Guitar</option>
          <option>Voice</option>
          <option>Drums</option>
          <option>Production</option>
          <option>Not sure yet</option>
          {" "}
        </select>
        {" "}
      </label>
      {" "}
      <label className="m-field__wrap span-2">
        <span className="m-text-6">What would you like to play?</span>
        <textarea className="m-field" name="message" rows={3} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Book a free lesson</span>
      </button>
      {" "}
      <p className="form-status m-text-4" role="status" hidden={!sent}>Thank you! A mentor will write to you within a day to pick a time.</p>
    </form>
  );
}
