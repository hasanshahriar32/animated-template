'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

/** The battery section: keeps --bt-nh equal to the height of the "3 hours" note, which the CSS uses to place the notch. */
export default function BatterySection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    const note = section?.querySelector<HTMLElement>('.bt-note');
    if (!section || !note || !('ResizeObserver' in window)) return;
    const observer = new ResizeObserver(() => section.style.setProperty('--bt-nh', `${Math.ceil(note.offsetHeight + 14)}px`));
    observer.observe(note);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} />;
}
