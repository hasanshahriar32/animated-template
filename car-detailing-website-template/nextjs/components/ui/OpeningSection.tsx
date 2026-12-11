'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>: data-loop is on while the wordmark box is on screen, off when it is not (CSS pauses the shine). */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [loop, setLoop] = useState<'on' | 'off' | undefined>(undefined);
  useEffect(() => {
    const box = ref.current?.querySelector('.opening__mark-box');
    if (!box || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      setLoop(entry.isIntersecting ? 'on' : 'off');
    }));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-loop={loop} />;
}
