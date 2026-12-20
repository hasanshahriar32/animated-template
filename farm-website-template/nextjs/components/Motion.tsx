'use client';

import { useEffect } from 'react';
import { startRuntime } from '@/lib/motion/runtime';

// Starts the page scripts once, after hydration, in the HTML version's order.
// The guard keeps React's development double run (Strict Mode) from adding every listener twice.
let started = false;

// The evening photos dim over a scroll range built from each ticket's measured position (--evenings-ticket-py,
// written by the runtime). Here the runtime measures twice within a few frames, and Chrome keeps the range from
// the first value (about 1,400 px too early) instead of the second; the HTML version measures again later and gets
// the update. So whenever a ticket's measures change, its dimming animation is created again from the new values.
function keepEveningRanges() {
  const restart = (ticket: HTMLElement) => {
    const img = ticket.querySelector<HTMLElement>('.evenings__photo img');
    if (!img) return;
    img.style.animationName = 'none';
    void img.offsetWidth;
    img.style.removeProperty('animation-name');
  };
  const observer = new MutationObserver(records => {
    const tickets = new Set(records.map(record => record.target as HTMLElement));
    requestAnimationFrame(() => tickets.forEach(restart));
  });
  document.querySelectorAll<HTMLElement>('#evenings .evenings__ticket').forEach(ticket =>
    observer.observe(ticket, { attributes: true, attributeFilter: ['style'] }));
}

export default function Motion() {
  useEffect(() => {
    if (started) return;
    started = true;
    keepEveningRanges();
    startRuntime();
  }, []);
  return null;
}
