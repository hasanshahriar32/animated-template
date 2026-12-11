'use client';

import { useState, type FormEvent } from 'react';

const DONE = 'Thank you. We will text you within the hour to confirm your table.';

const TIMES = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
const GUESTS = ['1', '2', '3', '4', '5', '6'];

/** The table request form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus(DONE);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" placeholder="Your name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" placeholder="For the text that confirms it" required />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Date</span>
        <input className="m-field__input" name="date" type="date" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Time</span>
        <select className="m-field__input" name="time" defaultValue="19:00">
          {TIMES.map(time => <option key={time}>{time}</option>)}
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Guests</span>
        <select className="m-field__input" name="guests" defaultValue="2">
          {GUESTS.map(guest => <option key={guest}>{guest}</option>)}
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Room</span>
        <select className="m-field__input" name="room">
          <option>The coal room</option>
          <option>Back room, by request</option>
        </select>
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="message" rows={3} placeholder="Allergies, a birthday, a high chair" />
      </label>
      {" "}
      <button className="m-btn-2 ct-submit" type="submit">
        <span className="m-btn-2__label">Request a table</span>
        <span className="m-btn-2__plus" aria-hidden="true" />
        <span className="m-btn-2__heat" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      {" "}
      <p className="ct-small m-text-7">We confirm by text within the hour.</p>
      <p className="ct-status m-text-7" role="status" aria-live="polite" data-done={DONE}>{status}</p>
    </form>
  );
}
