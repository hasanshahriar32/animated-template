'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** navigation: the header element with its scroll states (is-solid, is-hidden), the open phone menu and the toggle button */
export default function NavBar({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const change = (value: boolean) => {
    openRef.current = value;
    setOpen(value);
    if (value) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
  };

  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      setSolid(y > 24);
      if (openRef.current) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 120) setHidden(false);
      else if (travel > 48) setHidden(true);
      else if (travel < -48) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) { change(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const className = ['nav', solid && 'is-solid', open && 'is-open', hidden && 'is-hidden'].filter(Boolean).join(' ');

  return (
    <header id="navigation" className={className} data-8b-section="navigation" onClick={event => {
      if ((event.target as Element).closest('.nav__menu a')) change(false);
    }}>
      <nav className="nav__bar" aria-label="Main">
        {children}
        <button className="nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => change(!open)}>
          <span className="nav__toggle-label" data-close="Close">{open ? 'Close' : 'Menu'}</span>
        </button>
      </nav>
    </header>
  );
}
