'use client';

import { Fragment, useState, type FormEvent } from 'react';

const AMOUNTS = ['5', '10', '25', '50'];

/** The donation picker. It only shows a preview line: nothing is sent and no payment is taken. */
export default function GiveForm() {
  const [shown, setShown] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setShown(true); };
  return (
    <form data-8b-placeholder="form" className="give__form" action="#give" data-give-form="" onSubmit={submit}>
      <fieldset className="give__amounts">
        <legend className="m-text-4">Choose an amount</legend>
        {AMOUNTS.map(amount => (
          <Fragment key={amount}>
            {" "}
            <label className="m-choice">
              <input className="m-choice__input" type="radio" name="amount" defaultValue={amount} defaultChecked={amount === '5'} />
              <span className="m-choice__label">£{amount}</span>
            </label>
          </Fragment>
        ))}
      </fieldset>
      {" "}
      <label className="give__monthly m-text"><input type="checkbox" name="monthly" /> Make it monthly</label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Give now</span>
        <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 9 9 3M4 3h5v5" />
        </svg>
      </button>
      {" "}
      <p className="m-text-4 give__note" data-give-message="" role="status" hidden={!shown}>Thank you. This page is a preview, so no payment was taken.</p>
    </form>
  );
}
