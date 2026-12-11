'use client';

import type { FormEvent } from 'react';

/** opening: the stay finder. Submitting copies the choices into the contact form and jumps there. */
export default function OpeningSearch() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    ['ridge', 'stay', 'nights'].forEach(name => {
      const target = document.getElementById(`contact-${name}`) as HTMLSelectElement | null;
      const field = form.elements.namedItem(name) as HTMLSelectElement | null;
      const value = field?.value;
      if (target && value) target.value = value;
    });
    const contact = document.getElementById('contact');
    if (!contact) return;
    contact.scrollIntoView();
    contact.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  };

  return (
    <form data-8b-placeholder="form" className="op__search" action="#contact" aria-label="Find a stay" onSubmit={onSubmit}>
      <label className="m-field">
        <span className="m-field__label">Ridge</span>
        <select className="m-field__control" name="ridge">
          <option>Snowline</option>
          <option>Red Bench</option>
          <option>Salt Rim</option>
          <option>Juniper Mesa</option>
          <option>Any ridge</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Stay</span>
        <select className="m-field__control" name="stay">
          <option>Rim cabin</option>
          <option>Glass dome</option>
          <option>Shell pod</option>
          <option>Canvas suite</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Nights</span>
        <select className="m-field__control" name="nights">
          <option>2 nights</option>
          <option>1 night</option>
          <option>3 nights</option>
          <option>5 nights</option>
        </select>
      </label>
      {" "}
      <button className="m-icon" type="submit">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="m20 20-4.5-4.5" />
        </svg>
        <span className="sr-only">Check dates</span>
      </button>
    </form>
  );
}
