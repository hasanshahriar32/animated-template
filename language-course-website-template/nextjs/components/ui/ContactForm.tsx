'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

/** contact: free-trial booking form; checks the fields, shows the thank-you line, sends nothing */
export default function ContactForm() {
  const [thanks, setThanks] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setThanks(true);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="co__form" action="#contact" method="post" onSubmit={submit}>
      <p className="m-title co__form-title">Book a free trial lesson</p>
      <div className="co__field">
        <label className="co__label" htmlFor="co-name">Your name</label>
        <input className="m-field" id="co-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="co__field">
        <label className="co__label" htmlFor="co-email">Email</label>
        <input className="m-field" id="co-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="co__pair">
        <div className="co__field">
          <label className="co__label" htmlFor="co-language">Language</label>
          {" "}
          <select className="m-field" id="co-language" name="language">
            {" "}
            <option>Spanish</option>
            <option>French</option>
            <option>Italian</option>
            <option>Portuguese</option>
            <option>German</option>
            <option>Japanese</option>
            {" "}
          </select>
        </div>
        <div className="co__field">
          <label className="co__label" htmlFor="co-when">Best time</label>
          {" "}
          <select className="m-field" id="co-when" name="when">
            {" "}
            <option>Weekday evening</option>
            <option>Saturday morning</option>
            <option>Saturday afternoon</option>
            {" "}
          </select>
        </div>
      </div>
      <div className="co__field">
        <label className="co__label" htmlFor="co-note">Anything we should know?</label>
        <textarea className="m-field" id="co-note" name="note" rows={4} />
      </div>
      {" "}
      <button className="m-btn co__send" type="submit">
        <span className="m-btn__label">Book my free lesson</span>
      </button>
      {" "}
      <p className="m-bubble-2 co__thanks" role="status" hidden={!thanks}>
        <span className="m-bubble-2__text">Thanks! We will call you within a day, probably in English.</span>
      </p>
    </form>
  );
}
