'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will answer within one working day.';
const INVALID = 'Please add your name, an email address and a message.';

/** contact: address, opening hours, phone and email on the left, a contact form on the right */
export default function Contact() {
  const [status, setStatus] = useState('');
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const valid = form.checkValidity();
    setStatus(valid ? SENT : INVALID);
    if (valid) form.reset();
  };
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-info">
        <span className="ct-glow" aria-hidden="true" data-8b-motion="glow" />
        {" "}
        <div data-8b-motion="rise" data-8b-items=":scope > *">
          <h2 id="contact-title" className="m-text-2">Come and see them lit</h2>
          <address className="ct-address m-text">Glim Lighting<br />1 Example Street<br />Glasgow G00 0AA</address>
        </div>
        <dl className="ct-hours m-text">
          <dt>Tuesday to Saturday</dt>
          <dd>10:00 to 18:00</dd>
          <dt>Thursday</dt>
          <dd>until 21:00</dd>
          <dt>Sunday</dt>
          <dd>12:00 to 17:00</dd>
          <dt>Monday</dt>
          <dd>closed</dd>
        </dl>
        <p className="ct-reach m-text">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">0141 000 0000</a>
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@glim.example">hello@glim.example</a>
        </p>
      </div>
      <form data-8b-placeholder="form" className="ct-form" action="#" method="post" noValidate onSubmit={onSubmit}>
        <p className="m-text">Tell us about a lamp, a room or a repair. A person in the shop answers within one working day.</p>
        <div className="ct-field">
          <label className="m-text-3" htmlFor="ct-name">Your name</label>
          <input className="m-field" id="ct-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="ct-field">
          <label className="m-text-3" htmlFor="ct-email">Email</label>
          <input className="m-field" id="ct-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="ct-field ct-field--wide">
          <label className="m-text-3" htmlFor="ct-topic">It is about</label>
          {" "}
          <select className="m-field" id="ct-topic" name="topic">
            {" "}
            <option>A lamp from the shop</option>
            {" "}
            <option>A lighting plan</option>
            {" "}
            <option>A repair</option>
            {" "}
            <option>Borrowing a lamp</option>
            {" "}
            <option>A Thursday visit</option>
            {" "}
          </select>
        </div>
        <div className="ct-field ct-field--wide">
          <label className="m-text-3" htmlFor="ct-message">Message</label>
          <textarea className="m-field" id="ct-message" name="message" rows={4} required />
        </div>
        <div className="ct-send">
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send</span>
          </button>
          {" "}
          <p className="ct-status m-text-3" role="status" data-sent={SENT} data-invalid={INVALID}>{status}</p>
        </div>
      </form>
    </section>
  );
}
