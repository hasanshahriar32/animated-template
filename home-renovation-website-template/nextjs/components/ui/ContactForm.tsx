'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

/** The site-visit form: a valid submit shows the thank-you line and clears the fields. */
export default function ContactForm({ children }: { children: ReactNode }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form m-surface" action="#contact" method="post" onSubmit={onSubmit}>
      {children}
      <p className="ct-status m-text" role="status" hidden={!sent}>Thank you. Dan will call you within one working day.</p>
    </form>
  );
}
