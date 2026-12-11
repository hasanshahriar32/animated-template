'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> that gets the class is-idle while it is off screen: its CSS pauses the looping animations then. */
export default function IdleSection({ className, ...props }: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [idle, setIdle] = useState(false);
  // The original's classList leaves class="" behind once is-idle was added and removed again.
  const [everIdle, setEverIdle] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (!entry) return; setIdle(!entry.isIntersecting); if (!entry.isIntersecting) setEverIdle(true); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const classes = [className, idle ? 'is-idle' : ''].filter(Boolean).join(' ');
  return <section ref={ref} {...props} className={classes || (everIdle ? '' : undefined)} />;
}
