'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

/**
 * A form that only checks its fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post `new FormData(form)` to your endpoint inside submit(), or remove the form.
 */
export default function StatusForm({ className, sent, missing, children }: { className: string; sent: string; missing: string; children: ReactNode }) {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setStatus(ok ? sent : missing);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className={className} action="#contact" noValidate onSubmit={submit}>
      {children}
      <p className="ct-status m-text" role="status" aria-live="polite" data-sent={sent} data-missing={missing}>{status}</p>
    </form>
  );
}
