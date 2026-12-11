'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>, marked is-offscreen while it is out of view (its CSS reads the class). */
export default function OpeningSection({ className, ...props }: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={offscreen ? `${className ?? ''} is-offscreen`.trim() : className} />;
}
