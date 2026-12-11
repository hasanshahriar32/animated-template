'use client';

import { useEffect, useRef, useState, type ComponentProps, type CSSProperties } from 'react';

/** The opening <section>: marked data-offscreen while its first screen is out of view, and --opening-fonts once the fonts are ready. */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [fonts, setFonts] = useState(false);
  useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => { if (live) setFonts(true); });
    const first = ref.current?.querySelector('.opening__first');
    if (!first || !('IntersectionObserver' in window)) return () => { live = false; };
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(!entry.isIntersecting); });
    observer.observe(first);
    return () => { live = false; observer.disconnect(); };
  }, []);
  return (
    <section
      ref={ref}
      {...props}
      data-offscreen={offscreen ? '' : undefined}
      style={fonts ? ({ '--opening-fonts': '1' } as CSSProperties) : undefined}
    />
  );
}
