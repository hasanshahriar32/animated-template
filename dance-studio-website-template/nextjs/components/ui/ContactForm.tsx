'use client';

import { useState, type FormEvent } from 'react';

/** The booking form. It only checks the fields and shows a line: nothing is sent anywhere. */
export default function ContactForm() {
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    const hasName = Boolean(name?.value.trim());
    const ok = hasName && /.+@.+\..+/.test(email?.value ?? '');
    setError(!ok);
    if (!ok) { (hasName ? email : name)?.focus(); return; }
    setDone(true);
    setSent(true);
  };

  return (
    <form data-8b-placeholder="form" className="ct__form m-surface-5" action="#contact" method="post" noValidate onSubmit={submit}>
      <div className="ct__row">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="ct__row">
        <label className="m-field">
          <span className="m-field__label">Style</span>
          <select className="m-field__input" name="style">
            <option>Hip-hop</option>
            <option>Salsa</option>
            <option>Contemporary</option>
            <option>Heels</option>
            <option>Swing</option>
            <option>Bachata</option>
            <option>Not sure yet</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Best night</span>
          <select className="m-field__input" name="night">
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday open class</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Anything we should know?</span>
        <textarea className="m-field__input" name="message" rows={3} />
      </label>
      {" "}
      <button className="m-btn" type="submit" disabled={sent}>
        <span className="m-btn__label">Save my free class</span>
      </button>
      {" "}
      <p className="ct__error m-text-6" hidden={!error}>Please add your name and an email address so we can confirm your spot.</p>
      <p className="ct__done m-text" role="status" hidden={!done}>Thank you. We will email you within a day to confirm your class.</p>
    </form>
  );
}
