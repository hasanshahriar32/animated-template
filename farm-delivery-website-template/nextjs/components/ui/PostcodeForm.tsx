'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AREAS } from './areas';

/** contact: postcode check form with its three status lines */
export default function PostcodeForm() {
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState('');
  const [day, setDay] = useState('Tuesday');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const code = (input.current?.value ?? '').trim().toUpperCase();
    if (!code) { setState('empty'); input.current?.focus(); return; }
    const letters = (code.match(/^[A-Z]{1,2}/) || [''])[0];
    const area = AREAS.find(item => item.prefix === letters);
    if (area) { setState('yes'); setDay(area.day); } else setState('no');
  };

  return (
    <form data-8b-placeholder="form" className="ct-form" noValidate onSubmit={onSubmit}>
      <label className="m-text-4" htmlFor="ct-postcode">Your postcode</label>
      {" "}
      <div className="ct-row">
        <input className="m-field" id="ct-postcode" name="postcode" type="text" autoComplete="postal-code" placeholder="SE15 0ZZ" ref={input} />
        {" "}
        <button className="m-btn-2" type="submit">
          <span className="m-btn-2__label">Check</span>
          <svg className="m-btn-2__star" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
            <g fill="currentColor">
              <rect x="-100" y="-19" width="200" height="38" />
              <rect x="-100" y="-19" width="200" height="38" transform="rotate(60)" />
              <rect x="-100" y="-19" width="200" height="38" transform="rotate(120)" />
            </g>
          </svg>
        </button>
      </div>
      <div className="ct-status" role="status" aria-live="polite">
        <p className="m-text" data-state="empty" hidden={state !== 'empty'}>Type a postcode first, like SE15 0ZZ.</p>
        {"\n        "}
        <p className="m-text" data-state="yes" hidden={state !== 'yes'}>Good news: our vans come down your lane on <span data-8b-slot="day">{day}</span>s. Choose a box and the first one comes next week.</p>
        {"\n        "}
        <p className="m-text" data-state="no" hidden={state !== 'no'}>Not yet. Write to hello@furrow.example and we will tell you when the vans reach you.</p>
      </div>
    </form>
  );
}
