'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The opening stage: marked is-paused while it is off screen, so its CSS pauses the flying tiles. */
export default function OpeningStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={paused ? 'opening__stage is-paused' : 'opening__stage'}>{children}</div>;
}
