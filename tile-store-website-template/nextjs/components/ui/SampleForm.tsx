'use client';

import { Fragment, useState, type ChangeEvent, type FormEvent } from 'react';

const CHIPS = [
  'Cobalt square', 'Saffron square', 'Signal square', 'Chalk square', 'Ink metro', 'Chalk metro',
  'Moss zellige', 'Grey terrazzo', 'Marble hexagon', 'Quarry terracotta', 'Slate plank', 'Cement star'
];
const LIMIT = 'Five is the most we can post at once.';
const MISSING = 'Add your name, email and postcode, and pick at least one tile.';
const SENT = 'Thank you, {name}. Your {count} samples leave Belfast tomorrow.';

/** The free-sample form: up to five tile chips, name, email and postcode. Nothing is sent anywhere: it only shows a line. */
export default function SampleForm() {
  const [message, setMessage] = useState('');

  const change = (event: ChangeEvent<HTMLFormElement>) => {
    const box = event.target as unknown;
    if (!(box instanceof HTMLInputElement) || box.name !== 'sample') return;
    const checked = event.currentTarget.querySelectorAll('input[name="sample"]:checked').length;
    if (checked > 5) { box.checked = false; setMessage(LIMIT); }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const picked = form.querySelectorAll('input[name="sample"]:checked').length;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    const name = field('name');
    if (!picked || !name || !field('email') || !field('postcode')) { setMessage(MISSING); return; }
    setMessage(SENT.replace('{name}', name).replace('{count}', String(picked)));
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="sp__form" action="#samples" noValidate onChange={change} onSubmit={submit}>
      <fieldset className="sp__chips">
        <legend className="m-text-2">Choose up to five</legend>
        {" "}
        <div className="sp__chipgrid" data-8b-motion="lay" data-8b-items=":scope > .m-chip">
          {CHIPS.map((chip, index) => (
            <Fragment key={chip}>
              {index > 0 && " "}
              <label className="m-chip">
                <input className="m-chip__input" type="checkbox" name="sample" defaultValue={chip} />
                <span className="m-chip__label">{chip}</span>
              </label>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <div className="sp__fields">
        <label className="m-field">
          <span className="m-field__label">Name</span>
          <input className="m-field__input" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Postcode</span>
          <input className="m-field__input" type="text" name="postcode" autoComplete="postal-code" required />
        </label>
      </div>
      <div className="sp__send">
        <button className="m-btn-2" type="submit">
          <span className="m-btn__label">Send my samples</span>
        </button>
        {" "}
        <p className="sp__msg m-text-4" role="status" data-limit={LIMIT} data-missing={MISSING} data-sent={SENT}>{message}</p>
      </div>
    </form>
  );
}
