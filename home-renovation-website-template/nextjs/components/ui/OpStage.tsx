'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The opening's pinned stage: marked is-off while it is off screen, so its CSS can pause the animation. */
export default function OpStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => setOff(!entry.isIntersecting)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div className={off ? 'op-stage is-off' : 'op-stage'} ref={ref}>{children}</div>;
}
