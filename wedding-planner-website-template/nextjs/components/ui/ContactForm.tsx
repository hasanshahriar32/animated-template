'use client';

import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

/** The enquiry form: submitting a valid form clears it and shows the thank-you line. */
export default function ContactForm({ children }: { children: ReactNode }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    form.reset();
    setSent(true);
  };

  return (
    <form data-8b-placeholder="form" className="contact__form" action="#contact" method="post" onSubmit={onSubmit}>
      {children}
      <p className="contact__status m-text" role="status" hidden={!sent}>Thank you. Your note is with Nell and Theo, and one of them will write back within two working days.</p>
    </form>
  );
}
