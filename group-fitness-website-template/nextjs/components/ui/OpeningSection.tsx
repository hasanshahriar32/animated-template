'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening section: marked is-offscreen while its first screen is out of view. */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState<boolean | null>(null);
  useEffect(() => {
    const first = ref.current?.querySelector('.op__s1');
    if (!first) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(previous => (entry.isIntersecting ? (previous === null ? null : false) : true)); });
    observer.observe(first);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={offscreen === null ? undefined : offscreen ? 'is-offscreen' : ''} />;
}
