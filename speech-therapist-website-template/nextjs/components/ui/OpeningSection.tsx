'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The opening section element: it pauses its animation (data-paused) while it is off screen. */
export default function OpeningSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setPaused(!entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="opening" className="op" data-8b-section="opening" data-paused={paused ? '' : undefined} ref={ref}>
      {children}
    </section>
  );
}
