'use client';

import { useState, type FormEvent } from 'react';

const OK = 'Thank you — we will reply within two working days.';
const ERROR = 'Please add your name, a valid email and a line about what we should look at.';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post `new FormData(form)` to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [invalid, setInvalid] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')];
    const bad = fields.find(field => !field.value.trim() || !field.checkValidity());
    if (bad) {
      setInvalid(bad.name);
      setStatus(ERROR);
      bad.focus();
      return;
    }
    setInvalid('');
    setStatus(OK);
    form.reset();
  };

  // The original sets a bare aria-invalid attribute (empty value); the type only lists the usual values.
  const flag = (name: string) => (invalid === name ? ('' as unknown as 'true') : undefined);

  return (
    <form data-8b-placeholder="form" className="contact__form" action="#contact" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__control" type="text" name="name" autoComplete="name" required aria-invalid={flag('name')} />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" type="email" name="email" autoComplete="email" required aria-invalid={flag('email')} />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What should we look at?</span>
        <textarea className="m-field__control" name="message" rows={4} required aria-invalid={flag('message')} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send</span>
        <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1 8h12M9 3.5 13.5 8 9 12.5" />
        </svg>
      </button>
      {" "}
      <p className="m-text contact__status" role="status" data-ok={OK} data-error={ERROR}>{status}</p>
    </form>
  );
}
