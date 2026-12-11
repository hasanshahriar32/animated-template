'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> that gets the class is-away while it is off screen. */
export default function AwaySection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  // null until the section first leaves the screen: removing a class that was never added creates no attribute,
  // but once is-away was added and removed the original keeps an empty class attribute.
  const [away, setAway] = useState<boolean | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setAway(previous => (previous === null && entry.isIntersecting ? null : !entry.isIntersecting)); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={away === null ? undefined : away ? 'is-away' : ''} />;
}
