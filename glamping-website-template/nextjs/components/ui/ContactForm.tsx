'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. A host will write back within a day.';
const MISSING = 'Please add your name and a valid email.';

/** contact: the booking request form with its status line */
export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement | null;
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    const ok = Boolean(name?.value.trim()) && /\S+@\S+\.\S+/.test(email?.value ?? '');
    setStatus(ok ? SENT : MISSING);
    if (ok) form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="m-surface contact__form" action="#" method="post" noValidate onSubmit={onSubmit}>
      <label className="m-field-2">
        <span className="m-field-2__label">Your name</span>
        <input className="m-field-2__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field-2">
        <span className="m-field-2__label">Email</span>
        <input className="m-field-2__control" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field-2">
        <span className="m-field-2__label">Ridge</span>
        <select className="m-field-2__control" id="contact-ridge" name="ridge">
          <option>Snowline</option>
          <option>Red Bench</option>
          <option>Salt Rim</option>
          <option>Juniper Mesa</option>
          <option>Any ridge</option>
        </select>
      </label>
      {" "}
      <label className="m-field-2">
        <span className="m-field-2__label">Stay</span>
        <select className="m-field-2__control" id="contact-stay" name="stay">
          <option>Rim cabin</option>
          <option>Glass dome</option>
          <option>Shell pod</option>
          <option>Canvas suite</option>
        </select>
      </label>
      {" "}
      <label className="m-field-2">
        <span className="m-field-2__label">Arrival date</span>
        <input className="m-field-2__control" name="arrival" type="date" />
      </label>
      {" "}
      <label className="m-field-2">
        <span className="m-field-2__label">Nights</span>
        <select className="m-field-2__control" id="contact-nights" name="nights">
          <option>2 nights</option>
          <option>1 night</option>
          <option>3 nights</option>
          <option>5 nights</option>
        </select>
      </label>
      {" "}
      <label className="m-field-2 is-wide">
        <span className="m-field-2__label">Anything we should know</span>
        <textarea className="m-field-2__control" name="message" rows={3} />
      </label>
      {" "}
      <div className="contact__actions">
        <p className="m-text-5">We reply within a day. Nothing is charged until you confirm the dates.</p>
        {" "}
        <button className="m-btn" type="submit">
          <span className="m-btn__label">
            <span className="m-btn__text">Send request</span>
          </span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </button>
      </div>
      <p className="m-text contact__status" role="status" hidden={status === null} data-sent={SENT} data-missing={MISSING}>{status}</p>
    </form>
  );
}
