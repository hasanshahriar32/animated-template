'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

/**
 * The booking form. It checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive bookings, post `new FormData(form)` to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const date = useRef<HTMLInputElement>(null);

  // The earliest bookable date is today.
  useEffect(() => {
    if (date.current) date.current.min = new Date().toISOString().slice(0, 10);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSent(true);
  };

  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" type="text" name="name" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">E-mail</span>
        <input className="m-field__input" type="email" name="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Date</span>
        <input className="m-field__input" type="date" name="date" required ref={date} />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Bike</span>
        <select className="m-field__input" name="bike">
          <option>Town</option>
          <option>Climber</option>
          <option>Hauler</option>
          <option>Pocket</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Collect from</span>
        <select className="m-field__input" name="stand">
          <option>A · Station Arches</option>
          <option>B · Kelham Island</option>
          <option>C · Division Street</option>
          <option>D · Endcliffe Park</option>
          <option>E · Hillsborough</option>
        </select>
      </label>
      {" "}
      <div className="contact__send">
        <button className="m-btn" type="submit" disabled={sent}>
          <span className="m-btn__label">Request the booking</span>
        </button>
        <p className="m-text-4 contact__status" role="status" hidden={!sent}>Thank you, your request is in. We will confirm by e-mail within the hour.</p>
      </div>
    </form>
  );
}
