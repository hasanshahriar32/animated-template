'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

/**
 * A form that only checks its fields, shows a thank-you line and clears itself: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint (Formspree, a route handler on a server build,
 * your own API) inside submit(), or remove the form.
 */
export default function NoteForm({ className, statusClassName, statusText, children }: { className: string; statusClassName: string; statusText: string; children: ReactNode }) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className={className} action="#" method="post" onSubmit={submit}>
      {children}
      <p className={statusClassName} role="status" hidden={!sent}>{statusText}</p>
    </form>
  );
}
