'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The slow drift of the opening photo pauses while the view is off screen. */
export default function OpeningDrift({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const drift = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const view = drift.current?.closest('.opening__view');
    if (!view || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setPaused(!entry.isIntersecting);
    });
    observer.observe(view);
    return () => observer.disconnect();
  }, []);
  return <div className="opening__drift" ref={drift} data-paused={paused ? '' : undefined}>{children}</div>;
}
