'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> that gets the class is-paused while it is off screen: its CSS pauses the looping animations then. */
export default function PausedSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState<boolean | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    // classList.toggle leaves an empty class attribute once the class was added and removed: keep that.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setPaused(was => (entry.isIntersecting ? (was === null ? null : false) : true));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={paused ? 'is-paused' : paused === false ? '' : undefined} />;
}
