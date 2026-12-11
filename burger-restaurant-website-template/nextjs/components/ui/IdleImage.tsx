'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** An <img> marked data-idle while it is off screen: its CSS pauses the looping animation then. */
export default function IdleImage(props: ComponentProps<'img'>) {
  const ref = useRef<HTMLImageElement>(null);
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => setIdle(!entry.isIntersecting)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img ref={ref} {...props} data-idle={idle ? '' : undefined} />;
}
