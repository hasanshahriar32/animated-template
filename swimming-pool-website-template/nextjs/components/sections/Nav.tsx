'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

/** navigation: fixed bar: logo tile, white pill with six links, Book a swim button; hides on scroll down; phone menu overlay */
export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusTo = useRef<'close' | 'open' | null>(null);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (y < 90) { setHidden(false); run = 0; return; }
      run = Math.sign(d) === Math.sign(run) ? run + d : d;
      if (run > 30) setHidden(true);
      else if (run < -30) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus moves after the menu has rendered.
  useEffect(() => {
    if (focusTo.current === 'close') closeButton.current?.focus();
    else if (focusTo.current === 'open') openButton.current?.focus();
    focusTo.current = null;
  }, [open]);

  const show = () => { setOpen(true); window.motionKit?.wheel?.stop(); focusTo.current = 'close'; };
  const shut = (focus = true) => { setOpen(false); window.motionKit?.wheel?.start(); focusTo.current = focus ? 'open' : null; };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') shut(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const onOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as Element).closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    shut(false);
    const target = document.querySelector(link.getAttribute('href') ?? '');
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo(t: Element, o: { offset: number }): void } }).lenis;
    if (lenis) lenis.scrollTo(target, { offset: -(header.current?.offsetHeight ?? 0) - 12 });
    else target.scrollIntoView();
  };

  return (
    <header id="nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} ref={header} onFocus={() => setHidden(false)}>
      <a className="nav-logo" href="#opening" aria-label="Splosh, back to the top">
        <span className="nav-mark" aria-hidden="true" />
        <span className="m-text-4">Splosh</span>
      </a>
      {" "}
      <div className="nav-bar">
        <nav className="nav-links" aria-label="Main">
          <a className="m-link" href="#sessions">Sessions</a>
          {" "}
          <a className="m-link" href="#club">Swim club</a>
          {" "}
          <a className="m-link" href="#cold">Winter</a>
          {" "}
          <a className="m-link" href="#kiosk">Kiosk</a>
          {" "}
          <a className="m-link" href="#prices">Prices</a>
          {" "}
          <a className="m-link" href="#visit">Visit</a>
        </nav>
        {" "}
        <a className="m-btn" href="#prices">
          <span className="m-btn__label">Book a swim</span>
        </a>
        {" "}
        <button className="m-icon nav-menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={show}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
      <div className="nav-overlay" id="menu" hidden={!open} onClick={onOverlayClick}>
        <div className="nav-overlay__top">
          <span className="m-text-4">Splosh</span>
          <button className="m-icon nav-close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => shut()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul>
          <li>
            <a className="m-text-3" href="#sessions">Sessions</a>
          </li>
          <li>
            <a className="m-text-3" href="#club">Swim club</a>
          </li>
          <li>
            <a className="m-text-3" href="#cold">Winter</a>
          </li>
          <li>
            <a className="m-text-3" href="#kiosk">Kiosk</a>
          </li>
          <li>
            <a className="m-text-3" href="#prices">Prices</a>
          </li>
          <li>
            <a className="m-text-3" href="#visit">Visit</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn-2" href="#prices">
          <span className="m-btn-2__label">Book a swim</span>
        </a>
      </div>
    </header>
  );
}
