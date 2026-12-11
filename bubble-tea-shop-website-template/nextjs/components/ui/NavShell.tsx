'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The nav element: tucks away when scrolling down, comes back on scroll up or focus, and sets the sticky offset of the build layers. */
export default function NavShell({ children }: { children: ReactNode }) {
  // undefined until first tucked, then '' when shown again: the original's classList leaves an empty class attribute behind
  const [cls, setCls] = useState<string | undefined>(undefined);
  const nav = useRef<HTMLElement>(null);

  const untuck = () => setCls(c => (c === undefined ? undefined : ''));

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last && y > 160) setCls('is-tucked');
      else if (y < last) setCls(c => (c === undefined ? undefined : ''));
      last = y;
    };
    const bar = nav.current?.querySelector('.nav__bar');
    const setOffsets = () => {
      if (!bar) return;
      const offset = Math.round(bar.getBoundingClientRect().height + 28);
      document.querySelectorAll<HTMLElement>('[data-8b-sticky-under-nav]').forEach(element => element.style.setProperty('--nav-offset', offset + 'px'));
    };
    setOffsets();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setOffsets);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', setOffsets);
    };
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" className={cls} ref={nav} onFocus={untuck}>
      {children}
    </header>
  );
}
