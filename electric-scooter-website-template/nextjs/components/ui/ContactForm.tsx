'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

const OK = 'Thank you. We will email you within a working day to fix the time.';
const ERROR = 'Please add your name and a valid email so we can confirm the ride.';

/**
 * The test-ride form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive bookings, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  // Keeps --cn-nh on the section equal to the form height, which the CSS uses to place the panel.
  useEffect(() => {
    const element = form.current;
    const section = element?.closest<HTMLElement>('#contact');
    if (!element || !section || !('ResizeObserver' in window)) return;
    const observer = new ResizeObserver(() => section.style.setProperty('--cn-nh', `${Math.ceil(element.offsetHeight + 14)}px`));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const el = event.currentTarget;
    const name = el.elements.namedItem('name') as HTMLInputElement;
    const email = el.elements.namedItem('email') as HTMLInputElement;
    const ok = name.value.trim() !== '' && email.value.trim() !== '' && email.validity.valid;
    setStatus(ok ? OK : ERROR);
    if (ok) el.reset();
  };

  return (
    <form data-8b-placeholder="form" className="cn-form m-surface" action="#" method="post" noValidate ref={form} onSubmit={submit}>
      <h3 className="m-text-5">Book a test ride</h3>
      <div className="cn-row">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="cn-row">
        <label className="m-field">
          <span className="m-field__label">Model</span>
          <select className="m-field__control" name="model">
            <option>H1 Classic</option>
            <option>H2 Panther</option>
            <option>H3 Courier</option>
            <option>Not sure yet</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Preferred day</span>
          <input className="m-field__control" name="day" type="date" />
        </label>
      </div>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Book my ride</span>
      </button>
      {" "}
      <p className="m-text-6 cn-status" role="status" hidden={status === null} data-ok={OK} data-error={ERROR}>{status}</p>
    </form>
  );
}
