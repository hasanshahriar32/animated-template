'use client';

import { useState, type FormEvent } from 'react';

const NEIGHBOURHOODS = ['Govan', 'Partick', 'Dennistoun', 'Shawlands', 'Springburn', 'Maryhill', 'Govanhill', 'Easterhouse', 'Somewhere else in Glasgow'];

/** The sign-up form. It checks the fields and shows a thank-you line: nothing is sent anywhere. */
export default function SignupForm() {
  const [shown, setShown] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) setShown(true);
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#contact" data-signup-form="" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">Neighbourhood</span>
        {" "}
        <select className="m-field__input" name="neighbourhood">
          {" "}
          {NEIGHBOURHOODS.map(name => <option key={name}>{name}</option>)}
          {" "}
        </select>
        {" "}
      </label>
      {" "}
      <fieldset className="contact__times contact__wide">
        <legend>When are you usually free?</legend>
        {" "}
        <label className="m-choice">
          <input className="m-choice__input" type="checkbox" name="free" defaultValue="weekday-days" />
          <span className="m-choice__label">Weekday daytimes</span>
        </label>
        {" "}
        <label className="m-choice">
          <input className="m-choice__input" type="checkbox" name="free" defaultValue="weekday-evenings" />
          <span className="m-choice__label">Weekday evenings</span>
        </label>
        {" "}
        <label className="m-choice">
          <input className="m-choice__input" type="checkbox" name="free" defaultValue="weekends" defaultChecked />
          <span className="m-choice__label">Weekends</span>
        </label>
      </fieldset>
      {" "}
      <button className="m-btn contact__wide" type="submit">
        <span className="m-btn__label">Send me open hours</span>
        <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 9 9 3M4 3h5v5" />
        </svg>
      </button>
      {" "}
      <p className="m-text-4 contact__note contact__wide" data-signup-message="" role="status" hidden={!shown}>Thanks. This week's hours near you will arrive within a day.</p>
    </form>
  );
}
