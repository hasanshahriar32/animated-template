'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The opening screen: its looping animation is paused (is-paused) while it is off screen. */
export default function OpeningScreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={paused ? 'op-screen is-paused' : 'op-screen'}>{children}</div>;
}
