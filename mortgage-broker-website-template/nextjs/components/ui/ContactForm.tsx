'use client';

import { useState, type FormEvent } from 'react';

/**
 * The call-back form. It only checks the required fields, clears itself and shows a thank-you line: nothing is sent anywhere yet.
 * To receive requests, post `new FormData(form)` to your endpoint (Formspree, a route handler on a server build, your own API)
 * inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form m-surface-3" action="#contact" method="post" onSubmit={submit}>
      <h3 className="m-text-4">Request a call back</h3>
      <div className="contact__pair">
        <div className="contact__field">
          <label className="m-text-5" htmlFor="callback-name">Your name</label>
          <input className="m-field" id="callback-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="contact__field">
          <label className="m-text-5" htmlFor="callback-phone">Phone number</label>
          <input className="m-field" id="callback-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
      </div>
      <div className="contact__field">
        <label className="m-text-5" htmlFor="callback-email">Email (optional)</label>
        <input className="m-field" id="callback-email" name="email" type="email" autoComplete="email" />
      </div>
      <div className="contact__pair">
        <div className="contact__field">
          <label className="m-text-5" htmlFor="callback-plan">What are you planning?</label>
          <select className="m-field" id="callback-plan" name="plan">
            <option>Buying my first home</option>
            <option>Moving home</option>
            <option>Remortgaging</option>
            <option>Buy-to-let</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="contact__field">
          <label className="m-text-5" htmlFor="callback-time">Best time to call</label>
          <select className="m-field" id="callback-time" name="time">
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening, until 8pm</option>
          </select>
        </div>
      </div>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Request a call</span>
      </button>
      {" "}
      <p className="m-text-6 contact__status" role="status" hidden={!sent}>Thank you. An adviser will call you within one working day.</p>
    </form>
  );
}
