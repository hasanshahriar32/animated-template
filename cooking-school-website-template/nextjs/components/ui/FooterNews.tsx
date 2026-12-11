'use client';

import { useState } from 'react';

/** footer: timetable email form with its status line */
export default function FooterNews() {
  const [status, setStatus] = useState('');
  return (
    <div className="footer__news wrap">
      <p className="m-text-2">The term's timetable comes out four times a year. Leave your email and it comes to you first.</p>
      <form
        data-8b-placeholder="form"
        className="footer__form"
        data-done="Thank you. The next timetable will come to you first."
        onSubmit={e => {
          e.preventDefault();
          setStatus(e.currentTarget.dataset.done ?? '');
          e.currentTarget.reset();
        }}
      >
        <label className="m-field">
          <span className="m-field__label">Email:</span>
          <input className="m-field__input" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <button className="m-icon" type="submit" aria-label="Subscribe">
          <span className="m-icon__glyph" aria-hidden="true">(→)</span>
        </button>
      </form>
      <p className="footer__status m-text-3" role="status">{status}</p>
    </div>
  );
}
