'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The opening section: marked data-off while its fog layer is off screen, so the CSS pauses the animations. */
export default function ArrivalSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [off, setOff] = useState(false);
  useEffect(() => {
    const fog = ref.current?.querySelector('.op-veil');
    if (!fog || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => setOff(!entry.isIntersecting)));
    observer.observe(fog);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={ref} id="arrival" data-8b-section="opening" aria-label="Brume, sauna and bathing house" data-off={off ? '' : undefined}>
      {children}
    </section>
  );
}
