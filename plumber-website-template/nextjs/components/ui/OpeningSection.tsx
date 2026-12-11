'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

/**
 * The opening <section>: sets --op-nav from the nav bar height and gets is-off while the first screen is out of view
 * (its CSS pauses the loops then). Both are written on the element directly because the motion kit also adds its own
 * class and style to this section, and React must not overwrite them.
 */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    const bar = document.querySelector<HTMLElement>('#navigation .nav__bar');
    if (!section || !bar) return;
    const update = () => section.style.setProperty('--op-nav', bar.offsetHeight + 24 + 'px');
    update();
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = ref.current;
    const first = section?.querySelector('.op__first');
    if (!section || !first) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) section.classList.toggle('is-off', !entry.isIntersecting); });
    observer.observe(first);
    return () => observer.disconnect();
  }, []);

  return <section ref={ref} {...props} />;
}
