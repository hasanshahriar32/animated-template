'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** opening: the section element, which carries data-loops (running while the stage is on screen). */
export default function OpeningSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [loops, setLoops] = useState<'running' | 'paused' | undefined>(undefined);

  useEffect(() => {
    const stage = ref.current?.querySelector('.op__stage');
    if (!stage || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setLoops(entry.isIntersecting ? 'running' : 'paused');
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title" data-loops={loops} ref={ref}>
      {children}
    </section>
  );
}
