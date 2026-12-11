'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> that gets the class is-away while it is off screen. */
export default function AwaySection({ className, ...props }: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [away, setAway] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setAway(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={away ? `${className ?? ''} is-away`.trim() : className} />;
}
