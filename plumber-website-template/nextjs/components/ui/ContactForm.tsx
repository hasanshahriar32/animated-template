'use client';

import { useState, type FormEvent } from 'react';

const DONE = "Thanks. We'll call you back within the working hour.";
const INVALID = 'Please add your name and a phone number.';
const JOBS = ['Boiler', 'Radiators', 'Underfloor heating', 'Leak', 'Bathroom', 'Hot water cylinder', 'Heat pump', 'Something else'];

/**
 * The call-back form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus(INVALID);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    setStatus(DONE);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct__form m-surface" action="#contact" method="post" noValidate onSubmit={submit}>
      <label className="ct__field">
        <span className="m-text-4">Your name</span>
        <input className="m-field" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="ct__field">
        <span className="m-text-4">Phone</span>
        <input className="m-field" type="tel" name="phone" autoComplete="tel" required />
      </label>
      {" "}
      <label className="ct__field">
        <span className="m-text-4">Postcode</span>
        <input className="m-field" type="text" name="postcode" autoComplete="postal-code" />
      </label>
      {" "}
      <label className="ct__field">
        <span className="m-text-4">The job</span>
        <select className="m-field" name="job">
          {" "}
          {JOBS.map(job => (
            <option key={job}>{job}</option>
          ))}
          {" "}
        </select>
      </label>
      {" "}
      <label className="ct__field ct__field--wide">
        <span className="m-text-4">What's happening</span>
        <textarea className="m-field" name="message" rows={4} />
      </label>
      {" "}
      <div className="ct__send">
        <p className="ct__status m-text-4" role="status" data-done={DONE} data-invalid={INVALID}>{status}</p>
        {" "}
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send request</span>
          <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </button>
      </div>
    </form>
  );
}
