'use client';

import { useState, type FormEvent } from 'react';

/** The call request form: shows the thank-you line when name and phone or email are filled, else the error line. */
export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const reach = form.elements.namedItem('reach') as HTMLInputElement | null;
    const ok = Boolean(name && name.value.trim() && reach && reach.value.trim());
    setStatus(ok ? 'ok' : 'error');
    if (ok) form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="contact__form m-surface" action="#contact" method="post" noValidate onSubmit={onSubmit}>
      <div className="contact__pair">
        <div className="m-field">
          <label className="m-field__label" htmlFor="cf-name">Your name</label>
          <input className="m-field__control" id="cf-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="m-field">
          <label className="m-field__label" htmlFor="cf-phone">Phone or email</label>
          <input className="m-field__control" id="cf-phone" name="reach" type="text" autoComplete="tel" required />
        </div>
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="cf-age">Your child's age</label>
        <select className="m-field__control" id="cf-age" name="age" defaultValue="3 to 5 years">
          <option>Under 2</option>
          <option>2 to 3 years</option>
          <option>3 to 5 years</option>
          <option>5 to 8 years</option>
          <option>8 to 11 years</option>
        </select>
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="cf-note">What have you noticed?</label>
        <textarea className="m-field__control" id="cf-note" name="note" rows={4} />
      </div>
      <div className="contact__send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request a call</span>
          <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </button>
        {" "}
        <p className="m-text-4">We only use these details to call you back.</p>
      </div>
      <p className="contact__done m-text" role="status" hidden={status !== 'ok'}>Thank you — we'll call you within one working day.</p>
      <p className="contact__error m-text-4" hidden={status !== 'error'}>Please add your name and a phone number or email so we can reach you.</p>
    </form>
  );
}
