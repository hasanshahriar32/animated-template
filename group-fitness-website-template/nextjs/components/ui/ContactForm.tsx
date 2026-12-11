'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

/** The free-class form: checks the fields and shows the thank-you line; nothing is sent anywhere. */
export default function ContactForm({ children }: { children: ReactNode }) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct__form m-surface" action="#contact" method="post" onSubmit={submit}>
      {children}
      <p className="ct__done m-surface-2 m-text" role="status" hidden={!sent}>Thanks! We’ll text you within a day to confirm your spot.</p>
    </form>
  );
}
