'use client';

import type { ReactNode } from 'react';

/** The enquiry form element: the status line is shown through the DOM exactly as the original does, so it never re-renders away. */
export default function ContactForm({ children }: { children: ReactNode }) {
  return (
    <form
      data-8b-placeholder="form"
      className="ct-form"
      action="#"
      method="post"
      onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const status = form.querySelector<HTMLElement>('.ct-status');
        if (status) status.hidden = false;
        form.reset();
      }}
    >
      {children}
    </form>
  );
}
