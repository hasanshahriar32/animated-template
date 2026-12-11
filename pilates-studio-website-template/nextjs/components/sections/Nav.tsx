'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: cream top bar inside the coral frame: wordmark, five section links, Book a class button; hides on scroll down; full-screen menu on phones */
export default function Nav() {
  const [open, setOpen] = useState(false);
  // '' = the class attribute left empty after the class was removed, as classList does
  const [bar, setBar] = useState<'' | 'is-hidden' | undefined>(undefined);
  const setHiddenBar = (hide: boolean) => setBar(prev => (hide ? 'is-hidden' : prev === undefined ? undefined : ''));
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusAfter = useRef<'open' | 'close' | null>(null);

  // Hide the bar on scroll down, show it on scroll up and when focus enters it.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) { setHiddenBar(false); lastY = y; return; }
      if (y - lastY > 12) { setHiddenBar(true); lastY = y; }
      else if (lastY - y > 12) { setHiddenBar(false); lastY = y; }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Move focus once the sheet is shown or hidden.
  useEffect(() => {
    const target = focusAfter.current;
    focusAfter.current = null;
    if (target === 'close') closeButton.current?.focus();
    else if (target === 'open') openButton.current?.focus();
  }, [open]);

  const show = () => { setOpen(true); window.motionKit?.wheel?.stop(); focusAfter.current = 'close'; };
  const hide = (focus: boolean) => { setOpen(false); window.motionKit?.wheel?.start(); focusAfter.current = focus ? 'open' : null; };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') hide(true); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" data-8b-section="navigation" className={bar} onFocus={() => setHiddenBar(false)}>
      <div className="nav__inner">
        <div className="nav__bar">
          <a className="nav__mark m-text-4" href="#opening" aria-label="Hundred, back to the top">Hundred<sup>®</sup></a>
          {" "}
          <nav className="nav__links" aria-label="Main">
            <a className="m-link" href="#classes">Classes</a>
            {" "}
            <a className="m-link" href="#teachers">Teachers</a>
            {" "}
            <a className="m-link" href="#timetable">Timetable</a>
            {" "}
            <a className="m-link" href="#prices">Prices</a>
            {" "}
            <a className="m-link" href="#contact">Contact</a>
          </nav>
          {" "}
          <a className="m-btn nav__book" href="#contact">
            <span className="m-btn__label">Book a class</span>
          </a>
          {" "}
          <button className="m-btn nav__menu" type="button" aria-expanded={open} aria-controls="nav-sheet" ref={openButton} onClick={show}>
            <span className="m-btn__label">Menu</span>
          </button>
        </div>
      </div>
      <div className="nav__sheet" id="nav-sheet" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) hide(false); }}>
        <div className="nav__sheet-top">
          <span className="nav__mark m-text-4">Hundred<sup>®</sup></span>
          {" "}
          <button className="m-icon nav__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => hide(true)}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5.6 4.2 12 10.6l6.4-6.4 1.4 1.4-6.4 6.4 6.4 6.4-1.4 1.4-6.4-6.4-6.4 6.4-1.4-1.4 6.4-6.4-6.4-6.4z" />
            </svg>
          </button>
        </div>
        <nav className="nav__sheet-links" aria-label="Main, on small screens">
          <a className="m-text-8" href="#classes">Classes</a>
          {" "}
          <a className="m-text-8" href="#teachers">Teachers</a>
          {" "}
          <a className="m-text-8" href="#timetable">Timetable</a>
          {" "}
          <a className="m-text-8" href="#prices">Prices</a>
          {" "}
          <a className="m-text-8" href="#contact">Contact</a>
        </nav>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a class</span>
        </a>
      </div>
    </header>
  );
}
