'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> that carries data-loops="on" or "off" depending on whether it is on screen. */
export default function LoopSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [loops, setLoops] = useState<'on' | 'off' | undefined>(undefined);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setLoops(entry.isIntersecting ? 'on' : 'off'); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-loops={loops} />;
}
