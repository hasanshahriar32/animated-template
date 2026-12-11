'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The navigation header: hides on scroll down, turns solid below the first screen, and owns the full-screen menu. */
export default function NavBar({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => { openRef.current = open; }, [open]);

  // Scroll: solid state and hide/show by direction (not while the menu is open).
  useEffect(() => {
    let lastY = window.scrollY, travel = 0, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      setSolid(y > window.innerHeight * 0.85);
      if (openRef.current) return;
      if (y < 120) { setHidden(false); travel = 0; return; }
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (travel > 24) setHidden(true);
      else if (travel < -12) setHidden(false);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    setHidden(false);
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const closeMenu = (focusToggle = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusToggle) toggle.current?.focus();
  };

  // Move focus into the menu once it is shown.
  useEffect(() => { if (open) closeButton.current?.focus(); }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" data-8b-section="navigation" data-solid={solid ? '' : undefined} data-hidden={hidden ? '' : undefined}>
      <a className="nav-logo" href="#opening" aria-label="The Resin Cabinet, back to the top">
        <span>The</span>
        <span>Resin</span>
        <span>Cabinet</span>
      </a>
      {" "}
      <nav className="nav-mid" aria-label="Main">
        <a className="nav-pill" href="#origins">Origins</a>
        {" "}
        <a className="nav-pill" href="#cabinet">Cabinet</a>
      </nav>
      <div className="nav-end">
        <a className="nav-pill nav-book" href="#visit">Book a session</a>
        {" "}
        <button className="m-icon nav-toggle" type="button" aria-label="Open the menu" aria-expanded={open ? 'true' : 'false'} aria-controls="menu" ref={toggle} onClick={openMenu}>
          <span className="m-icon__line" />
          <span className="m-icon__line" />
          <span className="m-icon__line" />
        </button>
      </div>
      <div className="nav-menu" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) closeMenu(false); }}>
        <div className="nav-menu__top">
          <p className="m-text-6">The Resin Cabinet</p>
          {" "}
          <button className="m-icon nav-close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => closeMenu()}>
            <span className="m-icon__line" />
            <span className="m-icon__line" />
            <span className="m-icon__line" />
          </button>
        </div>
        {children}
      </div>
    </header>
  );
}
